const fs = require('fs');
const path = require('path');
const assert = require('assert');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const manifestPath = path.join(root, 'docs/payment-storybook-coverage.json');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const source = (file) =>
  ts.createSourceFile(
    file,
    read(file),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  );
const walkFiles = (dir) =>
  fs
    .readdirSync(path.join(root, dir), { withFileTypes: true })
    .flatMap((entry) =>
      entry.isDirectory()
        ? walkFiles(path.join(dir, entry.name))
        : [path.join(dir, entry.name)]
    );
const unwrap = (node) =>
  ts.isAsExpression(node) || ts.isSatisfiesExpression?.(node)
    ? unwrap(node.expression)
    : node;
const property = (object, key) =>
  object?.properties?.find(
    (p) =>
      ts.isPropertyAssignment(p) &&
      p.name.getText().replace(/['"]/g, '') === key
  )?.initializer;
const tags = (object) => {
  const value = property(object, 'tags');
  return value && ts.isArrayLiteralExpression(value)
    ? value.elements.filter(ts.isStringLiteral).map((x) => x.text)
    : [];
};
const entries = [];
const allStories = [];
const names = new Set();
for (const file of walkFiles('stories').filter((f) =>
  /\.stories\.tsx?$/.test(f)
)) {
  const ast = source(file),
    variables = new Map();
  for (const statement of ast.statements)
    if (ts.isVariableStatement(statement))
      for (const d of statement.declarationList.declarations)
        if (d.initializer)
          variables.set(d.name.getText(ast), unwrap(d.initializer));
  const exported = ast.statements.find(ts.isExportAssignment);
  if (!exported) continue;
  const meta = ts.isIdentifier(exported.expression)
    ? variables.get(exported.expression.text)
    : unwrap(exported.expression);
  const titleNode = property(meta, 'title');
  assert(
    titleNode && ts.isStringLiteral(titleNode),
    `${file} 缺少明确的分类标题`
  );
  const title = titleNode.text;
  for (const statement of ast.statements)
    if (
      ts.isVariableStatement(statement) &&
      statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
    )
      for (const d of statement.declarationList.declarations) {
        const object = d.initializer && unwrap(d.initializer);
        if (!object || !ts.isObjectLiteralExpression(object)) continue;
        const storyExport = d.name.getText(ast);
        const nameNode = property(object, 'name');
        assert(
          nameNode && ts.isStringLiteral(nameNode),
          `${file}#${storyExport} 必须显式定义场景名称，不能依赖导出名自动生成`
        );
        const name = nameNode.text;
        assert(
          name.split('｜').length >= 2 &&
            name.split('｜').every((part) => part.trim().length > 0) &&
            !/\bH\s+5\b|(?:示例|场景)\s*\d+\s*$/.test(name),
          `${file}#${storyExport} 名称应为“分类｜具体场景”，注明参数、执行形式或验证行为`
        );
        const nameKey = `${title}#${name}`;
        assert(!names.has(nameKey), `同一节点存在重名场景：${nameKey}`);
        names.add(nameKey);
        allStories.push({ file, export: storyExport, title, name });
        if (![...tags(meta), ...tags(object)].includes('sdk-test')) continue;
        assert(
          title.startsWith('Components/'),
          `${file} 必须归入对应 Components 目录`
        );
        const spread = object.properties.find(
          (p) =>
            ts.isSpreadAssignment(p) &&
            p.expression.getText(ast).startsWith('make')
        );
        assert(
          !spread || property(object, 'play'),
          `${file}:${d.name.getText(ast)} 复用交互场景必须显式声明 play`
        );
        entries.push({
          file,
          export: d.name.getText(ast),
          title,
          name,
          interactive: Boolean(property(object, 'play')),
        });
      }
}
function apiSignatures() {
  const files = walkFiles('components').filter(
    (file) =>
      /\/interface\.ts$/.test(file) ||
      file === 'components/shared/entitys/payment.ts'
  );
  const result = [];
  for (const file of files) {
    const ast = source(file);
    function visit(node, owner = '') {
      if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node))
        owner = node.name.text;
      if (owner && (ts.isPropertySignature(node) || ts.isMethodSignature(node)))
        result.push(
          `${file}#${owner}.${node.name.getText(ast)}:${node.getText(ast).replace(/\s+/g, ' ')}`
        );
      ts.forEachChild(node, (child) => visit(child, owner));
    }
    visit(ast);
  }
  return [...new Set(result)].sort();
}
if (process.argv.includes('--snapshot-api')) {
  process.stdout.write(JSON.stringify(apiSignatures(), null, 2));
  process.exit(0);
}
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const registered = new Map(
  manifest.scenarios.map((entry) => [`${entry.file}#${entry.export}`, entry])
);
assert.strictEqual(
  registered.size,
  manifest.scenarios.length,
  '场景登记存在重复项'
);
for (const entry of entries) {
  assert(
    registered.has(`${entry.file}#${entry.export}`),
    `${entry.file}#${entry.export} 未登记到场景矩阵`
  );
  assert.strictEqual(
    registered.get(`${entry.file}#${entry.export}`).name,
    entry.name,
    `${entry.file}#${entry.export} 显示名称与场景清单不一致`
  );
}
for (const entry of manifest.scenarios)
  assert(
    entries.some(
      (item) => item.file === entry.file && item.export === entry.export
    ),
    `${entry.file}#${entry.export} 不存在或缺少 sdk-test 标签`
  );
for (const family of manifest.requiredFamilies)
  assert(
    entries.some(
      (entry) =>
        entry.title === `Components/${family}` ||
        entry.title.startsWith(`Components/${family}/`)
    ),
    `${family} 缺少可发现的示例`
  );
assert.deepStrictEqual(
  apiSignatures(),
  manifest.apiSignatures,
  '公开支付字段发生变化，请同步更新参数场景和 API 清单；此检查不代替交互断言'
);
const enumAst = source('components/shared/enums/payment.ts');
const methods = enumAst.statements.find(
  (n) => ts.isEnumDeclaration(n) && n.name.text === 'PaymentMethod'
);
assert.deepStrictEqual(
  methods.members.map((m) => m.name.getText(enumAst)).sort(),
  Object.keys(manifest.paymentMethodBranches).sort(),
  'PaymentMethod 新增或删除分支后必须更新支持情况'
);
for (const [method, branch] of Object.entries(manifest.paymentMethodBranches))
  assert(
    registered.has(`stories/PayButton.stories.ts#${branch.story}`),
    `${method} 缺少分发或不支持边界场景`
  );
const airFile = require.resolve(
  'airwallex-payment-elements/types/airwallex.d.ts'
);
const air = ts.createSourceFile(
  airFile,
  fs.readFileSync(airFile, 'utf8'),
  ts.ScriptTarget.Latest,
  true
);
const elementMap = air.statements.find(
  (n) => ts.isInterfaceDeclaration(n) && n.name.text === 'ElementOptionsTypeMap'
);
for (const member of elementMap.members) {
  const name = member.name.getText(air),
    story = `Element${name[0].toUpperCase()}${name.slice(1)}`;
  assert(
    registered.has(`stories/Airwallex.stories.tsx#${story}`),
    `Airwallex ${name} 缺少参数示例`
  );
}
console.log(
  `命名检查通过：${allStories.length} 个显式且节点内唯一的场景名。覆盖清单通过：${entries.length} 个场景，${entries.filter((e) => e.interactive).length} 个显式 play，${manifest.requiredFamilies.length} 类入口，${manifest.apiSignatures.length} 项字段签名。`
);

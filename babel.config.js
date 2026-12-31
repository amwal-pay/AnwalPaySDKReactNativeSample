function inlineAmwalEnvPlugin({ types: t }) {
  return {
    visitor: {
      MemberExpression(path) {
        if (
          path.get('object').matchesPattern('process.env') &&
          !path.node.computed &&
          path.node.property.name === 'AMWAL_SECURE_HASH'
        ) {
          path.replaceWith(
            t.stringLiteral(process.env.AMWAL_SECURE_HASH || ''),
          );
        }
      },
    },
  };
}

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [inlineAmwalEnvPlugin],
};

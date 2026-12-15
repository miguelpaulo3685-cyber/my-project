
const OPCOES_NOTAS = ['todos', 'amigos', 'eu'];
const PADRAO_NOTAS = 'amigos';

const podeVerNotasSql = (quem, u) => `(COALESCE(${u}.quem_ve_notas, '${PADRAO_NOTAS}') = 'todos' OR ${u}.id = ${quem}
  OR (COALESCE(${u}.quem_ve_notas, '${PADRAO_NOTAS}') = 'amigos'
      AND EXISTS (SELECT 1 FROM seguidores sv1 WHERE sv1.seguidor_id = ${quem} AND sv1.seguido_id = ${u}.id)
      AND EXISTS (SELECT 1 FROM seguidores sv2 WHERE sv2.seguidor_id = ${u}.id AND sv2.seguido_id = ${quem})))`;

const TIPOS_COM_NOTA = ['tri', 'desafio', 'rumo'];
const atividadeVisivelSql = (quem, a, u) =>
  `(${a}.tipo NOT IN (${TIPOS_COM_NOTA.map(t => `'${t}'`).join(', ')}) OR ${podeVerNotasSql(quem, u)})`;

module.exports = { OPCOES_NOTAS, PADRAO_NOTAS, podeVerNotasSql, atividadeVisivelSql, TIPOS_COM_NOTA };

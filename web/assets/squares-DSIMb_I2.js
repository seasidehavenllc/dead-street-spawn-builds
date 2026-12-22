import{a as e}from"./figure-3vNNDSOp.js";var t=[`figureAt`],n=`
var<storage, read> figureSquares: array<u32>;
fn figureAt(seat: u32, at: vec2f) -> u32 { let x = i32(floor(at.x)); let y = 155 - i32(floor(at.y)); if (x < 0 || y < 0 || x >= 156 || y >= 156) { return 0u; } return figureSquares[seat * ${e}u + u32(y * 156 + x)]; }
`;export{n,t};
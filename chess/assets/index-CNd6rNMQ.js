(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){e+=`
`;let a=i(e),o=[{indentationType:null,indentationLevel:null,contents:[]}];for(let e=0;e<a.length;e++)a[e].type==`NEWLINE`?o.push({indentationType:null,indentationLevel:null,contents:[]}):o[o.length-1].contents.push(a[e]);o.forEach(e=>{e.contents.length&&e.contents[0].type==`TAB`&&(e.indentationType=`TAB`),e.contents.length&&e.contents[0].type==`SPACE`&&(e.indentationType=`SPACE`)});let s=o.filter(e=>e.indentationType);if(!s.every(e=>e.indentationType==s[0].indentationType))throw Error(`mix of space and tab indentation`);let c=s[0].indentationType;if(o.forEach(e=>{if(e.indentationType){e.indentationLevel=0;for(let t=0;t<e.contents.length&&(e.contents[t].type==`TAB`||e.contents[t].type==`SPACE`);t++)if(e.contents[t].type==c)e.indentationLevel++;else throw Error(`mix of space and tab indentation`)}else e.indentationLevel=0}),o.forEach(e=>{e.contents=e.contents.slice(e.indentationLevel)}),c==`SPACE`){let e=1/0;o.filter(e=>e.indentationLevel>0).forEach(t=>e=Math.min(e,t.indentationLevel)),o.forEach(t=>{if(t.indentationLevel/=e,t.indentationLevel%1!=0)throw Error(`indentation error, please fix it`)})}let l=[],u=0;for(let e=0;e<o.length;e++){let t=o[e];for(;t.indentationLevel>u;)l.push({type:`INCREASE_INDENT`,contents:``}),u++;for(;t.indentationLevel<u;)l.push({type:`DECREASE_INDENT`,contents:``}),u--;for(let e=0;e<t.contents.length;e++)l.push(t.contents[e]);l.push({type:`NEWLINE`})}l=l.filter(e=>e.type!=`SPACE`),l=l.filter(e=>e.type!=`COMMENT`);let d=l.length+1e3;for(;d!=l.length;)d=l.length,l=t(l),l=n(l),l=r(l);for(let e=0;e<l.length;e++)l[e].type==`DECREASE_INDENT`&&l.splice(e+1,0,{type:`NEWLINE`,contents:``});for(let e=0;e<l.length;e++)l[e].type==`DECREASE_INDENT`&&(l.splice(e,0,{type:`NEWLINE`,contents:``}),e++);return l=n(l),l}function t(e){let t=`NOT_APPLICABLE`;for(let n=0;n<e.length;n++){let r=e[n].type;r==`DECREASE_INDENT`&&t==`INCREASE_INDENT`?(e.splice(n,1),n--,e.splice(n,1,{type:`NEWLINE`,contents:``}),t=`NOT_APPLICABLE`):t=r}t=`NOT_APPLICABLE`;for(let n=0;n<e.length;n++){let r=e[n].type;r==`INCREASE_INDENT`&&t==`DECREASE_INDENT`?(e.splice(n,1),n--,e.splice(n,1,{type:`NEWLINE`,contents:``}),t=`NOT_APPLICABLE`):t=r}return e}function n(e){let t=`NEWLINE`;for(let n=0;n<e.length;n++){let r=e[n].type;r==`NEWLINE`&&t==`NEWLINE`&&(e.splice(n,1),n--),t=r}return e}function r(e){return e.filter((t,n)=>{let r=!1;return(e[n-1]?.type==`INCREASE_INDENT`||e[n-1]?.type==`DECREASE_INDENT`||e[n+1]?.type==`INCREASE_INDENT`||e[n+1]?.type==`DECREASE_INDENT`)&&(r=!0),!(t.type==`NEWLINE`&&r)})}function i(e){let t=[{name:`IF`,regex:/^if(?=([^a-z01-9]|$))/},{name:`FOR`,regex:/^for(?=([^a-z01-9]|$))/},{name:`WHILE`,regex:/^while(?=([^a-z01-9]|$))/},{name:`FUNCTIONDEF`,regex:/^def(?=([^a-z01-9]|$))/},{name:`LET`,regex:/^let(?=([^a-z01-9]|$))/},{name:`RETURN`,regex:/^return(?=([^a-z01-9]|$))/},{name:`ELSE`,regex:/^else(?=([^a-z01-9]|$))/},{name:`IN`,regex:/^in(?=([^a-z01-9]|$))/},{name:`PLUS`,regex:/^\+/},{name:`MINUS`,regex:/^-/},{name:`ASTERISK`,regex:/^\*/},{name:`SLASH`,regex:/^\//},{name:`TESTEQUAL`,regex:/^==/},{name:`TESTGREATERTHAN`,regex:/^>/},{name:`TESTLESSTHAN`,regex:/^</},{name:`TESTGREATERTHANOREQUALTO`,regex:/^>=/},{name:`TESTLESSTHANOREQUALTO`,regex:/^<=/},{name:`EQUALS`,regex:/^=/},{name:`NOT`,regex:/^!/},{name:`AND`,regex:/^&/},{name:`OR`,regex:/^\|/},{name:`COLON`,regex:/^:/},{name:`COMMA`,regex:/^,/},{name:`LPAREN`,regex:/^\(/},{name:`RPAREN`,regex:/^\)/},{name:`LBRACE`,regex:/^{/},{name:`RBRACE`,regex:/^}/},{name:`LBRACKET`,regex:/^\[/},{name:`RBRACKET`,regex:/^\]/},{name:`NEWLINE`,regex:/^\n/},{name:`TAB`,regex:/^\t/},{name:`SPACE`,regex:/^[ ]/},{name:`NUMBER`,regex:/^[0-9]+(?=([^a-z01-9]|$))/},{name:`IDENTIFIER`,regex:/^[a-zA-Z][a-zA-Z_0-9]*(?=([^a-z01-9]|$))/},{name:`STRING`,regex:/^"[^"]*"(?=([^a-z01-9]|$))/},{name:`COMMENT`,regex:/^#[^\n]*(?=\n|$)/}],n=0,r=[];function i(){let i=e.substring(n);if(i.length==0)return!1;for(let e=0;e<t.length;e++){let a=i.match(t[e].regex);if(a)return t[e].name==`STRING`?(r.push({type:t[e].name,contents:a[0].slice(1,a[0].length-1)}),n+=a[0].length,!0):(r.push({type:t[e].name,contents:a[0]}),n+=a[0].length,!0)}throw Error(`lexer error this doesnt match any of the things:`+i.slice(0,20)+`...`)}for(;i(););return r}var a={main:{raw:[{type:`subrule`,subrule:`functiondef`,repeatZeroOrMore:!0}],polish:e=>e[0].map(c)},functiondef:{raw:[{type:`token`,tokenType:`FUNCTIONDEF`},{type:`token`,tokenType:`IDENTIFIER`},{type:`token`,tokenType:`LPAREN`},{type:`group`,subgroup:[{type:`token`,tokenType:`IDENTIFIER`},{type:`group`,subgroup:[{type:`token`,tokenType:`COMMA`},{type:`token`,tokenType:`IDENTIFIER`}],repeatZeroOrMore:!0}],optional:!0},{type:`token`,tokenType:`RPAREN`},{type:`token`,tokenType:`COLON`},{type:`subrule`,subrule:`block`,optional:!0},{type:`token`,tokenType:`NEWLINE`}],polish:e=>{let t=[];e[3]&&(t.push(e[3][0]),t.push(...e[3][1].map(e=>e[1])));let n=[];return e[6]&&(n=c(e[6])),{name:e[1],params:t,statements:n}}},block:{raw:[{type:`token`,tokenType:`INCREASE_INDENT`},{type:`subrule`,subrule:`statementOrSubblock`,repeatZeroOrMore:!0},{type:`token`,tokenType:`DECREASE_INDENT`}],polish:e=>e[1].map(c)},statementOrSubblock:{raw:[{type:`oneOfChoices`,options:[{type:`subrule`,subrule:`assignment`},{type:`subrule`,subrule:`declarationAssignment`},{type:`subrule`,subrule:`ifBlock`},{type:`subrule`,subrule:`forBlock`},{type:`subrule`,subrule:`whileBlock`},{type:`subrule`,subrule:`returnRule`},{type:`group`,subgroup:[{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`NEWLINE`}],name:`standaloneFuncall`}]}],polish:e=>e[0].name==`standaloneFuncall`?{type:`assignment`,lVal:{op:`variable`,contents:`bitBucket`},rVal:c(e[0].contents[0])}:c(e[0])},assignment:{raw:[{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`EQUALS`},{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`NEWLINE`}],polish:e=>({type:`assignment`,lVal:c(e[0]),rVal:c(e[2])})},declarationAssignment:{raw:[{type:`token`,tokenType:`LET`},{type:`token`,tokenType:`IDENTIFIER`},{type:`token`,tokenType:`EQUALS`},{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`NEWLINE`}],polish:e=>({type:`declarationAssignment`,lVal:e[1],rVal:c(e[3])})},ifBlock:{raw:[{type:`token`,tokenType:`IF`},{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`COLON`},{type:`subrule`,subrule:`block`,optional:!0},{type:`token`,tokenType:`NEWLINE`}],polish:e=>{let t=[];return e[3]&&(t=c(e[3])),{type:`if`,condition:c(e[1]),contents:t}}},forBlock:{raw:[{type:`token`,tokenType:`FOR`},{type:`token`,tokenType:`IDENTIFIER`},{type:`token`,tokenType:`IN`},{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`COLON`},{type:`subrule`,subrule:`block`,optional:!0},{type:`token`,tokenType:`NEWLINE`}],polish:e=>{let t=[];return e[5]&&(t=c(e[5])),{type:`for`,loopVariableName:e[1],iterable:c(e[3]),contents:t}}},whileBlock:{raw:[{type:`token`,tokenType:`WHILE`},{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`COLON`},{type:`subrule`,subrule:`block`,optional:!0},{type:`token`,tokenType:`NEWLINE`}],polish:e=>{let t=[];return e[3]&&(t=c(e[3])),{type:`while`,condition:c(e[1]),contents:t}}},functionCallArgumentsIncludingParens:{raw:[{type:`token`,tokenType:`LPAREN`},{type:`group`,subgroup:[{type:`subrule`,subrule:`expression`},{type:`group`,subgroup:[{type:`token`,tokenType:`COMMA`},{type:`subrule`,subrule:`expression`}],repeatZeroOrMore:!0}],optional:!0},{type:`token`,tokenType:`RPAREN`}],polish:e=>{let t=[];if(e[1]){t=[e[1][0]];for(let n=0;n<e[1][1].length;n++)t.push(e[1][1][n][1])}return t}},returnRule:{raw:[{type:`token`,tokenType:`RETURN`},{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`NEWLINE`}],polish:e=>({type:`returnStatement`,value:c(e[1])})}},o=class extends Error{constructor(e){super(`Internal Compiler Error. User, this isn't your fault. Apparently the compiler is coded wrong. If you want it, here's the error message:`+e)}};function s(e){function t(e){if(e.repeatZeroOrMore){let t=[],r;for(;;){r=u;let i=n(e);if(i.success)t.push(i.contents);else{u=r;break}}return{success:!0,contents:t}}if(e.optional){let t=u,r=n(e);return r.success?r:(u=t,{success:!0,contents:null})}return n(e)}function n(e){switch(e.type){case`token`:return d(e.tokenType);case`subrule`:{if(e.subrule==`expression`){let e=p(0);return e.success?{success:!0,contents:{name:`expression`,contents:e.contents}}:{success:!1}}if(!a[e.subrule])throw console.trace(),console.log(e),new o(`The grammar calls for a subrule that is not defined in the grammar`);let t=r(a[e.subrule].raw);return t.success?{success:!0,contents:{name:e.subrule,contents:t.contents}}:t}case`oneOfChoices`:for(let n=0;n<e.options.length;n++){let r=u,i=t(e.options[n]);if(i.success){let t,r=e.options[n];if(r.type==`subrule`)t=r.subrule,i.contents=i.contents.contents;else{if(!r.name)throw new o(`a8963249`);t=r.name}return{success:!0,contents:{name:t,contents:i.contents}}}u=r}return{success:!1};case`group`:return r(e.subgroup);default:throw new o(`parse symbol ignore modifiers failed for `+JSON.stringify(e))}}function r(e){let n=[];for(let r=0;r<e.length;r++){let i=t(e[r]);if(i.success)n.push(i.contents);else return{success:!1}}return{success:!0,contents:n}}let i=[],s=-1;function l(e,t){u>s?(i=[`Parse Error: expected `+e+` but got `+t+` at position `+u],s=u):u==s&&i.push(`Parse Error: expected `+e+` but got `+t+` at position `+u)}let u=0;function d(t){if(!e[u])return l(t,`nothing`),{success:!1,err:`TODO`};if(e[u].type!=t)return l(t,e[u].type),{success:!1,err:`TODO`};let n=e[u].contents;return u++,{success:!0,contents:n}}function f(){return e[u]?e[u]:{type:`None`,contents:``}}function p(e){let t=f();d(t.type);let n;switch(t.type){case`IDENTIFIER`:n={op:`variable`,contents:t.contents};break;case`NUMBER`:n={op:`number`,contents:Number(t.contents)};break;case`MINUS`:{let e=p(100);if(!e.success)return{success:!1};n={op:`UNARYMINUS`,operand:e.contents};break}case`NOT`:{let e=p(30);if(!e.success)return{success:!1};n={op:`NOT`,operand:e.contents};break}case`STRING`:n={op:`stringLiteral`,contents:t.contents};break;case`LPAREN`:{let e=p(0);if(!e.success||(n={op:`parengroup`,contents:e.contents},!d(`RPAREN`).success))return{success:!1};break}default:return l(`identifier, number, minus, string or lparen`,f()),{success:!1}}for(;;){if(t=f(),t.type===`LBRACKET`){d(`LBRACKET`);let e=p(0);if(!e.success||!d(`RBRACKET`).success)return{success:!1};n={op:`arrayAccess`,array:n,index:e.contents};continue}if(t.type===`LPAREN`){let e=r(a.functionCallArgumentsIncludingParens.raw);if(!e.success)return{success:!1};let t=c({name:`functionCallArgumentsIncludingParens`,contents:e.contents}).map(e=>e.contents);n={op:`functionCall`,theFunction:n,args:t};continue}let i={OR:{left:10,right:11},AND:{left:20,right:21},TESTEQUAL:{left:40,right:41},TESTGREATERTHAN:{left:40,right:41},TESTLESSTHAN:{left:40,right:41},TESTGREATERTHANOREQUALTO:{left:40,right:41},TESTLESSTHANOREQUALTO:{left:40,right:41},PLUS:{left:50,right:51},MINUS:{left:50,right:51},ASTERISK:{left:60,right:61},SLASH:{left:60,right:61}};if(!i[t.type])break;let o=i[t.type];if(o.left<e)break;d(t.type);let s=p(o.right);if(!s.success)return{success:!1};n={op:t.type,left:n,right:s.contents}}return{success:!0,contents:n}}let m=r(a.main.raw),h={name:`main`,contents:m.contents};if(u!=e.length||!m.success)throw console.log(e),console.log(i),`Parse Error`;return c(h)}function c(e){return e.name==`expression`?e.contents:((!e||!a[e.name])&&(console.log(e),console.trace()),a[e.name].polish(e.contents))}function l(e){return e.map(d)}function u(e){let t=[];for(let n=0;n<e.length;n++){let r=e[n];switch(r.type){case`declaration`:break;case`declarationAssignment`:throw new o(`This statement should have been desugared away by now`);case`assignment`:{let e=f(r.rVal);t.push(...e.bytecodeInstructions);let n;n=r.lVal.name?r.lVal.contents.contents:r.lVal,t.push({type:`assignFromVariable`,lval:n,rval:e.resultVariableName});break}case`if`:{let e=f(r.condition);t.push(...e.bytecodeInstructions);let n=m();t.push({type:`jumpIfZero`,condition:e.resultVariableName,destination:n}),t.push(...u(r.contents)),t.push({type:`label`,name:n});break}case`while`:{let e=m(),n=m();t.push({type:`label`,name:e});let i=f(r.condition);t.push(...i.bytecodeInstructions),t.push({type:`jumpIfZero`,condition:i.resultVariableName,destination:n}),t.push(...u(r.contents)),t.push({type:`unconditionalJump`,destination:e}),t.push({type:`label`,name:n});break}case`returnStatement`:{let e=f(r.value);t.push(...e.bytecodeInstructions),t.push({type:`return`,value:e.resultVariableName});break}default:throw new o(`An unknown statement type was given to the astToBytecode stuff. The type is: `+r.type+`The whole statement was `+JSON.stringify(r))}}return t}function d(e){let t=u(e.statements),n=[];for(let e=0;e<t.length;e++)t[e].type==`label`&&(n[t[e].name]=e,t[e]={type:`nop`});for(let e=0;e<t.length;e++)t[e].type==`jumpIfZero`&&(t[e].destination=n[t[e].destination]),t[e].type==`jumpIfNotZero`&&(t[e].destination=n[t[e].destination]),t[e].type==`unconditionalJump`&&(t[e].destination=n[t[e].destination]);return{name:e.name,paramNames:e.params,statements:t}}function f(e){switch(e.op){case`variable`:return{bytecodeInstructions:[],resultVariableName:e.contents};case`functionCall`:{let t=m(),n=[],r=e.args.map(f);for(let e=0;e<r.length;e++)n.push(...r[e].bytecodeInstructions);let i=f(e.theFunction),a=i.resultVariableName,o=i.bytecodeInstructions;return n.push(...o),n.push({type:`assignFromFunctionCall`,lval:t,varHoldingFunctionName:a,parameters:r.map(e=>e.resultVariableName)}),{bytecodeInstructions:n,resultVariableName:t}}case`arrayAccess`:{let t=m(),n=[],r=f(e.index);n.push(...r.bytecodeInstructions);let i=f(e.array),a=i.resultVariableName,o=i.bytecodeInstructions;return n.push(...o),n.push({type:`assignFromArrayAcces`,lval:t,nameOfVarHoldingArray:a,index:r.resultVariableName}),{bytecodeInstructions:n,resultVariableName:t}}case`number`:{let t=m();return{bytecodeInstructions:[{type:`assignFromLiteral`,lval:t,rval:e.contents}],resultVariableName:t}}case`UNARYMINUS`:{let t=m(),n=f(e.operand),r=[];r.push(...n.bytecodeInstructions);let i=m();return r.push({type:`assignFromLiteral`,lval:i,rval:0}),r.push({type:`assignMath`,lval:t,lOperand:i,operation:`-`,rOperand:n.resultVariableName}),{bytecodeInstructions:r,resultVariableName:t}}case`NOT`:{let t=m(),n=f(e.operand),r=[];r.push(...n.bytecodeInstructions);let i=m();return r.push({type:`assignFromLiteral`,lval:i,rval:0}),r.push({type:`assignMath`,lval:t,lOperand:i,operation:`TESTEQUAL`,rOperand:n.resultVariableName}),{bytecodeInstructions:r,resultVariableName:t}}case`stringLiteral`:{let t=m();return{bytecodeInstructions:[{type:`assignFromLiteralString`,lval:t,rval:e.contents}],resultVariableName:t}}case`parengroup`:return f(e.contents);case`PLUS`:case`MINUS`:case`ASTERISK`:case`SLASH`:case`TESTEQUAL`:case`TESTGREATERTHAN`:case`TESTLESSTHAN`:case`TESTGREATERTHANOREQUALTO`:case`TESTLESSTHANOREQUALTO`:case`OR`:case`AND`:return t(e);default:throw new o(`An unknown expression operation was given to the astToBytecode stuff. The expression is: `+JSON.stringify(e))}function t(e){let t={OR:`OR`,AND:`AND`,TESTEQUAL:`TESTEQUAL`,TESTGREATERTHAN:`TESTGREATERTHAN`,TESTLESSTHAN:`TESTLESSTHAN`,TESTGREATERTHANOREQUALTO:`TESTGREATERTHANOREQUALTO`,TESTLESSTHANOREQUALTO:`TESTLESSTHANOREQUALTO`,PLUS:`+`,MINUS:`-`,ASTERISK:`ASTERISK`,SLASH:`SLASH`}[e.op],n=m(),r=f(e.left),i=f(e.right),a=[];return a.push(...r.bytecodeInstructions),a.push(...i.bytecodeInstructions),a.push({type:`assignMath`,lval:n,lOperand:r.resultVariableName,operation:t,rOperand:i.resultVariableName}),{bytecodeInstructions:a,resultVariableName:n}}}var p=0;function m(){return`__abc`+p++}var h=[{name:`White King`,purchaseCostFunction:`havePlayerPay( playerID, 3)`,costUIString:`$3`,action:`
let choice = getUserChoice( userID, "Pick a move type",createArray("Move orthogonally","Move diagonally"))
if choice:
	doLeaperMove( userID, myPieceID, 1, 0)
if !choice:
	doLeaperMove( userID, myPieceID, 1, 1)
	`,effects:[]},{name:`Black King`,purchaseCostFunction:`havePlayerPay( playerID, 3)`,costUIString:`$3`,action:`
let choice = getUserChoice( userID, "Pick a move type", createArray("Move orthogonally","Move diagonally"))
if choice:
	doLeaperMove( userID, myPieceID, 1, 0)
if !choice:
	doLeaperMove( userID, myPieceID, 1, 1)
`,effects:[]},{name:`Wazir`,purchaseCostFunction:`havePlayerPay( playerID, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 1 space vertically or horizontally.`,action:`doLeaperMove( userID, myPieceID, 1, 0)`,effects:[]},{name:`Dababa`,purchaseCostFunction:`havePlayerPay( playerID, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 2 spaces vertically or horizontally, jumping over pieces.`,action:`doLeaperMove( userID, myPieceID, 2, 0)`,effects:[]},{name:`03`,purchaseCostFunction:`havePlayerPay( playerID, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 3 spaces vertically or horizontally, jumping over pieces.`,action:`doLeaperMove( userID, myPieceID, 3, 0)`,effects:[]},{name:`Dusk`,purchaseCostFunction:`havePlayerPay( playerID, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 4 spaces vertically or horizontally, jumping over pieces.`,action:`doLeaperMove( userID, myPieceID, 4, 0)`,effects:[]},{name:`7`,purchaseCostFunction:`havePlayerPay( playerID, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 5 spaces vertically or horizontally, jumping over pieces.`,action:`doLeaperMove( userID, myPieceID, 5, 0)`,effects:[]},{name:`Wheel`,purchaseCostFunction:`havePlayerPay( playerID, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 6 spaces vertically or horizontally, jumping over pieces.`,action:`doLeaperMove( userID, myPieceID, 6, 0)`,effects:[]},{name:`Sliced Bread`,purchaseCostFunction:`havePlayerPay( playerID, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 7 spaces vertically or horizontally, jumping over pieces.`,action:`doLeaperMove( userID, myPieceID, 7, 0)`,effects:[]},{name:`Knight`,purchaseCostFunction:`havePlayerPay( playerID, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 2 spaces vertically or horizontally and then 1 space in a direction perpendicular to that.`,action:`doLeaperMove( userID, myPieceID, 2, 1)`,effects:[]},{name:`Flamingo`,purchaseCostFunction:`havePlayerPay( playerID, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 6 spaces vertically or horizontally and then 1 space in a direction perpendicular to that.`,action:`doLeaperMove( userID, myPieceID, 6, 1)`,effects:[]},{name:`Queen`,purchaseCostFunction:`havePlayerPay( playerID, 7)`,costUIString:`$7`,simpleRule:`ACTION: Move any number of spaces vertically, horizontally, or diagonally.`,action:`
let choice = getUserChoice( userID, "Pick a move type", createArray("Move orthogonally","Move diagonally"))
if choice:
	doRiderMove( userID, myPieceID, 1, 0)
if !choice:
	doRiderMove( userID, myPieceID, 1, 1)
`,effects:[]},{name:`Rook`,purchaseCostFunction:`havePlayerPay( playerID, 5)`,costUIString:`$5`,simpleRule:`ACTION: Move any number of spaces vertically or horizontally.`,action:`doRiderMove( userID, myPieceID, 1, 0)`,effects:[]},{name:`Bishop`,purchaseCostFunction:`havePlayerPay( playerID, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move any number of spaces diagonally.`,action:`doRiderMove( userID, myPieceID, 1, 1)`,effects:[]},{name:`Disney Shadow`,purchaseCostFunction:`havePlayerPay( playerID, 17)`,costUIString:`$17`,simpleRule:`ACTION: Move like a Queen or Knight, then capture all oponent pieces adjacent to this.`,action:`
let choice = getUserChoice( userID, "Pick a move type", createArray("Move Knightly","Move Queenly"))
if choice:
	doLeaperMove( userID, myPieceID, 2, 1)
if !choice:
	let choice2 = getUserChoice( userID, "Pick a move type", createArray("Move orthogonally","Move diagonally"))
	if choice2:
		doRiderMove( userID, myPieceID, 1, 0)
	if !choice2:
		doRiderMove( userID, myPieceID, 1, 1)
for loc in getAllAdjacentLocs(getPieceLocation(myPieceID)):
	#print(loc)
	captureAllPiecesAtLoc( loc)
`,effects:[]},{name:`Barbarian`,purchaseCostFunction:`havePlayerPay( playerID, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move any odd number of squares vertically and then one horizontally.`,action:`

#First, move any even number of spaces vertically

let choice = getUserChoice( userID, "Pick move up or down", createArray("Up","Down"))
let verticalDirection = "placeholder"
if choice:
	verticalDirection = 0 #North
if !choice:
	verticalDirection = 2 #south

let done = 0
let i = 0
for unused in range(100):
	if !done:
		done = getUserChoice( userID, "Continue moving?", createArray("Continue","or not")) == 1
	if !done: # We need to have a 2nd condition here (even though it is exacly the same as the last condition) because the player could stop moving without moving at all yet, and done would have just been set. We need to do this because 0 is an even number
		movePieceInDirection( myPieceID, verticalDirection)
		i = i + 1


if mod( i, 2):
	throwError("Tried to move off of the board") # I know thats not really what happened but for now the branching sim stuff only responds well to that string being thrown

#Now, move 1 space horizontally


let horizontalDirection = getUserChoiceOfArray( userID, createArray( 1, 3), createArray("East","West"), "Pick move left or right")
movePieceInDirection( myPieceID, horizontalDirection)


`,effects:[]},{name:`Brick`,purchaseCostFunction:`havePlayerPay( playerID, 2)`,costUIString:`$2`,simpleRule:`ACTION: Move (without capturing) one space in any direction. EFFECT: When this pieces is captured, gain $2.`,action:`
moveWithoutCapturing( state["pieces"][myPieceID], getUserChoiceOfArray( userID, getAllDirections(), getAllDirections(), "Pick a move direction"))
`,effects:[{replacedFunction:`capturePiece`,newFunction:`capturePieceBrickVariant`}],effectCode:`

def capturePieceBrickVariant( pieceID):
	if pieceID == THIS_PIECE_ID:
		givePlayerMoney( state["pieces"][THIS_PIECE_ID]["position"]["color"], 2)
	assignArray(state["pieces"][pieceID]["position"], "onBoard", 0)
`},{name:`Hypotenuse`,purchaseCostFunction:`havePlayerPay( playerID, 6)`,costUIString:`$6`,simpleRule:`ACTION: Gain $3.`,action:`givePlayerMoney( userID, 3)`,effects:[]},{name:`Jabisky`,purchaseCostFunction:`havePlayerPay( playerID, 5)`,costUIString:`$5`,simpleRule:`ACTION: Jump over two spaces and then move one diagonally in the direction its heading. Gain $1.`,action:`
#TODO for now I am simplifying it to just have it move as a leaper. The real version should end up in the same spot, but the last move should be along the diagonal and not visit the space in between
doLeaperMove( userID, myPieceID, 3, 1)
givePlayerMoney( userID, 1)`,effects:[]},{name:`Not Destiny`,purchaseCostFunction:`havePlayerPay( playerID, 1)`,costUIString:`$1`,simpleRule:`ACTION: Move up to two spaces perpendicularly.`,action:`
let choice = getUserChoice( userID, "Pick a move type", createArray("Move 1","Move 2"))
if choice:
	doLeaperMove( userID, myPieceID, 1, 0)
if !choice:
	doLeaperMove( userID, myPieceID, 2, 0)
`,effects:[]},{name:`Phone`,purchaseCostFunction:`havePlayerPay( playerID, 4)`,costUIString:`$4`,simpleRule:`ACTION: Repeat 2 times: Move and capture like a piece next to this.`,action:`
for i in range(2):
	let thisPieceLoc = state["pieces"][myPieceID]["position"]
	
	#first, we need to make sure that there is a piece to copy. If not, Phone cannot move
	if length(getAllAdjacentPieces(thisPieceLoc)) == 0:
		throwError("Tried to move off of the board")
	
	let pieceToCopy = getUserChoiceOfArray( userID, getAllAdjacentPieces(thisPieceLoc), getAllAdjacentPieces(thisPieceLoc), "Pick a piece to copy")
	
	pieceToCopy["actionFunction"]( userID, myPieceID)
`,effects:[]}];function g(){function e(e){let t=e.length;for(;t!=0;){let n=Math.floor(Math.random()*t);t--,[e[t],e[n]]=[e[n],e[t]]}}let t=h.length-2,n=[];for(let e=0;e<t;e++)n[e]=e;e(n);let r=[];for(let e=0;e<t;e++){let i=n[e];i>=t-8?r[e+2]={inMarket:1,marketPosition:i-(t-8)}:r[e+2]={inStack:1,stackPosition:i}}r[0]={onBoard:1,x:4,y:0,color:0},r[1]={onBoard:1,x:4,y:7,color:1};let i=[];for(let e=0;e<h.length;e++){let t=h[e];i.push({name:t.name,position:r[e],actionString:t.action,purchaseCostString:t.purchaseCostFunction,effects:t.effects,costUIString:t.costUIString})}let a={pieces:i,isItWhitesTurn:!0,coinLocations:[]};for(let e=0;e<a.pieces.length;e++)a.pieces[e].actionFunction=`doActionOfPieceWithID`+e;for(let e=0;e<a.pieces.length;e++)a.pieces[e].doPurchaseCost=`doPurchaseCostOfPieceWithID`+e;for(let e=0;e<a.pieces.length;e++)a.pieces[e].id=e;return a}var _=document.createElement(`canvas`),v={left:0,right:0,top:0,bottom:0},y=8,b=80,x={x:640,y:0,width:200,height:800};_.width=640+v.left+v.right+x.width,_.height=640+v.top+v.bottom;var S=_.getContext(`2d`);window.addEventListener(`load`,()=>{document.body.appendChild(_)});var C;function w(e){console.warn(`depricated`),C=e}function T(){let e=[];for(let t=0;t<C.length;t++)e.push({startLocX:C[t].startLoc.x,startLocY:C[t].startLoc.y,endLocX:C[t].endLoc.x,endLocY:C[t].endLoc.y});return e}function E(){let e=[];for(let t=0;t<2;t++){e[t]=0;for(let n=0;n<j.coinLocations.length;n++)t==j.coinLocations[n]&&e[t]++}return e}async function D(e,t,n){if(C=n,t==`Pick an action`)return O=`action`,B(`Make a move --- Wallet Sizes White: `+E()[0]+` Black: `+E()[1]),await A();if(t==`Market`)return O=`market`,B(`Pick something to buy --- Wallet Sizes White: `+E()[0]+` Black: `+E()[1]),await A();if(t==`Where to put the new piece?`)return O=`placePurchace`,B(`Pick a place to put your new hireling`),await A();throw`error UI does not support this yet`}var O=null,k=null;function A(){return new Promise(e=>{k=e})}var j;function M(e){j=e;let t=[];for(let e=0;e<8;e++){t[e]=[];for(let n=0;n<8;n++)t[e][n]=``}let n=[];for(let e=0;e<8;e++){n[e]=[];for(let t=0;t<8;t++)n[e][t]=``}for(let r=0;r<e.pieces.length;r++){let i=e.pieces[r];i.position.onBoard&&(t[i.position.x][i.position.y]=i.name,n[i.position.x][i.position.y]=i.position.color)}for(let e=0;e<8;e++)for(let t=0;t<8;t++)S.fillStyle=(e+t)%2==0?`tan`:`brown`,S.fillRect(e*b+v.left,t*b+v.top,b,b);if(N){S.fillStyle=`blue`,S.fillRect(N.x*b+v.left,560-N.y*b+v.top,b,b),S.fillStyle=`grey`,P=T();for(let e=0;e<P.length;e++){let t=P[e];t.startLocX==N.x&&t.startLocY==N.y&&S.fillRect(t.endLocX*b+v.left+5,560-t.endLocY*b+v.top+5,70,70)}}for(let e=0;e<8;e++)for(let r=0;r<8;r++)S.fillStyle=n[e][r]?`black`:`white`,S.fillText(t[e][r],e*b+v.left,560-r*b+15+v.top);z(e)}var N=void 0,P=void 0;function F(e,t){if(k!=null)switch(O){case`action`:{let n=Math.floor(e/b),r=Math.floor(t/b);if(r=7-r,n<0||n>=y||r<0||r>=y)return;if(N){let e=!1;P=T();for(let t=0;t<P.length;t++){let i=P[t];if(i.startLocX==N.x&&i.startLocY==N.y&&i.endLocX==n&&i.endLocY==r){e=!0;break}}if(e){let e;for(let t=0;t<C.length;t++)if(N.x==C[t].startLoc.x&&N.y==C[t].startLoc.y&&n==C[t].endLoc.x&&r==C[t].endLoc.y){e=t;break}k(e),k=null,O=null,N=void 0}else console.log(`not allowed`)}else{let e=!1;P=T();for(let t=0;t<P.length;t++){let i=P[t];if(i.startLocX==n&&i.startLocY==r){e=!0;break}}e?(N={x:n,y:r},M(j)):console.log(`not allowed`)}return}case`placePurchace`:{let n=Math.floor(e/b),r=Math.floor(t/b);if(r=7-r,n<0||n>=y||r<0||r>=y)return;let i=null;for(let e=0;e<C.length;e++)if(n==C[e].x&&r==C[e].y){i=e;break}if(i===null)return;k(i),k=null,O=null,M(j);return}case`market`:{if(e-=x.x,t-=x.y,e<0||e>x.width||t<0||t>x.height)return;let n=Math.floor(t/L),r=R();if(n<0||n>=r.length)return;k(n),k=null,O=null;return}default:throw`err0249`}}function I(e){e.preventDefault();let t=_.getBoundingClientRect(),n=(e.clientX-t.left)*(_.width/t.width),r=(e.clientY-t.top)*(_.height/t.height);n-=v.left,r-=v.top,F(n,r)}_.style.touchAction=`none`,_.addEventListener(`pointerdown`,I);var L=50;function R(){let e=j,t=[];for(let n=0;n<e.pieces.length;n++){let r=e.pieces[n].position;r.inMarket&&(t[r.marketPosition]=e.pieces[n].name+`, cost `+e.pieces[n].costUIString)}return t.push(`Done`),t}function z(e){let t=R();S.fillStyle=`black`,S.fillRect(x.x,x.y,x.width,x.height);for(let e=0;e<t.length;e++)S.fillStyle=`orange`,S.fillRect(x.x+3,x.y+L*e+3,x.width-6,44),S.fillStyle=`black`,S.fillText(t[e],x.x+3+10,x.y+L*e+L/2)}function B(e){document.getElementById(`messageDisplayer`).innerHTML=e}var V=class extends Error{constructor(e){super(`ChessLangStandardLibraryError:`+e)}};function H(e){for(let t=0;t<e.stack.length;t++){let n=e.stack[t];n.localVariables.state=e.state}}var U=[{name:`print`,argTypes:[`string`],effect:async function(e){console.warn(`Print function used for debugging: `+e),console.warn(`Or, if this is more helpful,: `+JSON.stringify(e))}},{name:`length`,effect:async function(e){return e.length}},{name:`mod`,effect:async function(e,t){return e%t}},{name:`range`,effect:async function(e){let t=[];for(let n=0;n<e;n++)t.push(n);return t}},{name:`createLoc`,effect:async function(e,t){return{x:e,y:t}}},{name:`throwError`,effect:async function(e){throw Error(e)}},{name:`createArray`,effect:async function(...e){return e}},{name:`setState`,effect:async function(e){G.state=e,H(G)}},{name:`endGame`,effect:async function(e){console.log(e);let t=document.createElement(`p`);t.innerHTML=e,document.body.appendChild(t)}},{name:`createEmptyArray`,effect:async function(e){return[]}},{name:`assignArray`,effect:async function(e,t,n){e[t]=n}},{name:`uiUpdateState`,effect:async function(){G.amIASim||M(G.state)}},{name:`uiHint`,effect:async function(e){if(G.amIASim){if(e.startLoc)G.state.startLoc=e.startLoc;else if(e.endLoc)G.state.endLoc=e.endLoc;else throw`err1213243`;return}w(e)}},{name:`simulateAllChoicesInFunction`,effect:async function(e,...t){let n=[],r=new K(G.bytecode,structuredClone(G.state));for(W=[r],r.idNum=Math.random(),r.jumpToFunction(e,t),H(r);W.length>0;){let e=W[0];try{await e.runCourse(),n.push(e.state)}catch(e){if(e.message!=`Tried to move off of the board`)throw e;n.push(`err`)}W.shift()}return n}},{name:`getUserChoice`,effect:async function(e,t,n){let r=n.length;if(G.amIASim){for(let e=0;e<r-1;e++){let t=new K(G.bytecode,structuredClone(G.state));t.stack=structuredClone(G.stack),W.push(t),H(t);let n=t;n.idNum=Math.random();let r=n.stack[n.stack.length-1],i=n.getBytecodeWrapperOfFunction(r.functionName).statements[r.instructionPointer],a=r.localVariables;if(a[i.lval]=e+1,r.instructionPointer++,n.returnIfReachedEnd()==`finished running program`)throw`Ran into erro the program finished with getUserChoice. Internal error`}return 0}if(r<=0)throw new V(`That isn't much of a choice, is it?`);return await D(e,t,n)}}],W=[],G=null,K=class{constructor(e,t){this.stack=[],this.state=t,this.bytecode=e,this.ifSimChoicesMade=[],this.amIASim=!0}jumpToFunction(e,t){for(let t=0;t<this.state.pieces.length;t++){let n=this.state.pieces[t];n.position.onBoard&&n.effects.length&&e==n.effects[0].replacedFunction&&(e=n.effects[0].newFunction)}let n=[],r=this.getBytecodeWrapperOfFunction(e);if(t.length!=r.paramNames.length)throw console.log(this.stack),console.log(this.bytecode),Error(`passed wrong number of parameters to a function. The function you tried to call is `+e+` with parameters `+t);for(let e of t)if(e===void 0)throw console.log(this.stack),console.log(this.bytecode),`Error, param undefined`;for(let e=0;e<r.paramNames.length;e++)n[r.paramNames[e]]=t[e];n.state=this.state,this.stack.push({functionName:e,instructionPointer:0,localVariables:n})}async beASim(e,t){return this.jumpToFunction(e,t),await this.runCourse(),this.state}async runCourse(){for(;;){G=this;let e=this.stack[this.stack.length-1],t=this.getBytecodeWrapperOfFunction(e.functionName).statements[e.instructionPointer];switch(t.type){case`assignFromVariable`:{let n=e.localVariables,r=t.lval.contents;if(r===void 0||t.lval.op!=`variable`)throw new o(`Invalid Assignment LVal!`);n[r]=n[t.rval],e.instructionPointer++;break}case`assignFromArrayAcces`:{let n=e.localVariables,r=n[t.index],i=n[t.nameOfVarHoldingArray];n[t.lval]=i[r],e.instructionPointer++;break}case`assignFromLiteral`:{let n=e.localVariables;n[t.lval]=t.rval,e.instructionPointer++;break}case`nop`:e.instructionPointer++;break;case`assignFromLiteralString`:{let n=e.localVariables;n[t.lval]=t.rval,e.instructionPointer++;break}case`assignFromFunctionCall`:{let n=e.localVariables,r=!1;for(let i=0;i<U.length;i++)U[i].name==n[t.varHoldingFunctionName]&&(n[t.lval]=await U[i].effect(...t.parameters.map(e=>n[e])),e.instructionPointer++,r=!0);for(let i=0;i<U.length;i++)U[i].name==t.varHoldingFunctionName&&(n[t.lval]=await U[i].effect(...t.parameters.map(e=>n[e])),e.instructionPointer++,r=!0);if(r)break;n[t.varHoldingFunctionName]?this.jumpToFunction(n[t.varHoldingFunctionName],t.parameters.map(e=>n[e])):this.jumpToFunction(t.varHoldingFunctionName,t.parameters.map(e=>n[e]));break}case`assignMath`:{let n=e.localVariables;switch(t.operation){case`+`:n[t.lval]=n[t.lOperand]+n[t.rOperand];break;case`-`:n[t.lval]=n[t.lOperand]-n[t.rOperand];break;case`TESTLESSTHAN`:n[t.lval]=n[t.lOperand]<n[t.rOperand];break;case`TESTGREATERTHAN`:n[t.lval]=n[t.lOperand]>n[t.rOperand];break;case`TESTLESSTHANOREQUALTO`:n[t.lval]=n[t.lOperand]<=n[t.rOperand];break;case`TESTGREATERTHANOREQUALTO`:n[t.lval]=n[t.lOperand]>=n[t.rOperand];break;case`OR`:n[t.lval]=n[t.lOperand]||n[t.rOperand];break;case`AND`:n[t.lval]=n[t.lOperand]&&n[t.rOperand];break;case`TESTEQUAL`:n[t.lval]=n[t.lOperand]==n[t.rOperand];break;case`ASTERISK`:n[t.lval]=n[t.lOperand]*n[t.rOperand];break;case`SLASH`:n[t.lval]=n[t.lOperand]/n[t.rOperand];break;default:throw Error(`invalid opcode math operation: `+t.operation)}e.instructionPointer++;break}case`jumpIfNotZero`:e.localVariables[t.condition]?e.instructionPointer=t.destination:e.instructionPointer++;break;case`unconditionalJump`:e.instructionPointer=t.destination;break;case`jumpIfZero`:e.localVariables[t.condition]?e.instructionPointer++:e.instructionPointer=t.destination;break;case`return`:{let n=e.localVariables;n.r=n[t.value],e.instructionPointer=this.getBytecodeWrapperOfFunction(e.functionName).statements.length;break}default:throw new o(`invalid opcode instruction: `+JSON.stringify(t))}if(this.returnIfReachedEnd()==`finished running program`)return}}returnIfReachedEnd(){let e=this.stack[this.stack.length-1];if(this.getBytecodeWrapperOfFunction(e.functionName).statements.length==e.instructionPointer){if(this.stack.length==1)return`finished running program`;let t=e.localVariables.r;this.stack.pop();let n=this.stack[this.stack.length-1],r=n.localVariables,i=this.getBytecodeWrapperOfFunction(n.functionName).statements[n.instructionPointer];if(r[i.lval]=t,n.instructionPointer++,this.returnIfReachedEnd()==`finished running program`)return`finished running program`}}getBytecodeWrapperOfFunction(e){for(let t=0;t<this.bytecode.length;t++)if(this.bytecode[t].name==e)return this.bytecode[t];throw console.log(this.stack,this.bytecode),Error(`error function `+e+` does not exist`)}};async function q(e){let t=new K(e,g());t.amIASim=!1,await t.beASim(`main`,[])}function J(e){return X(e),Y(e),e}function Y(e){function t(e){for(let n=0;n<e.length;n++)switch(e[n].type){case`declarationAssignment`:let r=e[n];r.type=`assignment`;let i={type:`declaration`,name:r.lVal};e.splice(n,0,i),n++,r.lVal={op:`variable`,contents:r.lVal};continue;case`if`:case`for`:case`while`:t(e[n].contents)}}for(let n of e)t(n.statements)}function X(e){for(let t of e)Z(t.statements);return e}function Z(e){for(let t=0;t<e.length;t++){if(e[t].type==`for`){let n=e[t],r=m(),i=n.loopVariableName,a=m(),o={op:`TESTLESSTHAN`,left:{op:`variable`,contents:r},right:{op:`functionCall`,theFunction:{op:`variable`,contents:`length`},args:[{op:`variable`,contents:a}]}},s=n.contents;s.push({type:`assignment`,lVal:{op:`variable`,contents:r},rVal:{op:`PLUS`,left:{op:`variable`,contents:r},right:{op:`number`,contents:1}}}),s.unshift({type:`declarationAssignment`,lVal:i,rVal:{op:`arrayAccess`,array:{op:`variable`,contents:a},index:{op:`variable`,contents:r}}}),e[t]={type:`while`,condition:o,contents:s};let c={type:`declarationAssignment`,lVal:a,rVal:n.iterable};e.splice(t,0,c),t++;let l={type:`declarationAssignment`,lVal:r,rVal:{op:`number`,contents:0}};e.splice(t,0,l),t++}e[t].type==`if`&&Z(e[t].contents),e[t].type==`for`&&Z(e[t].contents),e[t].type==`while`&&Z(e[t].contents)}}function Q(t){let n=s(e(t));return n=J(n),l(n)}function $(e){q(e)}var ee=`

# Directions are stored as 0 - N, 1 - E, 2 - S, 3 - W,
# y==0 is at the bottom of the board
# White starts at the bottom of the board

# TODO in general this is not very well coded
# TODO have ChessLang support "true" and "false" instead of just 1 and 0

#TODO have stuff work with diagonals

#TODO the parser currently doesnt support having no parameters, so there is a 1 passed to stuff
#TODO apparently the FOR loops still reevalueates the condition thing each time

#TODO assigning the state variable to something else does not currently actually change the state
# state = choices[0] See above, this line doesnt work currently

# locs are arrays of x, y

# TODO make it be so that the main function returning a string is how the game ends





def getMoneyPlayerHas( playerID):
	let result = 0
	for coin in state["coinLocations"]:
		if coin == playerID:
			result = result + 1
	return result


def givePlayerMoney( playerID, amount):
	for i in range(amount):
		assignArray( state["coinLocations"], length(state["coinLocations"]), playerID)

def havePlayerPay( playerID, amount):
	
	
	let result = 0
	let i = 0
	for coin in state["coinLocations"]:
		
		if amount > 0:
			if coin == playerID:
				amount = amount - 1
				assignArray( state["coinLocations"], i, "bank") #TODO remove it from the array
		i = i + 1
	
	
	if amount > 0:
		throwError("Tried to move off of the board")


def main():
	
	
	
	let WHITE_ID = 0
	let BLACK_ID = 1
	
	let WHITE_KING_ID = 0
	let BLACK_KING_ID = 1
	
	givePlayerMoney( WHITE_ID, 15)
	givePlayerMoney( BLACK_ID, 15)
	
	
	
	uiUpdateState()
	
	while 1:
		
		
		if !state["pieces"][WHITE_KING_ID]["position"]["onBoard"]:
			endGame("Black won")
			return "Black won"
		
		let choices = simulateAllChoicesInFunction("doPlayerTurn", WHITE_ID)
		
		let viableChoices = filterA( choices, "isNotErr")
		if length(viableChoices) == 0:
			endGame("Stalemate")
			return "Stalemate"
		
		
		let choice = getUserChoice( WHITE_ID, "Pick an action", viableChoices)
		
		setState(viableChoices[choice]) #TODO i should be able to just do state = blablabla, but that does not work for now with the interpreter
		
		uiUpdateState()
		
		# Now do the buying part
		givePlayerMoney( WHITE_ID, 1)
		buyPhase(WHITE_ID)
		
		uiUpdateState()
		
		
		if !state["pieces"][BLACK_KING_ID]["position"]["onBoard"]:
			endGame("White won")
			return "White won"
		
		let choices2 = simulateAllChoicesInFunction("doPlayerTurn", BLACK_ID)
		
		let viableChoices2 = filterA( choices2, "isNotErr")
		if length(viableChoices2) == 0:
			endGame("Stalemate")
			return "Stalemate"
		
		
		let choice2 = getUserChoice( BLACK_ID, "Pick an action", viableChoices2)
		setState(viableChoices2[choice2]) #TODO i should be able to just do state = blablabla, but that does not work for now with the interpreter
		
		
		uiUpdateState()
		
		# Now do the buying part
		givePlayerMoney( BLACK_ID, 1)
		buyPhase(BLACK_ID)
		
		uiUpdateState()
	




#TODO hinting to the UI where each move starts and ends could be done better
def doPlayerTurn(playerID):
	
	let idOfPieceToMove = getUserChoiceOfArray( playerID, getAllPiecesOnBoardOfCertainColorIDs(playerID), range(length(getAllPiecesOnBoardOfCertainColorIDs(playerID))), "Pick a piece to move" )
	
	
	# UI hint stuff
	let loc = getPieceLocation( idOfPieceToMove)
	assignArray(state, "startLoc", createLoc(loc["x"],loc["y"])) #While not strictly required, this is really helpful for the UI
	
	state["pieces"][idOfPieceToMove]["actionFunction"]( playerID, idOfPieceToMove)
	
	
	
	# UI hint stuff
	loc = getPieceLocation( idOfPieceToMove)
	assignArray(state, "endLoc", createLoc(loc["x"],loc["y"])) #While not strictly required, this is really helpful for the UI
	
	# uiUpdateState(1) #This would do nothing since this is in a sim


def buyPhase( playerID):
	
	for i in range(1000):
		
		let options = getMarket()
		assignArray( options, length(options), "Done")
		let choice = getUserChoice( playerID, "Market", options)
		
		if choice == length(options) - 1:
			return 1
		
		buyPiece( playerID, choice)

def getAllLocs():
	let result = createEmptyArray()
	for i in range(8):
		for j in range(8):
			let loc = createEmptyArray()
			assignArray( loc, "x", i)
			assignArray( loc, "y", j)
			assignArray( result, i + j * 8, loc)
	return result


def getAllLocsABoughtPieceCanGo( playerID):
	let result = createEmptyArray()
	for loc in getAllLocs():
		if playerID == 0 & loc["y"] < 2:
			assignArray( result, length(result), loc)
		if playerID == 1 & loc["y"] > 5:
			assignArray( result, length(result), loc)
	
	result = filterA( result, "isLocOccupied")
	
	return result


def isLocOccupied( loc):
	return length(getPiecesAtLoc( loc)) == 0


def payCostOfBuyingPiece( playerID, piece):
	piece["doPurchaseCost"]( playerID, piece["id"])

def buyPiece( playerID, placeInMarket):
	
	
	# let choices = simulateAllChoicesInFunction("doPlayerTurn", playerID, getMarket()[placeInMarket])
	
	
	let piece = getMarket()[placeInMarket]
	
	#To see if the player can pay the cost of the piece, we simulate doing the cost function. The cost function is almost always making the player pay money to the bank, but it can be any function in general
	let resultStates = simulateAllChoicesInFunction("payCostOfBuyingPiece", playerID, piece)
	
	#There could be a user choice within the cost function, so account for that possibility
	let viableChoices = filterA( resultStates, "isNotErr")
	if length(viableChoices) == 0:
		#There are no cases where the player can pay the cost
		print("cant buy that, too expensive")
		return 1 #return without actually buying the piece
	
	if length(viableChoices) > 1:
		throwError("TODO not supported yet")
	
	setState(viableChoices[0]) #TODO i should be able to just do state = blablabla, but that does not work for now with the interpreter
	
	piece = getMarket()[placeInMarket] #we need to reset it because it no longer corresponds to the actual piece because the state has been reset TODO make it so this is not needed
	
	let locationToPlace = getUserChoiceOfArray( playerID, getAllLocsABoughtPieceCanGo( playerID), getAllLocsABoughtPieceCanGo( playerID), "Where to put the new piece?")
	
	
	assignArray( piece["position"], "inMarket", 0)
	assignArray( piece["position"], "onBoard", 1)
	assignArray( piece["position"], "x", locationToPlace["x"])
	assignArray( piece["position"], "y", locationToPlace["y"])
	assignArray( piece["position"], "color", playerID)
	
	replenishMarket()
	uiUpdateState()


def getStack():
	let result = createEmptyArray()
	for piece in state["pieces"]:
		if piece["position"]["inStack"]:
			assignArray( result, piece["position"]["stackPosition"], piece)
	return result





# The high numbers are at the top of the stack. 0 is the bottom card of the stack
def replenishMarket():
	
	
	let MARKET_SIZE = 8
	
	# print(getMarket(1))
	
	let stack = getStack()
	
	if !length(stack):
		throwError("Ran out of cards, cannot replenish the market")
	
	
	for i in range(1000):
		
		#First, we need to see if the market has any holes. We cannot just take the length of getMarket, because currently that returns an array with holes in it
		let numOfMarketCards = 0
		for piece in getMarket():
			if piece:
				if piece["position"]:
					if piece["position"]["inMarket"]:
						numOfMarketCards = numOfMarketCards + 1
		
		if numOfMarketCards == MARKET_SIZE:
			return 1
		
		
		let topPieceOfDeck = stack[length(stack) - 1]
		assignArray( topPieceOfDeck["position"], "inStack", 0)
		assignArray( topPieceOfDeck["position"], "inMarket", 1)
		assignArray( topPieceOfDeck["position"], "marketPosition", getEmptyMarketPosition())
		
	uiUpdateState()
	



def getEmptyMarketPosition():
	
	let MARKET_SIZE = 8
	let market = getMarket()
	let isThingPresent = createEmptyArray()
	
	
	for i in range(MARKET_SIZE):
		assignArray( isThingPresent, i, 0)
	
	
	for piece in market:
		if piece:
			if piece["position"]:
				if piece["position"]["inMarket"]:
					assignArray( isThingPresent, piece["position"]["marketPosition"], 1)
	
	
	for i in range(length(isThingPresent)):
		if !isThingPresent[i]:
			return i
	
	throwError("Error tried to get an empty market spot, but the market is all full")
	


def getMarket():
	let result = createEmptyArray()
	for piece in state["pieces"]:
		if piece["position"]["inMarket"]:
			assignArray( result, piece["position"]["marketPosition"], piece)
	return result


`,te=`







def doLeaperMove( userID, theMovingPieceId, firstAmount, secondAmount):

	let firstDirection = getUserChoiceOfArray( userID, getAllOrthogonalDirections(),createArray(0,1,2,3), "Pick a direction")
	let secondDirection = getUserChoiceOfArray( userID, getDirectionsPerpendicularToDirection( firstDirection),createArray(0,1), "Pick a secondary direction")
	# walk along the path, making sure that each space is either empty, itself (because when it moves in it will also move out), or (on the last space only) a capturable enemy piece

	for i in range(firstAmount):
		let location = getPieceLocation( theMovingPieceId)
		let newLocation = getLocOneSpaceInDirection( location, firstDirection)
		
		# if !isLocationEmpty( newLocation):#TODO what if it is being blocked by itself, or what if this is the last space in the path
		# 	# a piece is there. The only way this can move there is if that piece is itself, or if 
		# 	throwError("err")
		
		
		# TODO do this better
		if i == firstAmount - 1 & secondAmount == 0: #if it is the last square
			captureAllPiecesAtLoc(newLocation)
		
		movePiece( theMovingPieceId, newLocation)
			
	for unused in range(secondAmount):
		let location = getPieceLocation( theMovingPieceId)
		let newLocation = getLocOneSpaceInDirection( location, secondDirection)
# 		
# 		if !isLocationEmpty( newLocation):#TODO what if it is being blocked by itself
# 			# a piece is there. The only way this can move there is if that piece is itself, or if 
# 			throwError()
# 		
		# TODO make sure there is not a friendly piece there that should not be jumped on
		
		
		# TODO do this better
		if unused == secondAmount - 1: #if it is the last square
			captureAllPiecesAtLoc(newLocation)
		
		
		movePiece( theMovingPieceId, newLocation)
					
					
				
				
				




def doRiderMove( userID, theMovingPieceId, firstAmount, secondAmount):

	let firstDirection = getUserChoiceOfArray( userID, getAllOrthogonalDirections(),createArray(0,1,2,3), "Pick a direction")
	let secondDirection = getUserChoiceOfArray( userID, getDirectionsPerpendicularToDirection( firstDirection),createArray(0,1), "Pick a secondary direction")
	# walk along the path, making sure that each space is either empty, itself (because when it moves in it will also move out), or (on the last space only) a capturable enemy piece

	let done = 0 # this gets set to true/1 when a piece has been captured and it cant move any further
	
	for i in range(firstAmount):
		let location = getPieceLocation( theMovingPieceId)
		let newLocation = getLocOneSpaceInDirection( location, firstDirection)
		
		# if !isLocationEmpty( newLocation):#TODO what if it is being blocked by itself, or what if this is the last space in the path
		# 	# a piece is there. The only way this can move there is if that piece is itself, or if 
		# 	throwError("err")
		
		
		# TODO do this better
		if i == firstAmount - 1 & secondAmount == 0: #if it is the last square
			if length(getPiecesAtLoc(newLocation)):
				done = 1
			captureAllPiecesAtLoc(newLocation)
		
		movePiece( theMovingPieceId, newLocation)
			
	for unused in range(secondAmount):
		let location = getPieceLocation( theMovingPieceId)
		let newLocation = getLocOneSpaceInDirection( location, secondDirection)
# 		
# 		if !isLocationEmpty( newLocation):#TODO what if it is being blocked by itself
# 			# a piece is there. The only way this can move there is if that piece is itself, or if 
# 			throwError()
# 		
		# TODO make sure there is not a friendly piece there that should not be jumped on
		
		
		# TODO do this better
		if unused == secondAmount - 1: #if it is the last square
			if length(getPiecesAtLoc(newLocation)):
				done = 1
			captureAllPiecesAtLoc(newLocation)
		
		
		movePiece( theMovingPieceId, newLocation)
					
					
				
	for abc in range(1000):
		
		if getUserChoice( userID, "Continue moving?", createArray("Continue","or not")) == 0 | done:
			return 0
		
		for i in range(firstAmount):
			let location = getPieceLocation( theMovingPieceId)
			let newLocation = getLocOneSpaceInDirection( location, firstDirection)
			
			# if !isLocationEmpty( newLocation):#TODO what if it is being blocked by itself, or what if this is the last space in the path
			# 	# a piece is there. The only way this can move there is if that piece is itself, or if 
			# 	throwError("err")
			
			
			# TODO do this better
			if i == firstAmount - 1 & secondAmount == 0: #if it is the last square
				if length(getPiecesAtLoc(newLocation)):
					done = 1
				captureAllPiecesAtLoc(newLocation)
			
			movePiece( theMovingPieceId, newLocation)
				
		for unused in range(secondAmount):
			let location = getPieceLocation( theMovingPieceId)
			let newLocation = getLocOneSpaceInDirection( location, secondDirection)
	# 		
	# 		if !isLocationEmpty( newLocation):#TODO what if it is being blocked by itself
	# 			# a piece is there. The only way this can move there is if that piece is itself, or if 
	# 			throwError()
	# 		
			# TODO make sure there is not a friendly piece there that should not be jumped on
			
			
			# TODO do this better
			if unused == secondAmount - 1: #if it is the last square
				if length(getPiecesAtLoc(newLocation)):
					done = 1
				captureAllPiecesAtLoc(newLocation)
			
			
			movePiece( theMovingPieceId, newLocation)
						
						
					
					




def jumpForwardOne( piece):
	# this is a very simple piece that just jumps forward one space, capturing if able

	let location = getPieceLocation( piece)
	let newLocation = getLocationInDirectionFromLocation( location, getForwardDirection(piece))
	let canMove = canPieceMoveToLocation(newLocation)
	if canMove:
		movePiece( piece, newLocation)
		
	if !canMove:
		throwError("aaa")




`,ne=`


def canPieceLandOnSpace( piece, loc):
	
	assertLocIsOnBoard(loc)
	
	#By default, it can only land on it if there are no pieces on it that it cannot capture
	let piecesAtLoc = getPiecesAtLoc(loc)
	
	for attackedPiece in piecesAtLoc:
		if !canPieceCapturePiece( piece, attackedPiece):
			return 0
	return 1


def canPieceLandOnSpaceWithoutCapturing( piece, loc):
	
	assertLocIsOnBoard(loc)
	
	#By default, it can only land on it if there are no pieces on it that it cannot capture
	let piecesAtLoc = getPiecesAtLoc(loc)
	
	if length( piecesAtLoc) > 0:
		return 0
	return 1


def canPieceCapturePiece( attackingPiece, defendingPiece):
	
	#friends cannot attack each other
	if attackingPiece["position"]["color"] == defendingPiece["position"]["color"]:
		return 0
	
	return 1



#This ignores capturing etc but does handle staying on the board
def movePieceInDirection( theMovingPieceId, direction):
	
	movePiece( theMovingPieceId, getLocOneSpaceInDirection( getPieceLocation(theMovingPieceId), direction))


def movePiece( theMovingPieceId, newLocation):
	
	#TODO do this better
	
	
	# the old position still has the correct onBoard and color properties, so we need to not overwrite those
	assignArray(state["pieces"][theMovingPieceId]["position"], "x", newLocation["x"])
	assignArray(state["pieces"][theMovingPieceId]["position"], "y", newLocation["y"])
	
	
	


def captureAllPiecesAtLoc( loc):
	
	let piecesIDsToCapture = getPiecesAtLoc( loc)
	
	for pieceID in piecesIDsToCapture:
		capturePiece(pieceID)


def capturePiece( pieceID):
	assignArray(state["pieces"][pieceID]["position"], "onBoard", 0)



def getAllAdjacentPieces( loc):
	let result = createEmptyArray()
	for adjLoc in getAllAdjacentLocs(loc):
		for pieceID in getPiecesAtLoc( adjLoc):
			assignArray( result, length(result), state["pieces"][pieceID])
	return result


def moveWithoutCapturing( piece, direction):
	
	let startingLoc = piece["position"] #this has some other information too, but for now it is good enough
	
	let newLoc = getLocOneSpaceInDirection( startingLoc, direction)
	
	if !canPieceLandOnSpaceWithoutCapturing( piece, newLoc):
		throwError("Tried to move off of the board")
	
	movePiece(piece["id"], newLoc)



def putCardOnTopOfStack( piece):
	let stackLength = length(getStack())
	assignArray( piece["position"], "inMarket", 0)
	assignArray( piece["position"], "onBoard", 0)
	assignArray( piece["position"], "inStack", 1)
	assignArray( piece["position"], "stackPosition", stackLength)



def getAllAdjacentLocs(loc):
	let dirs = getAllDirections()
	let locs = createEmptyArray()
	let i = 0
	for dir in dirs:
		assignArray( locs, i, getLocOneSpaceInDirectionErrorless( loc, dir))
		i = i + 1
	
	locs = filterA( locs, "isLocOnBoard")
	# print(locs)
	return locs






def getLocOneSpaceInDirection( startingLoc, direction):
	let newLoc = "placeholder"
	if direction == 0:
		newLoc = createLoc( startingLoc["x"] + 0, startingLoc["y"] + 1)
	if direction == 1:
		newLoc = createLoc( startingLoc["x"] + 1, startingLoc["y"] + 0)
	if direction == 2:
		newLoc = createLoc( startingLoc["x"] + 0, startingLoc["y"] - 1)
	if direction == 3:
		newLoc = createLoc( startingLoc["x"] - 1, startingLoc["y"] + 0)
	if direction == 4:
		newLoc = createLoc( startingLoc["x"] + 1, startingLoc["y"] + 1)
	if direction == 5:
		newLoc = createLoc( startingLoc["x"] + 1, startingLoc["y"] - 1)
	if direction == 6:
		newLoc = createLoc( startingLoc["x"] - 1, startingLoc["y"] - 1)
	if direction == 7:
		newLoc = createLoc( startingLoc["x"] - 1, startingLoc["y"] + 1)
	
	if !isLocOnBoard( newLoc):
		throwError("Tried to move off of the board")
	return newLoc
	# throwError("not a valid direction")







def getLocOneSpaceInDirectionErrorless( startingLoc, direction):
	let newLoc = "placeholder"
	if direction == 0:
		newLoc = createLoc( startingLoc["x"] + 0, startingLoc["y"] + 1)
	if direction == 1:
		newLoc = createLoc( startingLoc["x"] + 1, startingLoc["y"] + 0)
	if direction == 2:
		newLoc = createLoc( startingLoc["x"] + 0, startingLoc["y"] - 1)
	if direction == 3:
		newLoc = createLoc( startingLoc["x"] - 1, startingLoc["y"] + 0)
	if direction == 4:
		newLoc = createLoc( startingLoc["x"] + 1, startingLoc["y"] + 1)
	if direction == 5:
		newLoc = createLoc( startingLoc["x"] + 1, startingLoc["y"] - 1)
	if direction == 6:
		newLoc = createLoc( startingLoc["x"] - 1, startingLoc["y"] - 1)
	if direction == 7:
		newLoc = createLoc( startingLoc["x"] - 1, startingLoc["y"] + 1)
	
	return newLoc


def getForwardDirection( piece):
	#this returns the direction that is forward for a piece. This varies piece-to-piece because the different colors head in opposite directions




# WARNING for some unknown reason, using the name "filter" insetad of "filterA" makes it fail with an error
#TODO make it be so that it is called like filterA( array, functionName) instead of filterA( array, functionNameString)
def filterA( arrayIn, condition):
	let newArray = createEmptyArray()
	let i = 0
	for item in arrayIn:
		if condition(item):
			assignArray( newArray, i, item)
			i = i + 1
	return newArray




# WARNING for some unknown reason, using the name "filter" insetad of "filterA" makes it fail with an error
def mapA( arrayIn, theFunction):
	let newArray = createEmptyArray()
	let i = 0
	for item in arrayIn:
		assignArray( newArray, i, theFunction(item))
		i = i + 1
	return newArray

def isNotErr(thingToCheck):
	return !(thingToCheck == "err")


def assertLocIsOnBoard(loc):
	if !isLocOnBoard(loc):
		throwError("Tried to move off of the board")


def getAllPiecesOnBoardIDs():
	let result = createEmptyArray()
	let i = 0
	let j = 0
	for piece in state["pieces"]:
		if piece["position"]["onBoard"]:
			assignArray( result, i, j)
			i = i + 1
		j = j + 1
	return result


def getAllPiecesOnBoardOfCertainColorIDs( userID):
	let result = createEmptyArray()
	let i = 0
	let j = 0
	for piece in state["pieces"]:
		if piece["position"]["onBoard"] & piece["position"]["color"] == userID:
			assignArray( result, i, j)
			i = i + 1
		j = j + 1
	return result


def getPieceColor( pieceID):
	return state["pieces"][pieceID]["position"]["color"]


def getAllDirections():
	return range(8)

def getAllOrthogonalDirections():
	return range(4)

def isLocOnBoard( loc):
	
	if loc["x"] < 0:
		return 0
	if loc["x"] > 7:
		return 0
	if loc["y"] < 0:
		return 0
	if loc["y"] > 7:
		return 0
	return 1

def getUserChoiceOfArray( userID, array, explanations, title):
	return array[getUserChoice( userID, title, explanations)]



def getDirectionsPerpendicularToDirection( directionIn):
	if directionIn == 0 | directionIn == 2:
		return createArray( 1, 3)
	if directionIn == 1 | directionIn == 3:
		return createArray( 0, 2)



def getPieceLocation( pieceID):
	return state["pieces"][pieceID]["position"]


#WARNING this returns piece IDs, not pieces
def getPiecesAtLoc( loc):
	let result = createEmptyArray()
	let i = 0
	let j = 0
	for piece in state["pieces"]:
		if piece["position"]["onBoard"]:
			if piece["position"]["x"] == loc["x"] & piece["position"]["y"] == loc["y"]:
				assignArray( result, i, j)
				i = i + 1
		j = j + 1
	return result


`;function re(){let e=``,t=``,n=``,r=g();for(let i=0;i<r.pieces.length;i++){let a=r.pieces[i].actionString.split(`
`);a=a.map(e=>`	`+e);let o=a.join(`
`);e=e+`def doActionOfPieceWithID`+i+`( userID, myPieceID ):
`+o+`
`,a=r.pieces[i].purchaseCostString.split(`
`),a=a.map(e=>`	`+e);let s=a.join(`
`);if(n=n+`def doPurchaseCostOfPieceWithID`+i+`( playerID, myPieceID ):
`+s+`
`,h[i].effectCode){let e=h[i].effectCode.replace(/(?<=[^a-zA-Z_01-9])THIS_PIECE_ID(?=[^a-zA-Z_01-9])/g,` `+i+` `);t=t+`
`+e}}return ee+`
`+e+`
`+n+`
`+te+`
`+ne+`
`+t}$(Q(re()));
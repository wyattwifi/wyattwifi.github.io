(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){e+=`
`;let a=i(e),o=[{indentationType:null,indentationLevel:null,contents:[]}];for(let e=0;e<a.length;e++)a[e].type==`NEWLINE`?o.push({indentationType:null,indentationLevel:null,contents:[]}):o[o.length-1].contents.push(a[e]);o.forEach(e=>{e.contents.length&&e.contents[0].type==`TAB`&&(e.indentationType=`TAB`),e.contents.length&&e.contents[0].type==`SPACE`&&(e.indentationType=`SPACE`)});let s=o.filter(e=>e.indentationType);if(!s.every(e=>e.indentationType==s[0].indentationType))throw Error(`mix of space and tab indentation`);let c=s[0].indentationType;if(o.forEach(e=>{if(e.indentationType){e.indentationLevel=0;for(let t=0;t<e.contents.length&&(e.contents[t].type==`TAB`||e.contents[t].type==`SPACE`);t++)if(e.contents[t].type==c)e.indentationLevel++;else throw Error(`mix of space and tab indentation`)}else e.indentationLevel=0}),o.forEach(e=>{e.contents=e.contents.slice(e.indentationLevel)}),c==`SPACE`){let e=1/0;o.filter(e=>e.indentationLevel>0).forEach(t=>e=Math.min(e,t.indentationLevel)),o.forEach(t=>{if(t.indentationLevel/=e,t.indentationLevel%1!=0)throw Error(`indentation error, please fix it`)})}let l=[],u=0;for(let e=0;e<o.length;e++){let t=o[e];for(;t.indentationLevel>u;)l.push({type:`INCREASE_INDENT`,contents:``}),u++;for(;t.indentationLevel<u;)l.push({type:`DECREASE_INDENT`,contents:``}),u--;for(let e=0;e<t.contents.length;e++)l.push(t.contents[e]);l.push({type:`NEWLINE`})}l=l.filter(e=>e.type!=`SPACE`),l=l.filter(e=>e.type!=`COMMENT`);let d=l.length+1e3;for(;d!=l.length;)d=l.length,l=t(l),l=n(l),l=r(l);for(let e=0;e<l.length;e++)l[e].type==`DECREASE_INDENT`&&l.splice(e+1,0,{type:`NEWLINE`,contents:``});for(let e=0;e<l.length;e++)l[e].type==`DECREASE_INDENT`&&(l.splice(e,0,{type:`NEWLINE`,contents:``}),e++);return l=n(l),l}function t(e){let t=`NOT_APPLICABLE`;for(let n=0;n<e.length;n++){let r=e[n].type;r==`DECREASE_INDENT`&&t==`INCREASE_INDENT`?(e.splice(n,1),n--,e.splice(n,1,{type:`NEWLINE`,contents:``}),t=`NOT_APPLICABLE`):t=r}t=`NOT_APPLICABLE`;for(let n=0;n<e.length;n++){let r=e[n].type;r==`INCREASE_INDENT`&&t==`DECREASE_INDENT`?(e.splice(n,1),n--,e.splice(n,1,{type:`NEWLINE`,contents:``}),t=`NOT_APPLICABLE`):t=r}return e}function n(e){let t=`NEWLINE`;for(let n=0;n<e.length;n++){let r=e[n].type;r==`NEWLINE`&&t==`NEWLINE`&&(e.splice(n,1),n--),t=r}return e}function r(e){return e.filter((t,n)=>{let r=!1;return(e[n-1]?.type==`INCREASE_INDENT`||e[n-1]?.type==`DECREASE_INDENT`||e[n+1]?.type==`INCREASE_INDENT`||e[n+1]?.type==`DECREASE_INDENT`)&&(r=!0),!(t.type==`NEWLINE`&&r)})}function i(e){let t=[{name:`IF`,regex:/^if(?=([^a-z01-9]|$))/},{name:`FOR`,regex:/^for(?=([^a-z01-9]|$))/},{name:`WHILE`,regex:/^while(?=([^a-z01-9]|$))/},{name:`FUNCTIONDEF`,regex:/^def(?=([^a-z01-9]|$))/},{name:`LET`,regex:/^let(?=([^a-z01-9]|$))/},{name:`RETURN`,regex:/^return(?=([^a-z01-9]|$))/},{name:`ELSE`,regex:/^else(?=([^a-z01-9]|$))/},{name:`IN`,regex:/^in(?=([^a-z01-9]|$))/},{name:`BOOLEAN_FALSE`,regex:/^False(?=([^a-z01-9]|$))/},{name:`BOOLEAN_TRUE`,regex:/^True(?=([^a-z01-9]|$))/},{name:`PLUS`,regex:/^\+/},{name:`MINUS`,regex:/^-/},{name:`ASTERISK`,regex:/^\*/},{name:`SLASH`,regex:/^\//},{name:`TESTEQUAL`,regex:/^==/},{name:`TESTGREATERTHAN`,regex:/^>/},{name:`TESTLESSTHAN`,regex:/^</},{name:`TESTGREATERTHANOREQUALTO`,regex:/^>=/},{name:`TESTLESSTHANOREQUALTO`,regex:/^<=/},{name:`EQUALS`,regex:/^=/},{name:`NOT`,regex:/^!/},{name:`AND`,regex:/^&/},{name:`OR`,regex:/^\|/},{name:`COLON`,regex:/^:/},{name:`COMMA`,regex:/^,/},{name:`LPAREN`,regex:/^\(/},{name:`RPAREN`,regex:/^\)/},{name:`LBRACE`,regex:/^{/},{name:`RBRACE`,regex:/^}/},{name:`LBRACKET`,regex:/^\[/},{name:`RBRACKET`,regex:/^\]/},{name:`NEWLINE`,regex:/^\n/},{name:`TAB`,regex:/^\t/},{name:`SPACE`,regex:/^[ ]/},{name:`NUMBER`,regex:/^[0-9]+(?=([^a-z01-9]|$))/},{name:`IDENTIFIER`,regex:/^[a-zA-Z][a-zA-Z_0-9]*(?=([^a-z01-9]|$))/},{name:`STRING`,regex:/^"[^"]*"(?=([^a-z01-9]|$))/},{name:`COMMENT`,regex:/^#[^\n]*(?=\n|$)/}],n=0,r=[];function i(){let i=e.substring(n);if(i.length==0)return!1;for(let e=0;e<t.length;e++){let a=i.match(t[e].regex);if(a)return t[e].name==`STRING`?(r.push({type:t[e].name,contents:a[0].slice(1,a[0].length-1)}),n+=a[0].length,!0):(r.push({type:t[e].name,contents:a[0]}),n+=a[0].length,!0)}throw Error(`lexer error this doesnt match any of the things:`+i.slice(0,20)+`...`)}for(;i(););return r}var a={main:{raw:[{type:`subrule`,subrule:`functiondef`,repeatZeroOrMore:!0}],polish:e=>e[0].map(c)},functiondef:{raw:[{type:`token`,tokenType:`FUNCTIONDEF`},{type:`token`,tokenType:`IDENTIFIER`},{type:`token`,tokenType:`LPAREN`},{type:`group`,subgroup:[{type:`token`,tokenType:`IDENTIFIER`},{type:`group`,subgroup:[{type:`token`,tokenType:`COMMA`},{type:`token`,tokenType:`IDENTIFIER`}],repeatZeroOrMore:!0}],optional:!0},{type:`token`,tokenType:`RPAREN`},{type:`token`,tokenType:`COLON`},{type:`subrule`,subrule:`block`,optional:!0},{type:`token`,tokenType:`NEWLINE`}],polish:e=>{let t=[];e[3]&&(t.push(e[3][0]),t.push(...e[3][1].map(e=>e[1])));let n=[];return e[6]&&(n=c(e[6])),{name:e[1],params:t,statements:n}}},block:{raw:[{type:`token`,tokenType:`INCREASE_INDENT`},{type:`subrule`,subrule:`statementOrSubblock`,repeatZeroOrMore:!0},{type:`token`,tokenType:`DECREASE_INDENT`}],polish:e=>e[1].map(c)},statementOrSubblock:{raw:[{type:`oneOfChoices`,options:[{type:`subrule`,subrule:`assignment`},{type:`subrule`,subrule:`declarationAssignment`},{type:`subrule`,subrule:`ifBlock`},{type:`subrule`,subrule:`forBlock`},{type:`subrule`,subrule:`whileBlock`},{type:`subrule`,subrule:`returnRule`},{type:`group`,subgroup:[{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`NEWLINE`}],name:`standaloneFuncall`}]}],polish:e=>e[0].name==`standaloneFuncall`?{type:`standaloneExpression`,expression:c(e[0].contents[0])}:c(e[0])},assignment:{raw:[{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`EQUALS`},{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`NEWLINE`}],polish:e=>({type:`assignment`,lVal:c(e[0]),rVal:c(e[2])})},declarationAssignment:{raw:[{type:`token`,tokenType:`LET`},{type:`token`,tokenType:`IDENTIFIER`},{type:`token`,tokenType:`EQUALS`},{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`NEWLINE`}],polish:e=>({type:`declarationAssignment`,lVal:e[1],rVal:c(e[3])})},ifBlock:{raw:[{type:`token`,tokenType:`IF`},{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`COLON`},{type:`subrule`,subrule:`block`,optional:!0},{type:`token`,tokenType:`NEWLINE`}],polish:e=>{let t=[];return e[3]&&(t=c(e[3])),{type:`if`,condition:c(e[1]),contents:t}}},forBlock:{raw:[{type:`token`,tokenType:`FOR`},{type:`token`,tokenType:`IDENTIFIER`},{type:`token`,tokenType:`IN`},{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`COLON`},{type:`subrule`,subrule:`block`,optional:!0},{type:`token`,tokenType:`NEWLINE`}],polish:e=>{let t=[];return e[5]&&(t=c(e[5])),{type:`for`,loopVariableName:e[1],iterable:c(e[3]),contents:t}}},whileBlock:{raw:[{type:`token`,tokenType:`WHILE`},{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`COLON`},{type:`subrule`,subrule:`block`,optional:!0},{type:`token`,tokenType:`NEWLINE`}],polish:e=>{let t=[];return e[3]&&(t=c(e[3])),{type:`while`,condition:c(e[1]),contents:t}}},functionCallArgumentsIncludingParens:{raw:[{type:`token`,tokenType:`LPAREN`},{type:`group`,subgroup:[{type:`subrule`,subrule:`expression`},{type:`group`,subgroup:[{type:`token`,tokenType:`COMMA`},{type:`subrule`,subrule:`expression`}],repeatZeroOrMore:!0}],optional:!0},{type:`token`,tokenType:`RPAREN`}],polish:e=>{let t=[];if(e[1]){t=[e[1][0]];for(let n=0;n<e[1][1].length;n++)t.push(e[1][1][n][1])}return t}},returnRule:{raw:[{type:`token`,tokenType:`RETURN`},{type:`subrule`,subrule:`expression`},{type:`token`,tokenType:`NEWLINE`}],polish:e=>({type:`returnStatement`,value:c(e[1])})},arrayDeclarationBesidesFirstBracket:{raw:[{type:`group`,subgroup:[{type:`subrule`,subrule:`expression`},{type:`group`,subgroup:[{type:`token`,tokenType:`COMMA`},{type:`subrule`,subrule:`expression`}],repeatZeroOrMore:!0}],optional:!0},{type:`token`,tokenType:`RBRACKET`}],polish:e=>{let t=[];if(e[0]){t=[e[0][0].contents];for(let n=0;n<e[0][1].length;n++)t.push(e[0][1][n][1].contents)}return t}}},o=class extends Error{constructor(e){super(`Internal Compiler Error. User, this isn't your fault. Apparently the compiler is coded wrong. If you want it, here's the error message:`+e)}};function s(e){function t(e){if(e.repeatZeroOrMore){let t=[],r;for(;;){r=u;let i=n(e);if(i.success)t.push(i.contents);else{u=r;break}}return{success:!0,contents:t}}if(e.optional){let t=u,r=n(e);return r.success?r:(u=t,{success:!0,contents:null})}return n(e)}function n(e){switch(e.type){case`token`:return d(e.tokenType);case`subrule`:{if(e.subrule==`expression`){let e=p(0);return e.success?{success:!0,contents:{name:`expression`,contents:e.contents}}:{success:!1}}if(!a[e.subrule])throw console.trace(),console.log(e),new o(`The grammar calls for a subrule that is not defined in the grammar`);let t=r(a[e.subrule].raw);return t.success?{success:!0,contents:{name:e.subrule,contents:t.contents}}:t}case`oneOfChoices`:for(let n=0;n<e.options.length;n++){let r=u,i=t(e.options[n]);if(i.success){let t,r=e.options[n];if(r.type==`subrule`)t=r.subrule,i.contents=i.contents.contents;else{if(!r.name)throw new o(`a8963249`);t=r.name}return{success:!0,contents:{name:t,contents:i.contents}}}u=r}return{success:!1};case`group`:return r(e.subgroup);default:throw new o(`parse symbol ignore modifiers failed for `+JSON.stringify(e))}}function r(e){let n=[];for(let r=0;r<e.length;r++){let i=t(e[r]);if(i.success)n.push(i.contents);else return{success:!1}}return{success:!0,contents:n}}let i=[],s=-1;function l(e,t){u>s?(i=[`Parse Error: expected `+e+` but got `+t+` at position `+u],s=u):u==s&&i.push(`Parse Error: expected `+e+` but got `+t+` at position `+u)}let u=0;function d(t){if(!e[u])return l(t,`nothing`),{success:!1,err:`TODO`};if(e[u].type!=t)return l(t,e[u].type),{success:!1,err:`TODO`};let n=e[u].contents;return u++,{success:!0,contents:n}}function f(){return e[u]?e[u]:{type:`None`,contents:``}}function p(e){let t=f();d(t.type);let n;switch(t.type){case`IDENTIFIER`:n={op:`variable`,contents:t.contents};break;case`BOOLEAN_FALSE`:n={op:`number`,contents:0};break;case`BOOLEAN_TRUE`:n={op:`number`,contents:1};break;case`NUMBER`:n={op:`number`,contents:Number(t.contents)};break;case`MINUS`:{let e=p(100);if(!e.success)return{success:!1};n={op:`UNARYMINUS`,operand:e.contents};break}case`NOT`:{let e=p(30);if(!e.success)return{success:!1};n={op:`NOT`,operand:e.contents};break}case`STRING`:n={op:`stringLiteral`,contents:t.contents};break;case`LPAREN`:{let e=p(0);if(!e.success||(n={op:`parengroup`,contents:e.contents},!d(`RPAREN`).success))return{success:!1};break}case`LBRACKET`:{let e=r(a.arrayDeclarationBesidesFirstBracket.raw);if(!e.success)return{success:!1};n={op:`arrayDeclaration`,elements:c({name:`arrayDeclarationBesidesFirstBracket`,contents:e.contents}),bytesPerElement:1};break}default:return l(`identifier, number, minus, string or lparen`,f()),{success:!1}}for(;;){if(t=f(),t.type===`LBRACKET`){d(`LBRACKET`);let e=p(0);if(!e.success||!d(`RBRACKET`).success)return{success:!1};n={op:`arrayAccess`,array:n,index:e.contents};continue}if(t.type===`LPAREN`){let e=r(a.functionCallArgumentsIncludingParens.raw);if(!e.success)return{success:!1};let t=c({name:`functionCallArgumentsIncludingParens`,contents:e.contents}).map(e=>e.contents);n={op:`functionCall`,theFunction:n,args:t};continue}let i={OR:{left:10,right:11},AND:{left:20,right:21},TESTEQUAL:{left:40,right:41},TESTGREATERTHAN:{left:40,right:41},TESTLESSTHAN:{left:40,right:41},TESTGREATERTHANOREQUALTO:{left:40,right:41},TESTLESSTHANOREQUALTO:{left:40,right:41},PLUS:{left:50,right:51},MINUS:{left:50,right:51},ASTERISK:{left:60,right:61},SLASH:{left:60,right:61}};if(!i[t.type])break;let o=i[t.type];if(o.left<e)break;d(t.type);let s=p(o.right);if(!s.success)return{success:!1};n={op:t.type,left:n,right:s.contents}}return{success:!0,contents:n}}let m=r(a.main.raw),h={name:`main`,contents:m.contents};if(u!=e.length||!m.success)throw console.log(e),console.log(i),`Parse Error`;return c(h)}function c(e){return e.name==`expression`?e.contents:((!e||!a[e.name])&&(console.log(e),console.trace()),a[e.name].polish(e.contents))}function l(e){return e.map(d)}function u(e){let t=[];for(let n=0;n<e.length;n++){let r=e[n];switch(r.type){case`declaration`:break;case`declarationAssignment`:throw new o(`This statement should have been desugared away by now`);case`assignment`:{let e=f(r.rVal);if(t.push(...e.bytecodeInstructions),r.lVal.op!=`variable`)throw`TODO not yet support assigning to things other than variables`;t.push({type:`assignFromVariable`,lval:r.lVal.contents,rval:e.resultVariableName});break}case`if`:{let e=f(r.condition);t.push(...e.bytecodeInstructions);let n=m();t.push({type:`jumpIfZero`,condition:e.resultVariableName,destination:n}),t.push(...u(r.contents)),t.push({type:`label`,name:n});break}case`while`:{let e=m(),n=m();t.push({type:`label`,name:e});let i=f(r.condition);t.push(...i.bytecodeInstructions),t.push({type:`jumpIfZero`,condition:i.resultVariableName,destination:n}),t.push(...u(r.contents)),t.push({type:`unconditionalJump`,destination:e}),t.push({type:`label`,name:n});break}case`returnStatement`:{let e=f(r.value);t.push(...e.bytecodeInstructions),t.push({type:`return`,value:e.resultVariableName});break}case`standaloneExpression`:{let e=f(r.expression);t.push(...e.bytecodeInstructions);break}default:throw new o(`An unknown statement type was given to the astToBytecode stuff. The type is: `+r.type+`The whole statement was `+JSON.stringify(r))}}return t}function d(e){let t=u(e.statements),n=[];for(let e=0;e<t.length;e++)t[e].type==`label`&&(n[t[e].name]=e,t[e]={type:`nop`});for(let e=0;e<t.length;e++)t[e].type==`jumpIfZero`&&(t[e].destination=n[t[e].destination]),t[e].type==`jumpIfNotZero`&&(t[e].destination=n[t[e].destination]),t[e].type==`unconditionalJump`&&(t[e].destination=n[t[e].destination]);return{name:e.name,paramNames:e.params,statements:t}}function f(e){switch(e.op){case`variable`:return{bytecodeInstructions:[],resultVariableName:e.contents};case`functionCall`:{let t=m(),n=[],r=e.args.map(f);for(let e=0;e<r.length;e++)n.push(...r[e].bytecodeInstructions);let i=f(e.theFunction),a=i.resultVariableName,o=i.bytecodeInstructions;return n.push(...o),n.push({type:`assignFromFunctionCall`,lval:t,varHoldingFunctionName:a,parameters:r.map(e=>e.resultVariableName)}),{bytecodeInstructions:n,resultVariableName:t}}case`arrayAccess`:{let t=m(),n=[],r=f(e.index);n.push(...r.bytecodeInstructions);let i=f(e.array),a=i.resultVariableName,o=i.bytecodeInstructions;return n.push(...o),n.push({type:`assignFromArrayAcces`,lval:t,nameOfVarHoldingArray:a,index:r.resultVariableName}),{bytecodeInstructions:n,resultVariableName:t}}case`arrayDeclaration`:{let t=m(),n=[],r=[];for(let t of e.elements){let e=f(t);n.push(...e.bytecodeInstructions),r.push(e.resultVariableName)}return n.push({type:`assignFromArrayDeclaration`,lval:t,elementVariableNames:r}),{bytecodeInstructions:n,resultVariableName:t}}case`number`:{let t=m();return{bytecodeInstructions:[{type:`assignFromLiteral`,lval:t,rval:e.contents}],resultVariableName:t}}case`UNARYMINUS`:{let t=m(),n=f(e.operand),r=[];r.push(...n.bytecodeInstructions);let i=m();return r.push({type:`assignFromLiteral`,lval:i,rval:0}),r.push({type:`assignMath`,lval:t,lOperand:i,operation:`-`,rOperand:n.resultVariableName}),{bytecodeInstructions:r,resultVariableName:t}}case`NOT`:{let t=m(),n=f(e.operand),r=[];r.push(...n.bytecodeInstructions);let i=m();return r.push({type:`assignFromLiteral`,lval:i,rval:0}),r.push({type:`assignMath`,lval:t,lOperand:i,operation:`TESTEQUAL`,rOperand:n.resultVariableName}),{bytecodeInstructions:r,resultVariableName:t}}case`stringLiteral`:{let t=m();return{bytecodeInstructions:[{type:`assignFromLiteralString`,lval:t,rval:e.contents}],resultVariableName:t}}case`parengroup`:return f(e.contents);case`PLUS`:case`MINUS`:case`ASTERISK`:case`SLASH`:case`TESTEQUAL`:case`TESTGREATERTHAN`:case`TESTLESSTHAN`:case`TESTGREATERTHANOREQUALTO`:case`TESTLESSTHANOREQUALTO`:case`OR`:case`AND`:return t(e);default:throw new o(`An unknown expression operation was given to the astToBytecode stuff. The expression is: `+JSON.stringify(e))}function t(e){let t={OR:`OR`,AND:`AND`,TESTEQUAL:`TESTEQUAL`,TESTGREATERTHAN:`TESTGREATERTHAN`,TESTLESSTHAN:`TESTLESSTHAN`,TESTGREATERTHANOREQUALTO:`TESTGREATERTHANOREQUALTO`,TESTLESSTHANOREQUALTO:`TESTLESSTHANOREQUALTO`,PLUS:`+`,MINUS:`-`,ASTERISK:`ASTERISK`,SLASH:`SLASH`}[e.op],n=m(),r=f(e.left),i=f(e.right),a=[];return a.push(...r.bytecodeInstructions),a.push(...i.bytecodeInstructions),a.push({type:`assignMath`,lval:n,lOperand:r.resultVariableName,operation:t,rOperand:i.resultVariableName}),{bytecodeInstructions:a,resultVariableName:n}}}var p=0;function m(){return`__abc`+p++}var h=[{name:`White King`,purchaseCostFunction:`have_player_pay( player_id, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 1 space vertically, horizontally, or diagonally. EFFECT: You have not lost. (By implication, your default state is having lost, this says otherwise. If this piece is no longer on the board, you don't have its effect.)`,action:`
let choice = get_user_choice( player_id, "Pick a move type",["Move orthogonally","Move diagonally"])
if choice:
	do_leaper_move( player_id, this_piece, 1, 0)
if !choice:
	do_leaper_move( player_id, this_piece, 1, 1)
	`,effects:[]},{name:`Black King`,purchaseCostFunction:`have_player_pay( player_id, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 1 space vertically, horizontally, or diagonally. EFFECT: You have not lost.`,action:`
let choice = get_user_choice( player_id, "Pick a move type", ["Move orthogonally","Move diagonally"])
if choice:
	do_leaper_move( player_id, this_piece, 1, 0)
if !choice:
	do_leaper_move( player_id, this_piece, 1, 1)
`,effects:[]},{name:`Wazir`,purchaseCostFunction:`have_player_pay( player_id, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 1 space vertically or horizontally.`,action:`do_leaper_move( player_id, this_piece, 1, 0)`,effects:[]},{name:`Dababa`,purchaseCostFunction:`have_player_pay( player_id, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 2 spaces vertically or horizontally, jumping over pieces.`,action:`do_leaper_move( player_id, this_piece, 2, 0)`,effects:[]},{name:`03`,purchaseCostFunction:`have_player_pay( player_id, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 3 spaces vertically or horizontally, jumping over pieces.`,action:`do_leaper_move( player_id, this_piece, 3, 0)`,effects:[]},{name:`Dusk`,purchaseCostFunction:`have_player_pay( player_id, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 4 spaces vertically or horizontally, jumping over pieces.`,action:`do_leaper_move( player_id, this_piece, 4, 0)`,effects:[]},{name:`7`,purchaseCostFunction:`have_player_pay( player_id, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 5 spaces vertically or horizontally, jumping over pieces.`,action:`do_leaper_move( player_id, this_piece, 5, 0)`,effects:[]},{name:`Wheel`,purchaseCostFunction:`have_player_pay( player_id, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 6 spaces vertically or horizontally, jumping over pieces.`,action:`do_leaper_move( player_id, this_piece, 6, 0)`,effects:[]},{name:`Sliced Bread`,purchaseCostFunction:`have_player_pay( player_id, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 7 spaces vertically or horizontally, jumping over pieces.`,action:`do_leaper_move( player_id, this_piece, 7, 0)`,effects:[]},{name:`Knight`,purchaseCostFunction:`have_player_pay( player_id, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 2 spaces vertically or horizontally and then 1 space in a direction perpendicular to that.`,action:`do_leaper_move( player_id, this_piece, 2, 1)`,effects:[]},{name:`Flamingo`,purchaseCostFunction:`have_player_pay( player_id, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move 6 spaces vertically or horizontally and then 1 space in a direction perpendicular to that.`,action:`do_leaper_move( player_id, this_piece, 6, 1)`,effects:[]},{name:`Queen`,purchaseCostFunction:`have_player_pay( player_id, 7)`,costUIString:`$7`,simpleRule:`ACTION: Move any number of spaces vertically, horizontally, or diagonally.`,action:`
let choice = get_user_choice( player_id, "Pick a move type", ["Move orthogonally","Move diagonally"])
if choice:
	do_rider_move( player_id, this_piece, 1, 0)
if !choice:
	do_rider_move( player_id, this_piece, 1, 1)
`,effects:[]},{name:`Rook`,purchaseCostFunction:`have_player_pay( player_id, 5)`,costUIString:`$5`,simpleRule:`ACTION: Move any number of spaces vertically or horizontally.`,action:`do_rider_move( player_id, this_piece, 1, 0)`,effects:[]},{name:`Bishop`,purchaseCostFunction:`have_player_pay( player_id, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move any number of spaces diagonally.`,action:`do_rider_move( player_id, this_piece, 1, 1)`,effects:[]},{name:`Disney Shadow`,purchaseCostFunction:`have_player_pay( player_id, 17)`,costUIString:`$17`,simpleRule:`ACTION: Move like a Queen or Knight, then capture all oponent pieces adjacent to this.`,action:`
let choice = get_user_choice( player_id, "Pick a move type", ["Move Knightly","Move Queenly"])
if choice:
	do_leaper_move( player_id, this_piece, 2, 1)
if !choice:
	let choice2 = get_user_choice( player_id, "Pick a move type", ["Move orthogonally","Move diagonally"])
	if choice2:
		do_rider_move( player_id, this_piece, 1, 0)
	if !choice2:
		do_rider_move( player_id, this_piece, 1, 1)
for loc in get_all_adjacent_locs(get_piece_location(this_piece)):
	capture_all_Pieces_at_loc( loc)
`,effects:[]},{name:`Barbarian`,purchaseCostFunction:`have_player_pay( player_id, 3)`,costUIString:`$3`,simpleRule:`ACTION: Move any odd number of squares vertically and then one horizontally.`,action:`

#First, move any even number of spaces vertically

let choice = get_user_choice( player_id, "Pick move up or down", ["Up","Down"])
let vertical_direction = "placeholder"
if choice:
	vertical_direction = 0 #North
if !choice:
	vertical_direction = 2 #south

let done = 0
let i = 0
for unused in range(100):
	if !done:
		done = get_user_choice( player_id, "Continue moving?", ["Continue","or not"]) == 1
	if !done: # We need to have a 2nd condition here (even though it is exacly the same as the last condition) because the player could stop moving without moving at all yet, and done would have just been set. We need to do this because 0 is an even number
		move_piece_in_direction( this_piece, vertical_direction)
		i = i + 1


if mod( i, 2):
	throw_error("Tried to move off of the board") # I know thats not really what happened but for now the branching sim stuff only responds well to that string being thrown

#Now, move 1 space horizontally


let horizontal_direction = get_user_choiceOfArray( player_id, [ 1, 3], ["East","West"], "Pick move left or right")
move_piece_in_direction( this_piece, horizontal_direction)


`,effects:[]},{name:`Brick`,purchaseCostFunction:`have_player_pay( player_id, 2)`,costUIString:`$2`,simpleRule:`ACTION: Move (without capturing) one space in any direction. EFFECT: When this pieces is captured, gain $2.`,action:`
move_without_capturing( this_piece, get_user_choiceOfArray( player_id, get_all_directions(), get_all_directions(), "Pick a move direction"))
`,effects:[{replacedFunction:`capture_piece`,newFunction:`capture_piece_brick_variant`}],effectCode:`

def capture_piece_brick_variant( piece_iD):
	if piece_iD == THIS_PIECE_ID:
		give_player_money( state["pieces"][THIS_PIECE_ID]["position"]["color"], 2)
	assign_array(state["pieces"][piece_iD]["position"], "onBoard", 0)
`},{name:`Hypotenuse`,purchaseCostFunction:`have_player_pay( player_id, 6)`,costUIString:`$6`,simpleRule:`ACTION: Gain $3.`,action:`give_player_money( player_id, 3)`,effects:[]},{name:`Jabisky`,purchaseCostFunction:`have_player_pay( player_id, 5)`,costUIString:`$5`,simpleRule:`ACTION: Jump over two spaces and then move one diagonally in the direction its heading. Gain $1.`,action:`
#TODO for now I am simplifying it to just have it move as a leaper. The real version should end up in the same spot, but the last move should be along the diagonal and not visit the space in between
do_leaper_move( player_id, this_piece, 3, 1)
give_player_money( player_id, 1)`,effects:[]},{name:`Not Destiny`,purchaseCostFunction:`have_player_pay( player_id, 1)`,costUIString:`$1`,simpleRule:`ACTION: Move up to two spaces perpendicularly.`,action:`
let choice = get_user_choice( player_id, "Pick a move type", ["Move 1","Move 2"])
if choice:
	do_leaper_move( player_id, this_piece, 1, 0)
if !choice:
	do_leaper_move( player_id, this_piece, 2, 0)
`,effects:[]},{name:`Phone`,purchaseCostFunction:`have_player_pay( player_id, 4)`,costUIString:`$4`,simpleRule:`ACTION: Repeat 2 times: Move and capture like a piece next to this.`,action:`
for i in range(2):
	let this_piece_loc = this_piece["position"]
	
	#first, we need to make sure that there is a piece to copy. If not, Phone cannot move
	if get_length(get_all_adjacent_pieces(this_piece_loc)) == 0:
		throw_error("Tried to move off of the board")
	
	let piece_to_copy = get_user_choice_of_array( player_id, get_all_adjacent_pieces(this_piece_loc), get_all_adjacent_pieces(this_piece_loc), "Pick a piece to copy")
	
	piece_to_copy["actionFunction"]( player_id, this_piece)
`,effects:[]},{name:`Aardvark`,purchaseCostFunction:`have_player_pay( player_id, 2 + get_num_of_pieces_player_has(player_id))`,costUIString:`$2 + $1 for each piece you have`,simpleRule:`ACTION: Move any number of spaces vertically, horizontally, or diagonally.`,action:`
let choice = get_user_choice( player_id, "Pick a move type", ["Move orthogonally","Move diagonally"])
if choice:
	do_rider_move( player_id, this_piece, 1, 0)
if !choice:
	do_rider_move( player_id, this_piece, 1, 1)
`,effects:[]},{name:`Catachresis`,purchaseCostFunction:`have_player_pay( player_id, 1)`,costUIString:`$1`,simpleRule:`ACTION: Move 2 spaces perpendicularly or diagonally.`,action:`
let choice = get_user_choice( player_id, "Pick a move type", ["Move orthogonally","Move diagonally"])
if choice:
	do_leaper_move( player_id, this_piece, 2, 0)
if !choice:
	do_leaper_move( player_id, this_piece, 2, 2)
`,effects:[]},{name:`Really Stinky Socks`,purchaseCostFunction:`have_player_pay( player_id, 4)`,costUIString:`$4`,simpleRule:`ACTION: Capture all aopponent pieces 2 or less squares away.`,action:`
let adjacent_locations = get_all_adjacent_locs( this_piece["position"])
let attacked_locations = [ this_piece["position"] ]
for firsthand_loc in adjacent_locations:
	assign_array( attacked_locations, get_length(attacked_locations), firsthand_loc)
	for secondhand_loc in get_all_adjacent_locs( firsthand_loc):
		assign_array( attacked_locations, get_length(attacked_locations), secondhand_loc)

for loc in attacked_locations:
	for piece in get_pieces_at_loc(loc):
		if are_pieces_opposing( piece, this_piece):
			capture_piece( piece)
`,effects:[]},{name:`Pawn`,purchaseCostFunction:`have_player_pay( player_id, 1)`,costUIString:`$1`,simpleRule:`ACTION: .`,action:`

#The player chooses wether to go straight or to attack

let choice = get_user_choice( player_id, "Pick a move type", ["Go straight","Veer east", "Veer west"])
if choice == 0:
	#First, make sure that we actually can move straight
	let forward_location = get_loc_one_space_in_direction( this_piece["position"], get_forward_direction(this_piece))
	if !can_piece_land_on_space_without_capturing( this_piece, forward_location):
		throw_error("This cannot move forward; it is blocked or something")
	teleport_piece( this_piece, forward_location)

if choice == 1:
	
	let forward_location = get_loc_one_space_in_direction( this_piece["position"], get_forward_direction(this_piece))
	
	#Find the location on the east
	let actuall_location = get_loc_one_space_in_direction( forward_location, 1) #1 is the direction for east
	
	if !can_piece_land_on_space( this_piece, actuall_location):
		throw_error("This cannot move forward; it is blocked or something")
	
	let will_capture = False
	
	if get_length( get_pieces_at_loc(actuall_location)) > 0:
		capture_all_Pieces_at_loc(actuall_location)
		will_capture = True
	
	let en_passant_location = get_loc_one_space_in_direction( this_piece["position"], 1) #1 is the direction for east
	#Check for en-passant: Note, this is more flexible than the normal en-passant, it will capture any piece next to it on the right rank
	for piece in get_pieces_at_loc( en_passant_location):
		#actually, lets go ahead and capture them now!
		if are_pieces_opposing( piece, this_piece):
			capture_piece( piece)
			will_capture = True
	
	if !will_capture:
		throw_error("Sorry, I can't move diagonally unless I think I am capturing (disregarding if I actually capture or not)")
	
	teleport_piece( this_piece, actuall_location)
		

if choice == 2: # veer west
	
	let forward_location = get_loc_one_space_in_direction( this_piece["position"], get_forward_direction(this_piece))
	
	#Find the location on the east
	let actuall_location = get_loc_one_space_in_direction( forward_location, 3) #3 is the direction for west
	
	if !can_piece_land_on_space( this_piece, actuall_location):
		throw_error("This cannot move forward; it is blocked or something")
	
	let will_capture = False
	
	if get_length( get_pieces_at_loc(actuall_location)) > 0:
		capture_all_Pieces_at_loc(actuall_location)
		will_capture = True
	
	let en_passant_location = get_loc_one_space_in_direction( this_piece["position"], 3) #3 is the direction for west
	#Check for en-passant: Note, this is more flexible than the normal en-passant, it will capture any piece next to it on the right rank
	for piece in get_pieces_at_loc( en_passant_location):
		#actually, lets go ahead and capture them now!
		if are_pieces_opposing( piece, this_piece):
			capture_piece( piece)
			will_capture = True
	
	if !will_capture:
		throw_error("Sorry, I can't move diagonally unless I think I am capturing (disregarding if I actually capture or not)")
	
	teleport_piece( this_piece, actuall_location)

#TODO account for promotion and make en passant only work on the correct rank
`,effects:[]}];function g(){function e(e){let t=e.length;for(;t!=0;){let n=Math.floor(Math.random()*t);t--,[e[t],e[n]]=[e[n],e[t]]}}let t=h.length-2,n=[];for(let e=0;e<t;e++)n[e]=e;e(n);let r=[];for(let e=0;e<t;e++){let i=n[e];i>=t-8?r[e+2]={inMarket:1,marketPosition:i-(t-8)}:r[e+2]={inStack:1,stackPosition:i}}r[0]={onBoard:1,x:4,y:0,color:0},r[1]={onBoard:1,x:4,y:7,color:1};let i=[];for(let e=0;e<h.length;e++){let t=h[e];i.push({name:t.name,position:r[e],actionString:t.action,purchaseCostString:t.purchaseCostFunction,effects:t.effects,costUIString:t.costUIString})}let a={pieces:i,isItWhitesTurn:!0,coinLocations:[]};for(let e=0;e<a.pieces.length;e++)a.pieces[e].actionFunction=`do_action_of_piece_with_id`+e;for(let e=0;e<a.pieces.length;e++)a.pieces[e].doPurchaseCost=`do_purchase_cost_of_piece_with_id`+e;for(let e=0;e<a.pieces.length;e++)a.pieces[e].id=e;return a}var _=document.createElement(`canvas`),v={left:0,right:0,top:0,bottom:0},y=8,b=80,x={x:640,y:0,width:200,height:800};_.width=640+v.left+v.right+x.width,_.height=640+v.top+v.bottom;function S(){window.innerHeight>window.innerWidth?(x={x:0,y:640,width:800,height:800},_.width=640+v.left+v.right,_.height=640+v.top+v.bottom+x.height):(x={x:640,y:0,width:200,height:800},_.width=640+v.left+v.right+x.width,_.height=640+v.top+v.bottom),P()}window.addEventListener(`resize`,S);var C=_.getContext(`2d`);window.addEventListener(`load`,()=>{document.body.appendChild(_);let e=`<h2>Chess Game Rules</h2>
	<p>This game is a variant of chess. Unless specified otherwise, the rules are the same as normal chess, but there are some big differences. On his/her turn, each player gets $1. After moving a piece, each player can buy as many pieces as they want from the market (if they have enough money). They place these new pieces where they want in the 2 rows closest to your side of the chess board. When you are done buying pieces, click "Done". This game has many different types of chess pieces that you can buy in the market; their descriptions are given below. An ACTION is what happens when you move a piece; an EFFECT is what happens the entire time that that piece is on the board. As of now, there are no check/checkmate rules. Instead, the game ends when a piece is captured. Have fun!</p>
	`;for(let t of h)e+=`
		<h3>${t.name}</h3>
		<p>Cost: ${t.costUIString}</p>
		<p>Description: ${t.simpleRule}</p>
		
		`;let t=document.createElement(`div`);t.innerHTML=e,document.body.appendChild(t)});var w;function T(e){console.warn(`depricated`),w=e}function E(){let e=[];for(let t=0;t<w.length;t++)e.push({startLocX:w[t].startLoc.x,startLocY:w[t].startLoc.y,endLocX:w[t].endLoc.x,endLocY:w[t].endLoc.y});return e}function D(){let e=[];for(let t=0;t<2;t++){e[t]=0;for(let n=0;n<M.coinLocations.length;n++)t==M.coinLocations[n]&&e[t]++}return e}async function O(e,t,n){if(w=n,t==`Pick an action`)return k=`action`,H(`Make a move --- Wallet Sizes White: `+D()[0]+` Black: `+D()[1]),await j();if(t==`Market`)return k=`market`,H(`Pick something to buy --- Wallet Sizes White: `+D()[0]+` Black: `+D()[1]),await j();if(t==`Where to put the new piece?`)return k=`placePurchace`,H(`Pick a place to put your new hireling`),await j();throw`error UI does not support this yet`}var k=null,A=null;function j(){return new Promise(e=>{A=e})}var M;function N(e){M=e,P()}S();function P(){if(!M)return;let e=M,t=[];for(let e=0;e<8;e++){t[e]=[];for(let n=0;n<8;n++)t[e][n]=``}let n=[];for(let e=0;e<8;e++){n[e]=[];for(let t=0;t<8;t++)n[e][t]=``}for(let r=0;r<e.pieces.length;r++){let i=e.pieces[r];i.position.onBoard&&(t[i.position.x][i.position.y]=i.name,n[i.position.x][i.position.y]=i.position.color)}for(let e=0;e<8;e++)for(let t=0;t<8;t++)C.fillStyle=(e+t)%2==0?`tan`:`brown`,C.fillRect(e*b+v.left,t*b+v.top,b,b);if(F){C.fillStyle=`blue`,C.fillRect(F.x*b+v.left,560-F.y*b+v.top,b,b),C.fillStyle=`grey`,I=E();for(let e=0;e<I.length;e++){let t=I[e];t.startLocX==F.x&&t.startLocY==F.y&&C.fillRect(t.endLocX*b+v.left+5,560-t.endLocY*b+v.top+5,70,70)}}for(let e=0;e<8;e++)for(let r=0;r<8;r++)C.fillStyle=n[e][r]?`black`:`white`,C.fillText(t[e][r],e*b+v.left,560-r*b+15+v.top);V(e)}var F=void 0,I=void 0;function L(e,t){if(A!=null)switch(k){case`action`:{let n=Math.floor(e/b),r=Math.floor(t/b);if(r=7-r,n<0||n>=y||r<0||r>=y)return;if(F){let e=!1;I=E();for(let t=0;t<I.length;t++){let i=I[t];if(i.startLocX==F.x&&i.startLocY==F.y&&i.endLocX==n&&i.endLocY==r){e=!0;break}}if(e){let e;for(let t=0;t<w.length;t++)if(F.x==w[t].startLoc.x&&F.y==w[t].startLoc.y&&n==w[t].endLoc.x&&r==w[t].endLoc.y){e=t;break}A(e),A=null,k=null,F=void 0}else console.log(`not allowed`)}else{let e=!1;I=E();for(let t=0;t<I.length;t++){let i=I[t];if(i.startLocX==n&&i.startLocY==r){e=!0;break}}e?(F={x:n,y:r},N(M)):console.log(`not allowed`)}return}case`placePurchace`:{let n=Math.floor(e/b),r=Math.floor(t/b);if(r=7-r,n<0||n>=y||r<0||r>=y)return;let i=null;for(let e=0;e<w.length;e++)if(n==w[e].x&&r==w[e].y){i=e;break}if(i===null)return;A(i),A=null,k=null,N(M);return}case`market`:{if(e-=x.x,t-=x.y,e<0||e>x.width||t<0||t>x.height)return;let n=Math.floor(t/z),r=B();if(n<0||n>=r.length)return;A(n),A=null,k=null;return}default:throw`err0249`}}function R(e){e.preventDefault();let t=_.getBoundingClientRect(),n=(e.clientX-t.left)*(_.width/t.width),r=(e.clientY-t.top)*(_.height/t.height);n-=v.left,r-=v.top,L(n,r)}_.style.touchAction=`none`,_.addEventListener(`pointerdown`,R);var z=50;function B(){let e=M,t=[];for(let n=0;n<e.pieces.length;n++){let r=e.pieces[n].position;r.inMarket&&(t[r.marketPosition]=e.pieces[n].name+`, cost `+e.pieces[n].costUIString)}return t.push(`Done`),t}function V(e){let t=B();C.fillStyle=`black`,C.fillRect(x.x,x.y,x.width,x.height);for(let e=0;e<t.length;e++)C.fillStyle=`orange`,C.fillRect(x.x+3,x.y+z*e+3,x.width-6,44),C.fillStyle=`black`,C.fillText(t[e],x.x+3+10,x.y+z*e+z/2)}function H(e){document.getElementById(`messageDisplayer`).innerHTML=e}var U=class extends Error{constructor(e){super(`ChessLangStandardLibraryError:`+e)}},W=class extends Error{constructor(e){super(`This is not a valid move.`+e)}},G=[{name:`print`,effect:async function(e){console.warn(`Print function used for debugging: `+e),console.warn(`Or, if this is more helpful,: `+JSON.stringify(e))}},{name:`get_length`,effect:async function(e){return e.length}},{name:`mod`,effect:async function(e,t){return e%t}},{name:`range`,effect:async function(e){let t=[];for(let n=0;n<e;n++)t.push(n);return t}},{name:`create_loc`,effect:async function(e,t){return{x:e,y:t}}},{name:`throw_error`,effect:async function(e){throw new W(e)}},{name:`end_game`,effect:async function(e){console.log(e);let t=document.createElement(`p`);t.innerHTML=e,document.body.appendChild(t)}},{name:`assign_array`,effect:async function(e,t,n){e[t]=n}},{name:`ui_update_state`,effect:async function(){q.amIASim||N(q.state)}},{name:`ui_hint`,effect:async function(e){if(q.amIASim){if(e.startLoc)q.state.startLoc=e.startLoc;else if(e.endLoc)q.state.endLoc=e.endLoc;else throw`err1213243`;return}T(e)}},{name:`simulate_all_choices_in_function`,effect:async function(e,...t){let n=[],r=new J(q.bytecode,structuredClone(q.state));for(K=[r],r.idNum=Math.random(),r.jumpToFunction(e,t);K.length>0;){let e=K[0];try{await e.runCourse(),n.push(e.state)}catch(e){if(e instanceof W)n.push(`err`);else throw e}K.shift()}return n}},{name:`get_user_choice`,effect:async function(e,t,n){let r=n.length;if(q.amIASim){for(let e=0;e<r-1;e++){let t=structuredClone({state:q.state,stack:q.stack}),n=new J(q.bytecode,t.state);n.stack=t.stack,K.push(n);let r=n;r.idNum=Math.random();let i=r.stack[r.stack.length-1],a=r.getBytecodeWrapperOfFunction(i.functionName).statements[i.instructionPointer],o=i.localVariables;if(o[a.lval]=e+1,i.instructionPointer++,r.returnIfReachedEnd()==`finished running program`)throw`Ran into erro the program finished with getUserChoice. Internal error`}return 0}if(r<=0)throw new U(`That isn't much of a choice, is it?`);return await O(e,t,n)}}],K=[],q=null,J=class{constructor(e,t){this.stack=[],this.state=t,this.bytecode=e,this.ifSimChoicesMade=[],this.amIASim=!0}jumpToFunction(e,t){for(let t=0;t<this.state.pieces.length;t++){let n=this.state.pieces[t];n.position.onBoard&&n.effects.length&&e==n.effects[0].replacedFunction&&(e=n.effects[0].newFunction)}let n=[],r=this.getBytecodeWrapperOfFunction(e);if(t.length!=r.paramNames.length)throw console.log(this.stack),console.log(this.bytecode),Error(`passed wrong number of parameters to a function. The function you tried to call is `+e+` with parameters `+t);for(let n of t)if(n===void 0)throw console.log(`Stack:`,this.stack),console.log(`Bytecode:`,this.bytecode),console.log(`Function called:`,e),console.log(`Parameter values:`,t),`Error, param undefined`;for(let e=0;e<r.paramNames.length;e++)n[r.paramNames[e]]=t[e];for(let e of this.bytecode)n[e.name]=e.name;for(let e of G)n[e.name]=e.name;this.stack.push({functionName:e,instructionPointer:0,localVariables:n})}async beASim(e,t){return this.jumpToFunction(e,t),await this.runCourse(),this.state}async runCourse(){for(;;){q=this;let e=this.stack[this.stack.length-1],t=this.getBytecodeWrapperOfFunction(e.functionName).statements[e.instructionPointer];switch(t.type){case`assignFromVariable`:this.setVariable(t.lval,this.getVariable(t.rval)),e.instructionPointer++;break;case`assignFromArrayAcces`:{let n=t.index,r=this.getVariable(n),i=this.getVariable(t.nameOfVarHoldingArray);this.setVariable(t.lval,i[r]),e.instructionPointer++;break}case`assignFromLiteral`:this.setVariable(t.lval,t.rval),e.instructionPointer++;break;case`assignFromArrayDeclaration`:{let n=t.elementVariableNames.map(e=>this.getVariable(e));this.setVariable(t.lval,n),e.instructionPointer++;break}case`nop`:e.instructionPointer++;break;case`assignFromLiteralString`:this.setVariable(t.lval,t.rval),e.instructionPointer++;break;case`assignFromFunctionCall`:{let n=!1;for(let r=0;r<G.length;r++)G[r].name==this.getVariable(t.varHoldingFunctionName)&&(this.setVariable(t.lval,await G[r].effect(...t.parameters.map(e=>this.getVariable(e)))),e.instructionPointer++,n=!0);if(n)break;this.jumpToFunction(this.getVariable(t.varHoldingFunctionName),t.parameters.map(e=>this.getVariable(e)));break}case`assignMath`:switch(t.operation){case`+`:this.setVariable(t.lval,this.getVariable(t.lOperand)+this.getVariable(t.rOperand));break;case`-`:this.setVariable(t.lval,this.getVariable(t.lOperand)-this.getVariable(t.rOperand));break;case`TESTLESSTHAN`:this.setVariable(t.lval,this.getVariable(t.lOperand)<this.getVariable(t.rOperand));break;case`TESTGREATERTHAN`:this.setVariable(t.lval,this.getVariable(t.lOperand)>this.getVariable(t.rOperand));break;case`TESTLESSTHANOREQUALTO`:this.setVariable(t.lval,this.getVariable(t.lOperand)<=this.getVariable(t.rOperand));break;case`TESTGREATERTHANOREQUALTO`:this.setVariable(t.lval,this.getVariable(t.lOperand)>=this.getVariable(t.rOperand));break;case`OR`:this.setVariable(t.lval,this.getVariable(t.lOperand)||this.getVariable(t.rOperand));break;case`AND`:this.setVariable(t.lval,this.getVariable(t.lOperand)&&this.getVariable(t.rOperand));break;case`TESTEQUAL`:this.setVariable(t.lval,this.getVariable(t.lOperand)==this.getVariable(t.rOperand));break;case`ASTERISK`:this.setVariable(t.lval,this.getVariable(t.lOperand)*this.getVariable(t.rOperand));break;case`SLASH`:this.setVariable(t.lval,this.getVariable(t.lOperand)/this.getVariable(t.rOperand));break;default:throw Error(`invalid opcode math operation: `+t.operation)}e.instructionPointer++;break;case`jumpIfNotZero`:e.localVariables[t.condition]?e.instructionPointer=t.destination:e.instructionPointer++;break;case`unconditionalJump`:e.instructionPointer=t.destination;break;case`jumpIfZero`:e.localVariables[t.condition]?e.instructionPointer++:e.instructionPointer=t.destination;break;case`return`:this.setVariable(`r`,this.getVariable(t.value)),e.instructionPointer=this.getBytecodeWrapperOfFunction(e.functionName).statements.length;break;default:throw new o(`invalid opcode instruction: `+JSON.stringify(t))}if(this.returnIfReachedEnd()==`finished running program`)return}}returnIfReachedEnd(){let e=this.stack[this.stack.length-1];if(this.getBytecodeWrapperOfFunction(e.functionName).statements.length==e.instructionPointer){if(this.stack.length==1)return`finished running program`;let t=e.localVariables.r;this.stack.pop();let n=this.stack[this.stack.length-1],r=this.getBytecodeWrapperOfFunction(n.functionName).statements[n.instructionPointer];if(this.setVariable(r.lval,t),n.instructionPointer++,this.returnIfReachedEnd()==`finished running program`)return`finished running program`}}getBytecodeWrapperOfFunction(e){for(let t=0;t<this.bytecode.length;t++)if(this.bytecode[t].name==e)return this.bytecode[t];throw console.log(this.stack,this.bytecode),Error(`error function `+e+` does not exist`)}getVariable(e){let t=this.stack[this.stack.length-1];if(e==`state`)return this.state;if(t.localVariables[e]===void 0){console.log(`Stack:`,this.stack),console.log(`Bytecode:`,this.bytecode),console.log(`Variable named:`,e);return}return t.localVariables[e]}setVariable(e,t){let n=this.stack[this.stack.length-1];if(e==`state`){this.state=t;for(let e of this.stack)for(let t in e.localVariables)e.localVariables[t]&&e.localVariables[t].id!==void 0&&(e.localVariables[t]=this.state.pieces[e.localVariables[t].id]);return}n.localVariables[e]=t}};async function Y(e){let t=new J(e,g());t.amIASim=!1,await t.beASim(`main`,[])}function X(e){return Q(e),Z(e),e}function Z(e){function t(e){for(let n=0;n<e.length;n++)switch(e[n].type){case`declarationAssignment`:let r=e[n];r.type=`assignment`;let i={type:`declaration`,name:r.lVal};e.splice(n,0,i),n++,r.lVal={op:`variable`,contents:r.lVal};continue;case`if`:case`for`:case`while`:t(e[n].contents)}}for(let n of e)t(n.statements)}function Q(e){for(let t of e)$(t.statements);return e}function $(e){for(let t=0;t<e.length;t++){if(e[t].type==`for`){let n=e[t],r=m(),i=n.loopVariableName,a=m(),o={op:`TESTLESSTHAN`,left:{op:`variable`,contents:r},right:{op:`functionCall`,theFunction:{op:`variable`,contents:`get_length`},args:[{op:`variable`,contents:a}]}},s=n.contents;s.push({type:`assignment`,lVal:{op:`variable`,contents:r},rVal:{op:`PLUS`,left:{op:`variable`,contents:r},right:{op:`number`,contents:1}}}),s.unshift({type:`declarationAssignment`,lVal:i,rVal:{op:`arrayAccess`,array:{op:`variable`,contents:a},index:{op:`variable`,contents:r}}}),e[t]={type:`while`,condition:o,contents:s};let c={type:`declarationAssignment`,lVal:a,rVal:n.iterable};e.splice(t,0,c),t++;let l={type:`declarationAssignment`,lVal:r,rVal:{op:`number`,contents:0}};e.splice(t,0,l),t++}e[t].type==`if`&&$(e[t].contents),e[t].type==`for`&&$(e[t].contents),e[t].type==`while`&&$(e[t].contents)}}function ee(t){let n=s(e(t));return n=X(n),l(n)}function te(e){Y(e)}var ne=`

# Directions are stored as 0 - N, 1 - E, 2 - S, 3 - W,
# y==0 is at the bottom of the board
# White starts at the bottom of the board

# TODO in general this is not very well coded


#TODO have stuff work with diagonals


#TODO apparently the FOR loops still reevalueates the condition thing each time


# locs are arrays of x, y






def main():
	
	
	
	let WHITE_ID = 0
	let BLACK_ID = 1
	
	
	give_player_money( WHITE_ID, 15)
	give_player_money( BLACK_ID, 15)
	
	
	
	ui_update_state()
	
	let current_player_id = WHITE_ID
	
	while True:
		
		
		do_player_turn(current_player_id)
		current_player_id = get_player_with_next_turn( current_player_id)
		
		
	

def get_player_with_next_turn( current_player_id):
	
	let WHITE_ID = 0
	let BLACK_ID = 1
	
	if current_player_id == WHITE_ID:
		return BLACK_ID
	if current_player_id == BLACK_ID:
		return WHITE_ID


def do_player_turn( player_id):
	
	
	let WHITE_KING_ID = 0
	let BLACK_KING_ID = 1
	
	if !state["pieces"][WHITE_KING_ID]["position"]["onBoard"]:
		end_game("Black won")
		return "Black won"
	
	if !state["pieces"][BLACK_KING_ID]["position"]["onBoard"]:
		end_game("White won")
		return "White won"
	
	
	let choices = simulate_all_choices_in_function("do_action_phase", player_id)
	
	let viable_choices = filter_a( choices, "is_not_err")
	if get_length(viable_choices) == 0:
		end_game("Stalemate")
		return "Stalemate"
	
	
	let choice = get_user_choice( player_id, "Pick an action", viable_choices)
	state = viable_choices[choice]
	
	ui_update_state()
	
	# Now do the buying part
	give_player_money( player_id, 1)
	buy_phase( player_id)
	
	ui_update_state()


#TODO hinting to the UI where each move starts and ends could be done better
def do_action_phase(player_id):
	
	let piece_to_move = get_user_choice_of_array( player_id, get_all_pieces_on_board_of_certain_color(player_id), range(get_length(get_all_pieces_on_board_of_certain_color(player_id))), "Pick a piece to move" )
	
	
	# UI hint stuff
	let loc = get_piece_location( piece_to_move)
	assign_array(state, "startLoc", create_loc(loc["x"],loc["y"])) #While not strictly required, this is really helpful for the UI
	
	piece_to_move["actionFunction"]( player_id, piece_to_move)
	
	
	
	# UI hint stuff
	loc = get_piece_location( piece_to_move)
	assign_array(state, "endLoc", create_loc(loc["x"],loc["y"])) #While not strictly required, this is really helpful for the UI
	
	# ui_update_state(1) #This would do nothing since this is in a sim



`,re=`





def buy_phase( player_id):
	
	while True:
		
		let options = get_market()
		assign_array( options, get_length(options), "Done")
		let choice = get_user_choice( player_id, "Market", options)
		
		if choice == get_length(options) - 1:
			return 1
		
		buy_piece( player_id, choice)


def get_all_locs_aBought_piece_can_go( player_id):
	let result = []
	for loc in get_all_locs():
		if player_id == 0 & loc["y"] < 2:
			assign_array( result, get_length(result), loc)
		if player_id == 1 & loc["y"] > 5:
			assign_array( result, get_length(result), loc)
	
	result = filter_a( result, "is_loc_occupied")
	
	return result






def pay_cost_of_buying_piece( player_id, piece):
	piece["doPurchaseCost"]( player_id, piece["id"])

def buy_piece( player_id, place_in_market):
	
	
	# let choices = simulate_all_choices_in_function("do_player_turn", player_id, get_market()[place_in_market])
	
	
	let piece = get_market()[place_in_market]
	
	#To see if the player can pay the cost of the piece, we simulate doing the cost function. The cost function is almost always making the player pay money to the bank, but it can be any function in general
	let result_states = simulate_all_choices_in_function("pay_cost_of_buying_piece", player_id, piece)
	
	#There could be a user choice within the cost function, so account for that possibility
	let viable_choices = filter_a( result_states, "is_not_err")
	if get_length(viable_choices) == 0:
		#There are no cases where the player can pay the cost
		print("cant buy that, too expensive")
		return 1 #return without actually buying the piece
	
	if get_length(viable_choices) > 1:
		throw_error("TODO not supported yet")
	
	state = viable_choices[0]
	
	piece = get_market()[place_in_market] #we need to reset it because it no longer corresponds to the actual piece because the state has been reset TODO make it so this is not needed
	
	let location_to_place = get_user_choice_of_array( player_id, get_all_locs_aBought_piece_can_go( player_id), get_all_locs_aBought_piece_can_go( player_id), "Where to put the new piece?")
	
	
	assign_array( piece["position"], "inMarket", 0)
	assign_array( piece["position"], "onBoard", 1)
	assign_array( piece["position"], "x", location_to_place["x"])
	assign_array( piece["position"], "y", location_to_place["y"])
	assign_array( piece["position"], "color", player_id)
	
	replenish_market()
	ui_update_state()


def get_stack():
	let result = []
	for piece in state["pieces"]:
		if piece["position"]["inStack"]:
			assign_array( result, piece["position"]["stackPosition"], piece)
	return result





# The high numbers are at the top of the stack. 0 is the bottom card of the stack
def replenish_market():
	
	
	let MARKET_SIZE = 8
	
	# print(get_market(1))
	
	let stack = get_stack()
	
	if !get_length(stack):
		throw_error("Ran out of cards, cannot replenish the market")
	
	
	while True:
		
		#First, we need to see if the market has any holes. We cannot just take the get_length of get_market, because currently that returns an array with holes in it
		let num_of_market_cards = 0
		for piece in get_market():
			if piece:
				if piece["position"]:
					if piece["position"]["inMarket"]:
						num_of_market_cards = num_of_market_cards + 1
		
		if num_of_market_cards == MARKET_SIZE:
			return 1
		
		
		let top_piece_of_deck = stack[get_length(stack) - 1]
		assign_array( top_piece_of_deck["position"], "inStack", 0)
		assign_array( top_piece_of_deck["position"], "inMarket", 1)
		assign_array( top_piece_of_deck["position"], "marketPosition", get_empty_market_position())
		
	ui_update_state()
	













def get_empty_market_position():
	
	let MARKET_SIZE = 8
	let market = get_market()
	let is_thing_present = []
	
	
	for i in range(MARKET_SIZE):
		assign_array( is_thing_present, i, 0)
	
	
	for piece in market:
		if piece:
			if piece["position"]:
				if piece["position"]["inMarket"]:
					assign_array( is_thing_present, piece["position"]["marketPosition"], 1)
	
	
	for i in range(get_length(is_thing_present)):
		if !is_thing_present[i]:
			return i
	
	throw_error("Error tried to get an empty market spot, but the market is all full")
	


def get_market():
	let result = []
	for piece in state["pieces"]:
		if piece["position"]["inMarket"]:
			assign_array( result, piece["position"]["marketPosition"], piece)
	return result


`,ie=`






#NOTE All leapers can jump over pieces
def do_leaper_move( player_id, the_moving_piece, first_amount, second_amount):

	let first_direction = get_user_choice_of_array( player_id, get_all_orthogonal_directions(), [0,1,2,3], "Pick a direction")
	let second_direction = get_user_choice_of_array( player_id, get_directions_perpendicular_to_direction( first_direction),[0,1], "Pick a secondary direction")
	# walk along the path, making sure that each space is either empty, itself (because when it moves in it will also move out), or (on the last space only) a capturable enemy piece
	
	let location = get_piece_location( the_moving_piece)
	
	for i in range(first_amount):
		
		location = get_loc_one_space_in_direction( location, first_direction)
	
	for i in range(second_amount):
		
		location = get_loc_one_space_in_direction( location, second_direction)
		
	
	#Now, make sure that there are no friends at the location, capture all enemy pieces at the result location, and then actually move there
	
	if are_friends_at_location( the_moving_piece, location):
		throw_error("Cannot move here, it is blocked by your friends")
	
	capture_all_pieces_at_loc( location)
	
	teleport_piece( the_moving_piece, location)




def do_rider_move( player_id, the_moving_piece, first_amount, second_amount):

	let first_direction = get_user_choice_of_array( player_id, get_all_orthogonal_directions(),[0,1,2,3], "Pick a direction")
	let second_direction = get_user_choice_of_array( player_id, get_directions_perpendicular_to_direction( first_direction),[0,1], "Pick a secondary direction")
	# walk along the path, making sure that each space is either empty, itself (because when it moves in it will also move out), or (on the last space only) a capturable enemy piece

	let done = 0 # this gets set to true/1 when a piece has been captured and it cant move any further
	
	for i in range(first_amount):
		let location = get_piece_location( the_moving_piece)
		let new_location = get_loc_one_space_in_direction( location, first_direction)
		
		# if !is_location_empty( new_location):#TODO what if it is being blocked by itself, or what if this is the last space in the path
		# 	# a piece is there. The only way this can move there is if that piece is itself, or if 
		# 	throw_error("err")
		
		
		# TODO do this better
		if i == first_amount - 1 & second_amount == 0: #if it is the last square
			if get_length(get_pieces_at_loc(new_location)):
				done = 1
			capture_all_pieces_at_loc(new_location)
		
		move_piece( the_moving_piece, new_location)
			
	for unused in range(second_amount):
		let location = get_piece_location( the_moving_piece)
		let new_location = get_loc_one_space_in_direction( location, second_direction)
# 		
# 		if !is_location_empty( new_location):#TODO what if it is being blocked by itself
# 			# a piece is there. The only way this can move there is if that piece is itself, or if 
# 			throw_error()
# 		
		# TODO make sure there is not a friendly piece there that should not be jumped on
		
		
		# TODO do this better
		if unused == second_amount - 1: #if it is the last square
			if get_length(get_pieces_at_loc(new_location)):
				done = 1
			capture_all_pieces_at_loc(new_location)
		
		
		move_piece( the_moving_piece, new_location)
					
					
				
	while True:
		
		if get_user_choice( player_id, "Continue moving?", ["Continue","or not"]) == 0 | done:
			return 0
		
		for i in range(first_amount):
			let location = get_piece_location( the_moving_piece)
			let new_location = get_loc_one_space_in_direction( location, first_direction)
			
			# if !is_location_empty( new_location):#TODO what if it is being blocked by itself, or what if this is the last space in the path
			# 	# a piece is there. The only way this can move there is if that piece is itself, or if 
			# 	throw_error("err")
			
			
			# TODO do this better
			if i == first_amount - 1 & second_amount == 0: #if it is the last square
				if get_length(get_pieces_at_loc(new_location)):
					done = 1
				capture_all_pieces_at_loc(new_location)
			
			move_piece( the_moving_piece, new_location)
				
		for unused in range(second_amount):
			let location = get_piece_location( the_moving_piece)
			let new_location = get_loc_one_space_in_direction( location, second_direction)
	# 		
	# 		if !is_location_empty( new_location):#TODO what if it is being blocked by itself
	# 			# a piece is there. The only way this can move there is if that piece is itself, or if 
	# 			throw_error()
	# 		
			# TODO make sure there is not a friendly piece there that should not be jumped on
			
			
			# TODO do this better
			if unused == second_amount - 1: #if it is the last square
				if get_length(get_pieces_at_loc(new_location)):
					done = 1
				capture_all_pieces_at_loc(new_location)
			
			
			move_piece( the_moving_piece, new_location)
						
						
					
					




def jump_forward_one( piece):
	# this is a very simple piece that just jumps forward one space, capturing if able

	let location = get_piece_location( piece)
	let new_location = get_location_in_direction_from_location( location, get_forward_direction(piece))
	let can_move = can_piece_move_to_location(new_location)
	if can_move:
		move_piece( piece, new_location)
		
	if !can_move:
		throw_error("aaa")




`,ae=`



def get_num_of_pieces_player_has(player_id):
	return get_length(get_all_pieces_on_board_of_certain_color(player_id))
		


#NOTE if the piece itself is at the location, this returns True
def are_friends_at_location( piece_that_may_have_friends, location):
	for piece in get_pieces_at_loc( location):
		if are_pieces_friends( piece, piece_that_may_have_friends):
			return True
	return False



def get_all_locs():
	let result = []
	for i in range(8):
		for j in range(8):
			let loc = []
			assign_array( loc, "x", i)
			assign_array( loc, "y", j)
			assign_array( result, i + j * 8, loc)
	return result


def can_piece_land_on_space( piece, loc):
	
	assert_loc_is_on_board(loc)
	
	#By default, it can only land on it if there are no pieces on it that it cannot capture
	let pieces_at_loc = get_pieces_at_loc(loc)
	
	for attacked_piece in pieces_at_loc:
		if !can_piece_capture_piece( piece, attacked_piece):
			return False
	return True


def can_piece_land_on_space_without_capturing( piece, loc):
	
	assert_loc_is_on_board(loc)
	
	#By default, it can only land on it if there are no pieces on it that it cannot capture
	let pieces_at_loc = get_pieces_at_loc(loc)
	
	if get_length( pieces_at_loc) > 0:
		return False
	return True


def can_piece_capture_piece( attacking_piece, defending_piece):
	
	#friends cannot attack each other
	if attacking_piece["position"]["color"] == defending_piece["position"]["color"]:
		return False
	
	return True



#This ignores capturing etc but does handle staying on the board
def move_piece_in_direction( the_moving_piece, direction):
	
	move_piece( the_moving_piece, get_loc_one_space_in_direction( get_piece_location(the_moving_piece), direction))


def move_piece( the_moving_piece, new_location):
	
	#TODO do this better
	
	
	# the old position still has the correct on_board and color properties, so we need to not overwrite those
	assign_array( the_moving_piece["position"], "x", new_location["x"])
	assign_array( the_moving_piece["position"], "y", new_location["y"])
	
	
	

#This simply moves it to the new place TODO for now it is the same as move_piece
def teleport_piece( the_moving_piece, new_location):
	# the old position still has the correct on_board and color properties, so we need to not overwrite those
	assign_array( the_moving_piece["position"], "x", new_location["x"])
	assign_array( the_moving_piece["position"], "y", new_location["y"])

def capture_all_pieces_at_loc( loc):
	
	let pieces_to_capture = get_pieces_at_loc( loc)
	
	for piece in pieces_to_capture:
		capture_piece(piece)


def capture_piece( piece):
	assign_array( piece["position"], "onBoard", 0)



def get_all_adjacent_pieces( loc):
	let result = []
	for adj_loc in get_all_adjacent_locs(loc):
		for piece_iD in get_pieces_at_loc( adj_loc):
			assign_array( result, get_length(result), state["pieces"][piece_iD])
	return result


def move_without_capturing( piece, direction):
	
	let starting_loc = piece["position"] #this has some other information too, but for now it is good enough
	
	let new_loc = get_loc_one_space_in_direction( starting_loc, direction)
	
	if !can_piece_land_on_space_without_capturing( piece, new_loc):
		throw_error("Tried to move off of the board")
	
	move_piece( piece, new_loc)



def put_card_on_top_of_stack( piece):
	let stack_length = get_length(get_stack())
	assign_array( piece["position"], "inMarket", 0)
	assign_array( piece["position"], "onBoard", 0)
	assign_array( piece["position"], "inStack", 1)
	assign_array( piece["position"], "stackPosition", stack_length)



def get_all_adjacent_locs(loc):
	let dirs = get_all_directions()
	let locs = []
	let i = 0
	for dir in dirs:
		assign_array( locs, i, get_loc_one_space_in_direction_errorless( loc, dir))
		i = i + 1
	
	locs = filter_a( locs, "is_loc_on_board")
	return locs





#The directions start with the orthogonal directions and then do the diagonal ones. It starts with North and then goes clockwise roughly
def get_loc_one_space_in_direction( starting_loc, direction):
	let new_loc = "placeholder"
	if direction == 0:
		new_loc = create_loc( starting_loc["x"] + 0, starting_loc["y"] + 1)
	if direction == 1:
		new_loc = create_loc( starting_loc["x"] + 1, starting_loc["y"] + 0)
	if direction == 2:
		new_loc = create_loc( starting_loc["x"] + 0, starting_loc["y"] - 1)
	if direction == 3:
		new_loc = create_loc( starting_loc["x"] - 1, starting_loc["y"] + 0)
	if direction == 4:
		new_loc = create_loc( starting_loc["x"] + 1, starting_loc["y"] + 1)
	if direction == 5:
		new_loc = create_loc( starting_loc["x"] + 1, starting_loc["y"] - 1)
	if direction == 6:
		new_loc = create_loc( starting_loc["x"] - 1, starting_loc["y"] - 1)
	if direction == 7:
		new_loc = create_loc( starting_loc["x"] - 1, starting_loc["y"] + 1)
	
	if !is_loc_on_board( new_loc):
		throw_error("Tried to move off of the board")
	return new_loc
	throw_error("not a valid direction")







def get_loc_one_space_in_direction_errorless( starting_loc, direction):
	let new_loc = "placeholder"
	if direction == 0:
		new_loc = create_loc( starting_loc["x"] + 0, starting_loc["y"] + 1)
	if direction == 1:
		new_loc = create_loc( starting_loc["x"] + 1, starting_loc["y"] + 0)
	if direction == 2:
		new_loc = create_loc( starting_loc["x"] + 0, starting_loc["y"] - 1)
	if direction == 3:
		new_loc = create_loc( starting_loc["x"] - 1, starting_loc["y"] + 0)
	if direction == 4:
		new_loc = create_loc( starting_loc["x"] + 1, starting_loc["y"] + 1)
	if direction == 5:
		new_loc = create_loc( starting_loc["x"] + 1, starting_loc["y"] - 1)
	if direction == 6:
		new_loc = create_loc( starting_loc["x"] - 1, starting_loc["y"] - 1)
	if direction == 7:
		new_loc = create_loc( starting_loc["x"] - 1, starting_loc["y"] + 1)
	
	return new_loc


def get_forward_direction( piece):
	#this returns the direction that is forward for a piece. This varies piece-to-piece because the different colors head in opposite directions
	
	let WHITE_ID = 0
	let BLACK_ID = 1
	
	if piece["position"]["color"] == WHITE_ID:
		return 0
	if piece["position"]["color"] == BLACK_ID:
		return 2



def are_pieces_friends( piece_a, piece_b):
	if piece_a["position"]["color"] == piece_b["position"]["color"]:
		return True
	
	return False

def are_pieces_opposing( piece_a, piece_b):
	return !are_pieces_friends( piece_a, piece_b)


# WARNING for some unknown reason, using the name "filter" insetad of "filter_a" makes it fail with an error
#TODO make it be so that it is called like filter_a( array, function_name) instead of filter_a( array, function_name_string)
def filter_a( array_in, condition):
	let new_array = []
	let i = 0
	for item in array_in:
		if condition(item):
			assign_array( new_array, i, item)
			i = i + 1
	return new_array




# WARNING for some unknown reason, using the name "filter" insetad of "filter_a" makes it fail with an error
def map_a( array_in, the_function):
	let new_array = []
	let i = 0
	for item in array_in:
		assign_array( new_array, i, the_function(item))
		i = i + 1
	return new_array

def is_not_err(thing_to_check):
	return !(thing_to_check == "err")


def assert_loc_is_on_board(loc):
	if !is_loc_on_board(loc):
		throw_error("Tried to move off of the board")


def get_all_pieces_on_board():
	let result = []
	for piece in state["pieces"]:
		if piece["position"]["onBoard"]:
			assign_array( result, get_length(result), piece)
	return result


def get_all_pieces_on_board_of_certain_color( player_id):
	let result = []
	for piece in state["pieces"]:
		if piece["position"]["onBoard"]:
			if  piece["position"]["color"] == player_id:
				assign_array( result, get_length(result), piece)
	return result


def get_piece_color( piece):
	return piece["position"]["color"]


def get_all_directions():
	return range(8)

def get_all_orthogonal_directions():
	return range(4)

def is_loc_on_board( loc):
	
	if loc["x"] < 0:
		return 0
	if loc["x"] > 7:
		return 0
	if loc["y"] < 0:
		return 0
	if loc["y"] > 7:
		return 0
	return 1

def get_user_choice_of_array( player_id, array, explanations, title):
	return array[get_user_choice( player_id, title, explanations)]



def get_directions_perpendicular_to_direction( direction_in):
	if direction_in == 0 | direction_in == 2:
		return [ 1, 3]
	if direction_in == 1 | direction_in == 3:
		return [ 0, 2]



def get_piece_location( piece):
	return piece["position"]


#WARNING this returns piece IDs, not pieces
def get_pieces_at_loc( loc):
	let result = []
	for piece in state["pieces"]:
		if piece["position"]["onBoard"]:
			if piece["position"]["x"] == loc["x"] & piece["position"]["y"] == loc["y"]:
				assign_array( result, get_length(result), piece)
	return result




def get_money_player_has( player_id):
	let result = 0
	for coin in state["coinLocations"]:
		if coin == player_id:
			result = result + 1
	return result


def give_player_money( player_id, amount):
	
	for i in range(amount):
		assign_array( state["coinLocations"], get_length(state["coinLocations"]), player_id)

def have_player_pay( player_id, amount):
	
	
	let result = 0
	let i = 0
	for coin in state["coinLocations"]:
		
		if amount > 0:
			if coin == player_id:
				amount = amount - 1
				assign_array( state["coinLocations"], i, "bank") #TODO remove it from the array
		i = i + 1
	
	
	if amount > 0:
		throw_error("Tried to move off of the board")


def is_loc_occupied( loc):
	return get_length(get_pieces_at_loc( loc)) == 0
`;function oe(){let e=``,t=``,n=``,r=g();for(let i=0;i<r.pieces.length;i++){let a=r.pieces[i].actionString.split(`
`);a=a.map(e=>`	`+e);let o=a.join(`
`);e=e+`def do_action_of_piece_with_id`+i+`( player_id, this_piece ):
`+o+`
`,a=r.pieces[i].purchaseCostString.split(`
`),a=a.map(e=>`	`+e);let s=a.join(`
`);if(n=n+`def do_purchase_cost_of_piece_with_id`+i+`( player_id, this_piece ):
`+s+`
`,h[i].effectCode){let e=h[i].effectCode.replace(/(?<=[^a-zA-Z_01-9])THIS_PIECE_ID(?=[^a-zA-Z_01-9])/g,` `+i+` `);t=t+`
`+e}}return ne+`
`+re+`
`+e+`
`+n+`
`+ie+`
`+ae+`
`+t}te(ee(oe()));
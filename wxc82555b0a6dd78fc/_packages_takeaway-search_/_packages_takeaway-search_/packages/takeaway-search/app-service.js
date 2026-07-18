/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx38=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx38:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(typeof o==="string"||typeof o==="boolean"||typeof o==="number") return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(Object.prototype.hasOwnProperty.call(o,k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&typeof o==="function"){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx38 || [];
function gz$gwx38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_1)return __WXML_GLOBAL__.ops_cached.$gwx38_1
__WXML_GLOBAL__.ops_cached.$gwx38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'cell']],[[4],[[5],[[5],[[7],[3,'size']]],[[9],[[9],[[9],[[8],'center',[[7],[3,'center']]],[[8],'required',[[7],[3,'required']]]],[[8],'borderless',[[2,'!'],[[7],[3,'border']]]]],[[8],'clickable',[[2,'||'],[[7],[3,'isLink']],[[7],[3,'clickable']]]]]]]]]])
Z([3,'van-cell--hover hover-class'])
Z([3,'70'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'icon']])
Z([3,'van-cell__left-icon-wrap'])
Z([3,'van-cell__left-icon'])
Z(z[5])
Z([1,true])
Z([3,'icon'])
Z([3,'van-cell__title title-class'])
Z([[12],[[6],[[7],[3,'computed']],[3,'titleStyle']],[[5],[[9],[[8],'titleWidth',[[7],[3,'titleWidth']]],[[8],'titleStyle',[[7],[3,'titleStyle']]]]]])
Z([[7],[3,'title']])
Z(z[9])
Z([3,'title'])
Z([[2,'||'],[[7],[3,'label']],[[7],[3,'useLabelSlot']]])
Z([3,'van-cell__label label-class'])
Z([[7],[3,'useLabelSlot']])
Z([3,'label'])
Z([[7],[3,'label']])
Z([3,'van-cell__value value-class'])
Z([[2,'||'],[[7],[3,'value']],[[2,'==='],[[7],[3,'value']],[1,0]]])
Z(z[9])
Z([[7],[3,'isLink']])
Z([3,'van-cell__right-icon-wrap right-icon-class'])
Z([3,'van-cell__right-icon'])
Z([[2,'?:'],[[7],[3,'arrowDirection']],[[2,'+'],[[2,'+'],[1,'arrow'],[1,'-']],[[7],[3,'arrowDirection']]],[1,'arrow']])
Z(z[9])
Z([3,'right-icon'])
Z([3,'extra'])
})(__WXML_GLOBAL__.ops_cached.$gwx38_1);return __WXML_GLOBAL__.ops_cached.$gwx38_1
}
function gz$gwx38_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_2)return __WXML_GLOBAL__.ops_cached.$gwx38_2
__WXML_GLOBAL__.ops_cached.$gwx38_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'arrowDirection']])
Z([[7],[3,'border']])
Z([[7],[3,'center']])
Z([[7],[3,'clickable']])
Z([3,'custom-class van-field'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'leftIcon']])
Z([[7],[3,'isLink']])
Z([[7],[3,'required']])
Z([[7],[3,'size']])
Z([3,'margin-right: 12px;'])
Z([[7],[3,'titleWidth']])
Z([3,'left-icon'])
Z([3,'icon'])
Z([[7],[3,'label']])
Z([1,true])
Z([3,'label'])
Z([3,'title'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'field__body']],[[4],[[5],[[7],[3,'type']]]]]])
Z([3,'onClickInput'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'field__control']],[[4],[[5],[[5],[[7],[3,'inputAlign']]],[1,'custom']]]]])
Z([3,'input'])
Z([[2,'==='],[[7],[3,'type']],[1,'textarea']])
Z(z[15])
Z([[7],[3,'showClear']])
Z([3,'onClear'])
Z([3,'van-field__clear-root van-field__icon-root'])
Z([[7],[3,'clearIcon']])
Z([3,'onClickIcon'])
Z([3,'van-field__icon-container'])
Z([[2,'||'],[[7],[3,'rightIcon']],[[7],[3,'icon']]])
Z([a,[3,'van-field__icon-root '],[[7],[3,'iconClass']]])
Z([3,'right-icon-class'])
Z(z[30])
Z([3,'right-icon'])
Z(z[13])
Z([3,'button'])
Z([[2,'&&'],[[7],[3,'showWordLimit']],[[7],[3,'maxlength']]])
Z([[7],[3,'errorMessage']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_2);return __WXML_GLOBAL__.ops_cached.$gwx38_2
}
function gz$gwx38_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_3)return __WXML_GLOBAL__.ops_cached.$gwx38_3
__WXML_GLOBAL__.ops_cached.$gwx38_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx38_3);return __WXML_GLOBAL__.ops_cached.$gwx38_3
}
function gz$gwx38_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_4)return __WXML_GLOBAL__.ops_cached.$gwx38_4
__WXML_GLOBAL__.ops_cached.$gwx38_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx38_4);return __WXML_GLOBAL__.ops_cached.$gwx38_4
}
function gz$gwx38_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_5)return __WXML_GLOBAL__.ops_cached.$gwx38_5
__WXML_GLOBAL__.ops_cached.$gwx38_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'search']],[[8],'withaction',[[2,'||'],[[7],[3,'showAction']],[[7],[3,'useActionSlot']]]]]],[3,' custom-class']])
Z([a,[3,'background: '],[[7],[3,'background']]])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'search__content']],[[4],[[5],[[7],[3,'shape']]]]]])
Z([[7],[3,'label']])
Z([1,true])
Z([3,'label'])
Z([3,'onBlur'])
Z([3,'onChange'])
Z([3,'onClear'])
Z([3,'onClickInput'])
Z([3,'onSearch'])
Z([3,'onFocus'])
Z([1,false])
Z([3,'van-search__field field-class'])
Z([[7],[3,'clearIcon']])
Z([[7],[3,'clearTrigger']])
Z([[7],[3,'clearable']])
Z([3,'search'])
Z([[7],[3,'cursorSpacing']])
Z([3,'padding: 5px 10px 5px 0; background-color: transparent;'])
Z([[7],[3,'disabled']])
Z([[7],[3,'error']])
Z([[7],[3,'focus']])
Z([[7],[3,'inputAlign']])
Z([3,'input-class'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'useLeftIconSlot']]],[[7],[3,'leftIcon']],[1,'']])
Z([[7],[3,'maxlength']])
Z([[7],[3,'placeholder']])
Z([[7],[3,'placeholderStyle']])
Z([[7],[3,'readonly']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'useRightIconSlot']]],[[7],[3,'rightIcon']],[1,'']])
Z(z[17])
Z([[7],[3,'value']])
Z([[7],[3,'useLeftIconSlot']])
Z([3,'left-icon'])
Z(z[34])
Z([[7],[3,'useRightIconSlot']])
Z([3,'right-icon'])
Z(z[37])
Z([[2,'||'],[[7],[3,'showAction']],[[7],[3,'useActionSlot']]])
Z([3,'van-search__action'])
Z([3,'van-search__action--hover'])
Z([3,'70'])
Z([[7],[3,'useActionSlot']])
Z([3,'action'])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx38_5);return __WXML_GLOBAL__.ops_cached.$gwx38_5
}
function gz$gwx38_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_6)return __WXML_GLOBAL__.ops_cached.$gwx38_6
__WXML_GLOBAL__.ops_cached.$gwx38_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tag']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[8],'mark',[[7],[3,'mark']]],[[8],'plain',[[7],[3,'plain']]]],[[8],'round',[[7],[3,'round']]]]]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'textColor',[[7],[3,'textColor']]]]]])
Z([[7],[3,'closeable']])
Z([3,'onClose'])
Z([3,'van-tag__close'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx38_6);return __WXML_GLOBAL__.ops_cached.$gwx38_6
}
function gz$gwx38_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_7)return __WXML_GLOBAL__.ops_cached.$gwx38_7
__WXML_GLOBAL__.ops_cached.$gwx38_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'input-number'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'disabled']]],[[7],[3,'isMinusShow']]])
Z([[7],[3,'isValueShow']])
Z([[7],[3,'isAddShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_7);return __WXML_GLOBAL__.ops_cached.$gwx38_7
}
function gz$gwx38_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_8)return __WXML_GLOBAL__.ops_cached.$gwx38_8
__WXML_GLOBAL__.ops_cached.$gwx38_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bottomcart iphonex-class'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'allChoosedPrice']],[1,0]],[[2,'<='],[[7],[3,'allChoosedPrice']],[[7],[3,'startFee']]]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'allChoosedPrice']],[1,0]],[[2,'<'],[[7],[3,'allChoosedPrice']],[[7],[3,'startFee']]]])
Z([1,true])
Z([3,'goToPay'])
Z([3,'click_buy_now'])
})(__WXML_GLOBAL__.ops_cached.$gwx38_8);return __WXML_GLOBAL__.ops_cached.$gwx38_8
}
function gz$gwx38_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_9)return __WXML_GLOBAL__.ops_cached.$gwx38_9
__WXML_GLOBAL__.ops_cached.$gwx38_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'takeoutCartData']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'num']])
Z([[8],'goods',[[7],[3,'item']]])
Z([3,'cart-row'])
Z(z[4])
Z([a,[3,'cartrow '],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'goods']],[3,'skuName']],[3,'length']],[1,0]],[1,'cartrow_has-sku'],[1,'']]])
Z([[6],[[7],[3,'goods']],[3,'skuName']])
Z([3,'handleGoodsNumChange'])
Z([3,'cart-input'])
Z([[6],[[7],[3,'goods']],[3,'alias']])
Z([[6],[[7],[3,'goods']],[3,'skuId']])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'goods']],[3,'activity']],[[6],[[6],[[7],[3,'goods']],[3,'activity']],[3,'quota']]],[[6],[[6],[[7],[3,'goods']],[3,'activity']],[3,'quota']],[[6],[[7],[3,'goods']],[3,'stockNum']]])
Z([3,'0'])
Z([[6],[[7],[3,'goods']],[3,'num']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_9);return __WXML_GLOBAL__.ops_cached.$gwx38_9
}
function gz$gwx38_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_10)return __WXML_GLOBAL__.ops_cached.$gwx38_10
__WXML_GLOBAL__.ops_cached.$gwx38_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([[7],[3,'show']])
Z([3,'goods-detail__info'])
Z([[6],[[7],[3,'goodsInfo']],[3,'sellPoint']])
Z([[6],[[7],[3,'goodsInfo']],[3,'activity']])
Z([3,'goods-detail__info--ump'])
Z([[6],[[6],[[7],[3,'goodsInfo']],[3,'activity']],[3,'discountType']])
Z([3,'goods-detail__info--ump-tag'])
Z([1,true])
Z([3,'danger'])
Z(z[8])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[6],[[6],[[7],[3,'goodsInfo']],[3,'activity']],[3,'quota']])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[6],[[6],[[7],[3,'goodsInfo']],[3,'sku']],[3,'oldPrice']])
Z([3,'onChange'])
Z([3,'onOverlimit'])
Z([3,'goods-detail__info--opt-input'])
Z([[2,'==='],[[6],[[6],[[7],[3,'goodsInfo']],[3,'sku']],[3,'soldStatus']],[1,2]])
Z([[2,'>'],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'num']],[1,0]])
Z(z[23])
Z([[2,'?:'],[[6],[[6],[[7],[3,'goodsInfo']],[3,'activity']],[3,'quota']],[[6],[[6],[[7],[3,'goodsInfo']],[3,'activity']],[3,'quota']],[[2,'?:'],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'noneSku']],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'stockNum']],[1,99999]]])
Z([[2,'?:'],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'noneSku']],[1,0],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'num']]])
Z([[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'num']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_10);return __WXML_GLOBAL__.ops_cached.$gwx38_10
}
function gz$gwx38_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_11)return __WXML_GLOBAL__.ops_cached.$gwx38_11
__WXML_GLOBAL__.ops_cached.$gwx38_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTap'])
Z([3,'goods-item'])
Z([3,'goods-item__detail'])
Z([[6],[[7],[3,'goodsInfo']],[3,'activity']])
Z([3,'goods-item__detail--tags'])
Z([[6],[[6],[[7],[3,'goodsInfo']],[3,'activity']],[3,'discountType']])
Z([3,'goods-item__detail--tags-tag'])
Z([1,true])
Z([3,'danger'])
Z(z[7])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[6],[[6],[[7],[3,'goodsInfo']],[3,'activity']],[3,'quota']])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[2,'&&'],[[6],[[7],[3,'goodsInfo']],[3,'processProcedure']],[[6],[[6],[[7],[3,'goodsInfo']],[3,'processProcedure']],[3,'surplusInfo']]])
Z([[6],[[6],[[7],[3,'goodsInfo']],[3,'sku']],[3,'oldPrice']])
Z([[2,'&&'],[[6],[[7],[3,'goodsInfo']],[3,'processProcedure']],[[6],[[6],[[7],[3,'goodsInfo']],[3,'processProcedure']],[3,'procedureList']]])
Z([[2,'&&'],[[6],[[7],[3,'goodsInfo']],[3,'processProcedure']],[[6],[[6],[[7],[3,'goodsInfo']],[3,'processProcedure']],[3,'processInfo']]])
Z([3,'onChange'])
Z([3,'onOverlimit'])
Z([3,'goods-item__opt--input'])
Z([[2,'==='],[[6],[[6],[[7],[3,'goodsInfo']],[3,'sku']],[3,'soldStatus']],[1,2]])
Z([[2,'>'],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'num']],[1,0]])
Z(z[25])
Z([[2,'?:'],[[6],[[6],[[7],[3,'goodsInfo']],[3,'activity']],[3,'quota']],[[6],[[6],[[7],[3,'goodsInfo']],[3,'activity']],[3,'quota']],[[2,'?:'],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'noneSku']],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'stockNum']],[1,99999]]])
Z([[2,'?:'],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'noneSku']],[1,0],[[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'num']]])
Z([[6],[[6],[[7],[3,'choosedGoods']],[[6],[[7],[3,'goodsInfo']],[3,'alias']]],[3,'num']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_11);return __WXML_GLOBAL__.ops_cached.$gwx38_11
}
function gz$gwx38_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_12)return __WXML_GLOBAL__.ops_cached.$gwx38_12
__WXML_GLOBAL__.ops_cached.$gwx38_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'takeaway-search'])
Z([3,'takeAwayThemeSearchHandler'])
Z([3,'搜索商品'])
Z([1,true])
Z([[7],[3,'goodsList']])
Z([[6],[[6],[[7],[3,'item']],[3,'goods']],[3,'id']])
Z([3,'takeAwayThemeGoodsChangeHandler'])
Z([3,'takeAwayThemeGoodsOverlimitHandler'])
Z([3,'takeAwayThemePreviewGoodsHandler'])
Z([[7],[3,'choosedGoods']])
Z([3,'takeaway-search__goods'])
Z([[6],[[7],[3,'item']],[3,'goods']])
Z([[2,'&&'],[[7],[3,'searched']],[[2,'!'],[[6],[[7],[3,'goodsList']],[3,'length']]]])
Z(z[6])
Z([3,'takeAwayThemeClosePreviewHandler'])
Z(z[7])
Z(z[9])
Z([[7],[3,'currentActiveGoods']])
Z([[7],[3,'showGoodsPreview']])
Z([[7],[3,'alias']])
Z([[7],[3,'allChoosedNum']])
Z([[7],[3,'allChoosedPrice']])
Z([3,'takeAwayThemeOrderHanlder'])
Z([3,'takeAwayThemeToggleCartHandler'])
Z([3,'takeaway-search__bottom'])
Z([3,'bottom-bar-container'])
Z([[7],[3,'startfee']])
Z([[7],[3,'cartGoods']])
Z([3,'takeAwayThemeCartGoodsChangeHandler'])
Z([3,'takeAwayThemeClearCartHandler'])
Z(z[23])
Z(z[25])
Z([[7],[3,'showCart']])
Z(z[27])
Z([3,'takeAwayThemeSkuClickHandler'])
Z([3,'takeAwayThemeSkuCloseHandler'])
Z([3,'加入购物车'])
Z(z[17])
Z([[6],[[6],[[7],[3,'currentActiveGoods']],[3,'sku']],[3,'hideStock']])
Z(z[3])
Z([[7],[3,'showTakeAwaySku']])
Z([1,false])
Z([[6],[[7],[3,'currentActiveGoods']],[3,'sku']])
Z([[7],[3,'themeClass']])
})(__WXML_GLOBAL__.ops_cached.$gwx38_12);return __WXML_GLOBAL__.ops_cached.$gwx38_12
}
__WXML_GLOBAL__.ops_set.$gwx38=z;
__WXML_GLOBAL__.ops_init.$gwx38=true;
var nv_require=function(){var nnm={"p_./packages/takeaway-search/@vant/weapp/dist/cell/index.wxs":np_0,"p_./packages/takeaway-search/@vant/weapp/dist/field/index.wxs":np_1,"p_./packages/takeaway-search/@vant/weapp/dist/tag/index.wxs":np_2,"p_./packages/takeaway-search/components/showcase/takeaway-bottom/index.wxs":np_3,"p_./packages/takeaway-search/components/showcase/takeaway-cart/index.wxs":np_4,"p_./packages/takeaway-search/components/showcase/takeaway-detail/index.wxs":np_5,"p_./packages/takeaway-search/components/takeaway-goods/index.wxs":np_6,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/takeaway-search/@vant/weapp/dist/cell/index.wxml']={};
f_['./packages/takeaway-search/@vant/weapp/dist/cell/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/takeaway-search/@vant/weapp/dist/cell/index.wxml']['utils']();
f_['./packages/takeaway-search/@vant/weapp/dist/cell/index.wxml']['computed'] =f_['./packages/takeaway-search/@vant/weapp/dist/cell/index.wxs'] || nv_require("p_./packages/takeaway-search/@vant/weapp/dist/cell/index.wxs");
f_['./packages/takeaway-search/@vant/weapp/dist/cell/index.wxml']['computed']();

f_['./packages/takeaway-search/@vant/weapp/dist/cell/index.wxs'] = nv_require("p_./packages/takeaway-search/@vant/weapp/dist/cell/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_titleStyle(nv_data){return(nv_style([({'nv_max-width':nv_addUnit(nv_data.nv_titleWidth),'nv_min-width':nv_addUnit(nv_data.nv_titleWidth),}),nv_data.nv_titleStyle]))};nv_module.nv_exports = ({nv_titleStyle:nv_titleStyle,});return nv_module.nv_exports;}

f_['./packages/takeaway-search/@vant/weapp/dist/field/index.wxml']={};
f_['./packages/takeaway-search/@vant/weapp/dist/field/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/takeaway-search/@vant/weapp/dist/field/index.wxml']['utils']();
f_['./packages/takeaway-search/@vant/weapp/dist/field/index.wxml']['computed'] =f_['./packages/takeaway-search/@vant/weapp/dist/field/index.wxs'] || nv_require("p_./packages/takeaway-search/@vant/weapp/dist/field/index.wxs");
f_['./packages/takeaway-search/@vant/weapp/dist/field/index.wxml']['computed']();

f_['./packages/takeaway-search/@vant/weapp/dist/field/index.wxs'] = nv_require("p_./packages/takeaway-search/@vant/weapp/dist/field/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_inputStyle(nv_autosize){if (nv_autosize && nv_autosize.nv_constructor === 'Object'){return(nv_style(({'nv_min-height':nv_addUnit(nv_autosize.nv_minHeight),'nv_max-height':nv_addUnit(nv_autosize.nv_maxHeight),})))};return('')};nv_module.nv_exports = ({nv_inputStyle:nv_inputStyle,});return nv_module.nv_exports;}

f_['./packages/takeaway-search/@vant/weapp/dist/search/index.wxml']={};
f_['./packages/takeaway-search/@vant/weapp/dist/search/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/takeaway-search/@vant/weapp/dist/search/index.wxml']['utils']();

f_['./packages/takeaway-search/@vant/weapp/dist/tag/index.wxml']={};
f_['./packages/takeaway-search/@vant/weapp/dist/tag/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/takeaway-search/@vant/weapp/dist/tag/index.wxml']['utils']();
f_['./packages/takeaway-search/@vant/weapp/dist/tag/index.wxml']['computed'] =f_['./packages/takeaway-search/@vant/weapp/dist/tag/index.wxs'] || nv_require("p_./packages/takeaway-search/@vant/weapp/dist/tag/index.wxs");
f_['./packages/takeaway-search/@vant/weapp/dist/tag/index.wxml']['computed']();

f_['./packages/takeaway-search/@vant/weapp/dist/tag/index.wxs'] = nv_require("p_./packages/takeaway-search/@vant/weapp/dist/tag/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){return(nv_style(({'nv_background-color':nv_data.nv_plain ? '':nv_data.nv_color,nv_color:nv_data.nv_textColor || nv_data.nv_plain ? nv_data.nv_textColor || nv_data.nv_color:'',})))};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

f_['./packages/takeaway-search/components/showcase/takeaway-bottom/index.wxml']={};
f_['./packages/takeaway-search/components/showcase/takeaway-bottom/index.wxml']['utils'] =f_['./packages/takeaway-search/components/showcase/takeaway-bottom/index.wxs'] || nv_require("p_./packages/takeaway-search/components/showcase/takeaway-bottom/index.wxs");
f_['./packages/takeaway-search/components/showcase/takeaway-bottom/index.wxml']['utils']();

f_['./packages/takeaway-search/components/showcase/takeaway-bottom/index.wxs'] = nv_require("p_./packages/takeaway-search/components/showcase/takeaway-bottom/index.wxs");
function np_3(){var nv_module={nv_exports:{}};function nv_cent2yuan(nv_value){return(Number)(nv_value / 100).nv_toFixed(2)};function nv_getPriceGap(nv_startFee,nv_allChoosedPrice){return(nv_cent2yuan(nv_startFee - nv_allChoosedPrice))};nv_module.nv_exports = ({nv_getPriceGap:nv_getPriceGap,nv_cent2yuan:nv_cent2yuan,});return nv_module.nv_exports;}

f_['./packages/takeaway-search/components/showcase/takeaway-cart/index.wxml']={};
f_['./packages/takeaway-search/components/showcase/takeaway-cart/index.wxml']['utils'] =f_['./packages/takeaway-search/components/showcase/takeaway-cart/index.wxs'] || nv_require("p_./packages/takeaway-search/components/showcase/takeaway-cart/index.wxs");
f_['./packages/takeaway-search/components/showcase/takeaway-cart/index.wxml']['utils']();

f_['./packages/takeaway-search/components/showcase/takeaway-cart/index.wxs'] = nv_require("p_./packages/takeaway-search/components/showcase/takeaway-cart/index.wxs");
function np_4(){var nv_module={nv_exports:{}};function nv_cent2yuan(nv_value){return(Number)(nv_value / 100).nv_toFixed(2)};function nv_getPriceGap(nv_startFee,nv_allChoosedPrice){return(nv_cent2yuan(nv_startFee - nv_allChoosedPrice))};nv_module.nv_exports = ({nv_getPriceGap:nv_getPriceGap,nv_cent2yuan:nv_cent2yuan,});return nv_module.nv_exports;}

f_['./packages/takeaway-search/components/showcase/takeaway-detail/index.wxml']={};
f_['./packages/takeaway-search/components/showcase/takeaway-detail/index.wxml']['utils'] =f_['./packages/takeaway-search/components/showcase/takeaway-detail/index.wxs'] || nv_require("p_./packages/takeaway-search/components/showcase/takeaway-detail/index.wxs");
f_['./packages/takeaway-search/components/showcase/takeaway-detail/index.wxml']['utils']();

f_['./packages/takeaway-search/components/showcase/takeaway-detail/index.wxs'] = nv_require("p_./packages/takeaway-search/components/showcase/takeaway-detail/index.wxs");
function np_5(){var nv_module={nv_exports:{}};function nv_cent2yuan(nv_value){return(Number)(nv_value / 100).nv_toFixed(2)};function nv_getPriceGap(nv_startFee,nv_allChoosedPrice){return(nv_cent2yuan(nv_startFee - nv_allChoosedPrice))};nv_module.nv_exports = ({nv_getPriceGap:nv_getPriceGap,nv_cent2yuan:nv_cent2yuan,});return nv_module.nv_exports;}

f_['./packages/takeaway-search/components/takeaway-goods/index.wxml']={};
f_['./packages/takeaway-search/components/takeaway-goods/index.wxml']['utils'] =f_['./packages/takeaway-search/components/takeaway-goods/index.wxs'] || nv_require("p_./packages/takeaway-search/components/takeaway-goods/index.wxs");
f_['./packages/takeaway-search/components/takeaway-goods/index.wxml']['utils']();

f_['./packages/takeaway-search/components/takeaway-goods/index.wxs'] = nv_require("p_./packages/takeaway-search/components/takeaway-goods/index.wxs");
function np_6(){var nv_module={nv_exports:{}};function nv_cent2yuan(nv_value){return(Number)(nv_value / 100).nv_toFixed(2)};function nv_getPriceGap(nv_startFee,nv_allChoosedPrice){return(nv_cent2yuan(nv_startFee - nv_allChoosedPrice))};nv_module.nv_exports = ({nv_getPriceGap:nv_getPriceGap,nv_cent2yuan:nv_cent2yuan,});return nv_module.nv_exports;}

var x=['./packages/takeaway-search/@vant/weapp/dist/cell/index.wxml','./packages/takeaway-search/@vant/weapp/dist/field/index.wxml','./textarea.wxml','./input.wxml','./packages/takeaway-search/@vant/weapp/dist/field/input.wxml','./packages/takeaway-search/@vant/weapp/dist/field/textarea.wxml','./packages/takeaway-search/@vant/weapp/dist/search/index.wxml','./packages/takeaway-search/@vant/weapp/dist/tag/index.wxml','./packages/takeaway-search/components/showcase/components/input-number/index.wxml','./packages/takeaway-search/components/showcase/takeaway-bottom/index.wxml','./packages/takeaway-search/components/showcase/takeaway-cart/index.wxml','./packages/takeaway-search/components/showcase/takeaway-detail/index.wxml','./packages/takeaway-search/components/takeaway-goods/index.wxml','./packages/takeaway-search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_1()
var oB=_mz(z,'view',['bind:tap',0,'class',1,'hoverClass',1,'hoverStayTime',2,'style',3],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'a',['class',6,'customClass',1,'name',2],[],e,s,gg)
_(xC,fE)
}
else{xC.wxVkey=2
var cF=_n('slot')
_rz(z,cF,'name',10,e,s,gg)
_(xC,cF)
}
var hG=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,13,e,s,gg)){oH.wxVkey=1
}
else{oH.wxVkey=2
var oJ=_n('slot')
_rz(z,oJ,'name',15,e,s,gg)
_(oH,oJ)
}
var cI=_v()
_(hG,cI)
if(_oz(z,16,e,s,gg)){cI.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',17,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,18,e,s,gg)){aL.wxVkey=1
var tM=_n('slot')
_rz(z,tM,'name',19,e,s,gg)
_(aL,tM)
}
else if(_oz(z,20,e,s,gg)){aL.wxVkey=2
}
aL.wxXCkey=1
_(cI,lK)
}
oH.wxXCkey=1
cI.wxXCkey=1
_(oB,hG)
var eN=_n('view')
_rz(z,eN,'class',21,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,22,e,s,gg)){bO.wxVkey=1
}
else{bO.wxVkey=2
var oP=_n('slot')
_(bO,oP)
}
bO.wxXCkey=1
_(oB,eN)
var oD=_v()
_(oB,oD)
if(_oz(z,24,e,s,gg)){oD.wxVkey=1
var xQ=_mz(z,'a',['class',25,'customClass',1,'name',2],[],e,s,gg)
_(oD,xQ)
}
else{oD.wxVkey=2
var oR=_n('slot')
_rz(z,oR,'name',29,e,s,gg)
_(oD,oR)
}
var fS=_n('slot')
_rz(z,fS,'name',30,e,s,gg)
_(oB,fS)
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
oD.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx38_2()
var hU=_mz(z,'van-cell',['arrowDirection',0,'border',1,'center',1,'clickable',2,'customClass',3,'customStyle',4,'icon',5,'isLink',6,'required',7,'size',8,'titleStyle',9,'titleWidth',10],[],e,s,gg)
var lY=_mz(z,'slot',['name',12,'slot',1],[],e,s,gg)
_(hU,lY)
var oV=_v()
_(hU,oV)
if(_oz(z,14,e,s,gg)){oV.wxVkey=1
}
else{oV.wxVkey=2
var aZ=_mz(z,'slot',['name',16,'slot',1],[],e,s,gg)
_(oV,aZ)
}
var t1=_n('view')
_rz(z,t1,'class',18,e,s,gg)
var o4=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var x5=_n('slot')
_rz(z,x5,'name',21,e,s,gg)
_(o4,x5)
_(t1,o4)
var e2=_v()
_(t1,e2)
if(_oz(z,22,e,s,gg)){e2.wxVkey=1
var o6=e_[x[1]].j
_ic(x[2],e_,x[1],e,s,e2,gg);
o6.pop()
}
else{e2.wxVkey=2
var f7=e_[x[1]].j
_ic(x[3],e_,x[1],e,s,e2,gg);
f7.pop()
}
var b3=_v()
_(t1,b3)
if(_oz(z,24,e,s,gg)){b3.wxVkey=1
var c8=_mz(z,'van-icon',['catch:touchstart',25,'class',1,'name',2],[],e,s,gg)
_(b3,c8)
}
var h9=_mz(z,'view',['bind:tap',28,'class',1],[],e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,30,e,s,gg)){o0.wxVkey=1
var cAB=_mz(z,'van-icon',['class',31,'customClass',1,'name',2],[],e,s,gg)
_(o0,cAB)
}
var oBB=_n('slot')
_rz(z,oBB,'name',34,e,s,gg)
_(h9,oBB)
var lCB=_n('slot')
_rz(z,lCB,'name',35,e,s,gg)
_(h9,lCB)
o0.wxXCkey=1
o0.wxXCkey=3
_(t1,h9)
var aDB=_n('slot')
_rz(z,aDB,'name',36,e,s,gg)
_(t1,aDB)
e2.wxXCkey=1
b3.wxXCkey=1
b3.wxXCkey=3
_(hU,t1)
var cW=_v()
_(hU,cW)
if(_oz(z,37,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(hU,oX)
if(_oz(z,38,e,s,gg)){oX.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
oX.wxXCkey=1
_(r,hU)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx38_3()
return r
}
e_[x[4]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx38_4()
return r
}
e_[x[5]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx38_5()
var oHB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oJB=_n('view')
_rz(z,oJB,'class',2,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,3,e,s,gg)){fKB.wxVkey=1
}
else{fKB.wxVkey=2
var cLB=_n('slot')
_rz(z,cLB,'name',5,e,s,gg)
_(fKB,cLB)
}
var hMB=_mz(z,'a',['bind:blur',6,'bind:change',1,'bind:clear',2,'bind:click-input',3,'bind:confirm',4,'bind:focus',5,'border',6,'class',7,'clearIcon',8,'clearTrigger',9,'clearable',10,'confirmType',11,'cursorSpacing',12,'customStyle',13,'disabled',14,'error',15,'focus',16,'inputAlign',17,'inputClass',18,'leftIcon',19,'maxlength',20,'placeholder',21,'placeholderStyle',22,'readonly',23,'rightIcon',24,'type',25,'value',26],[],e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,33,e,s,gg)){oNB.wxVkey=1
var oPB=_mz(z,'slot',['name',34,'slot',1],[],e,s,gg)
_(oNB,oPB)
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,36,e,s,gg)){cOB.wxVkey=1
var lQB=_mz(z,'slot',['name',37,'slot',1],[],e,s,gg)
_(cOB,lQB)
}
oNB.wxXCkey=1
cOB.wxXCkey=1
_(oJB,hMB)
fKB.wxXCkey=1
_(oHB,oJB)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,39,e,s,gg)){xIB.wxVkey=1
var aRB=_mz(z,'view',['class',40,'hoverClass',1,'hoverStayTime',2],[],e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,43,e,s,gg)){tSB.wxVkey=1
var eTB=_n('slot')
_rz(z,eTB,'name',44,e,s,gg)
_(tSB,eTB)
}
else{tSB.wxVkey=2
}
tSB.wxXCkey=1
_(xIB,aRB)
}
xIB.wxXCkey=1
_(r,oHB)
return r
}
e_[x[6]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx38_6()
var oVB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oXB=_n('slot')
_(oVB,oXB)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,2,e,s,gg)){xWB.wxVkey=1
var fYB=_mz(z,'a',['bind:click',3,'customClass',1,'name',2],[],e,s,gg)
_(xWB,fYB)
}
xWB.wxXCkey=1
xWB.wxXCkey=3
_(r,oVB)
return r
}
e_[x[7]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx38_7()
var h1B=_n('view')
_rz(z,h1B,'class',0,e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,1,e,s,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(h1B,c3B)
if(_oz(z,2,e,s,gg)){c3B.wxVkey=1
}
var o4B=_v()
_(h1B,o4B)
if(_oz(z,3,e,s,gg)){o4B.wxVkey=1
}
o2B.wxXCkey=1
c3B.wxXCkey=1
o4B.wxXCkey=1
_(r,h1B)
return r
}
e_[x[8]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx38_8()
var a6B=_n('view')
_rz(z,a6B,'class',0,e,s,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,1,e,s,gg)){t7B.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){t7B.wxVkey=2
}
else{t7B.wxVkey=3
var e8B=_mz(z,'a',['bind:next',4,'scene',1],[],e,s,gg)
_(t7B,e8B)
}
t7B.wxXCkey=1
t7B.wxXCkey=3
_(r,a6B)
return r
}
e_[x[9]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
d_[x[10]]["cart-row"]=function(e,s,r,gg){
var z=gz$gwx38_9()
var b=x[10]+':cart-row'
r.wxVkey=b
gg.f=$gdc(f_["./packages/takeaway-search/components/showcase/takeaway-cart/index.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',6,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
}
var oD=_mz(z,'a',['bind:change',8,'class',1,'data-alias',2,'data-sku-id',3,'max',4,'min',5,'value',6],[],e,s,gg)
_(oB,oD)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m8=function(e,s,r,gg){
var z=gz$gwx38_9()
var o0B=_v()
_(r,o0B)
var xAC=function(fCC,oBC,cDC,gg){
var oFC=_v()
_(cDC,oFC)
if(_oz(z,2,fCC,oBC,gg)){oFC.wxVkey=1
var cGC=_v()
_(oFC,cGC)
var oHC=_oz(z,4,fCC,oBC,gg)
var lIC=_gd(x[10],oHC,e_,d_)
if(lIC){
var aJC=_1z(z,3,fCC,oBC,gg) || {}
var cur_globalf=gg.f
cGC.wxXCkey=3
lIC(aJC,aJC,cGC,gg)
gg.f=cur_globalf
}
else _w(oHC,x[10],1,567)
}
oFC.wxXCkey=1
return cDC
}
o0B.wxXCkey=2
_2z(z,0,xAC,e,s,gg,o0B,'item','index','index')
return r
}
e_[x[10]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx38_10()
var eLC=_mz(z,'a',['bind:close',0,'show',1],[],e,s,gg)
var bMC=_n('view')
_rz(z,bMC,'class',2,e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,3,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(bMC,xOC)
if(_oz(z,4,e,s,gg)){xOC.wxVkey=1
var fQC=_n('view')
_rz(z,fQC,'class',5,e,s,gg)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,6,e,s,gg)){cRC.wxVkey=1
var oTC=_mz(z,'b',['class',7,'plain',1,'type',2],[],e,s,gg)
_(cRC,oTC)
}
else{cRC.wxVkey=2
var cUC=_mz(z,'b',['class',11,'plain',1,'type',2],[],e,s,gg)
_(cRC,cUC)
}
var hSC=_v()
_(fQC,hSC)
if(_oz(z,14,e,s,gg)){hSC.wxVkey=1
var oVC=_mz(z,'b',['class',15,'plain',1,'type',2],[],e,s,gg)
_(hSC,oVC)
}
cRC.wxXCkey=1
cRC.wxXCkey=3
cRC.wxXCkey=3
hSC.wxXCkey=1
hSC.wxXCkey=3
_(xOC,fQC)
}
var oPC=_v()
_(bMC,oPC)
if(_oz(z,18,e,s,gg)){oPC.wxVkey=1
}
var lWC=_mz(z,'c',['bind:change',19,'bind:overlimit',1,'class',2,'disabled',3,'isMinusShow',4,'isValueShow',5,'max',6,'min',7,'value',8],[],e,s,gg)
_(bMC,lWC)
oNC.wxXCkey=1
xOC.wxXCkey=1
xOC.wxXCkey=3
oPC.wxXCkey=1
_(eLC,bMC)
_(r,eLC)
return r
}
e_[x[11]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx38_11()
var tYC=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var eZC=_n('view')
_rz(z,eZC,'class',2,e,s,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,3,e,s,gg)){b1C.wxVkey=1
var c6C=_n('view')
_rz(z,c6C,'class',4,e,s,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,5,e,s,gg)){h7C.wxVkey=1
var c9C=_mz(z,'a',['class',6,'plain',1,'type',2],[],e,s,gg)
_(h7C,c9C)
}
else{h7C.wxVkey=2
var o0C=_mz(z,'a',['class',10,'plain',1,'type',2],[],e,s,gg)
_(h7C,o0C)
}
var o8C=_v()
_(c6C,o8C)
if(_oz(z,13,e,s,gg)){o8C.wxVkey=1
var lAD=_mz(z,'a',['class',14,'plain',1,'type',2],[],e,s,gg)
_(o8C,lAD)
}
h7C.wxXCkey=1
h7C.wxXCkey=3
h7C.wxXCkey=3
o8C.wxXCkey=1
o8C.wxXCkey=3
_(b1C,c6C)
}
var o2C=_v()
_(eZC,o2C)
if(_oz(z,17,e,s,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(eZC,x3C)
if(_oz(z,18,e,s,gg)){x3C.wxVkey=1
}
var o4C=_v()
_(eZC,o4C)
if(_oz(z,19,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(eZC,f5C)
if(_oz(z,20,e,s,gg)){f5C.wxVkey=1
}
b1C.wxXCkey=1
b1C.wxXCkey=3
o2C.wxXCkey=1
x3C.wxXCkey=1
o4C.wxXCkey=1
f5C.wxXCkey=1
_(tYC,eZC)
var aBD=_mz(z,'b',['bind:change',21,'bind:overlimit',1,'class',2,'disabled',3,'isMinusShow',4,'isValueShow',5,'max',6,'min',7,'value',8],[],e,s,gg)
_(tYC,aBD)
_(r,tYC)
return r
}
e_[x[12]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx38_12()
var eDD=_n('view')
_rz(z,eDD,'class',0,e,s,gg)
var oFD=_mz(z,'e',['bind:search',1,'placeholder',1,'showAction',2],[],e,s,gg)
_(eDD,oFD)
var xGD=_v()
_(eDD,xGD)
var oHD=function(cJD,fID,hKD,gg){
var cMD=_mz(z,'a',['bind:change',6,'bind:overlimit',1,'bind:preview',2,'choosedGoods',3,'class',4,'goodsInfo',5],[],cJD,fID,gg)
_(hKD,cMD)
return hKD
}
xGD.wxXCkey=4
_2z(z,4,oHD,e,s,gg,xGD,'item','index','{{ item.goods.id }}')
var bED=_v()
_(eDD,bED)
if(_oz(z,12,e,s,gg)){bED.wxVkey=1
}
var oND=_mz(z,'b',['bind:change',13,'bind:close-preview',1,'bind:overlimit',2,'choosedGoods',3,'goodsInfo',4,'show',5],[],e,s,gg)
_(eDD,oND)
var lOD=_mz(z,'c',['alias',19,'allChoosedNum',1,'allChoosedPrice',2,'bind:order',3,'bind:toggleCart',4,'class',5,'iphonexClass',6,'startFee',7,'takeoutCartData',8],[],e,s,gg)
_(eDD,lOD)
var aPD=_mz(z,'d',['bind:change',28,'bind:clear',1,'bind:toggle',2,'iphonexClass',3,'showTakeoutCart',4,'takeoutCartData',5],[],e,s,gg)
_(eDD,aPD)
var tQD=_mz(z,'f',['bind:buy',34,'bind:sku-close',1,'buyText',2,'goods',3,'hideStock',4,'resetStepperOnHide',5,'show',6,'showAddCartBtn',7,'sku',8,'themeClass',9],[],e,s,gg)
_(eDD,tQD)
bED.wxXCkey=1
_(r,eDD)
return r
}
e_[x[13]]={f:m11,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
return root;
}
}
}
	__wxAppCode__['packages/takeaway-search/@vant/weapp/dist/cell/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/takeaway-search/@vant/weapp/dist/cell/index.wxml'] = [$gwx38, './packages/takeaway-search/@vant/weapp/dist/cell/index.wxml'];else __wxAppCode__['packages/takeaway-search/@vant/weapp/dist/cell/index.wxml'] = $gwx38( './packages/takeaway-search/@vant/weapp/dist/cell/index.wxml' );
		__wxAppCode__['packages/takeaway-search/@vant/weapp/dist/field/index.json'] = {"component":true,"usingComponents":{"van-cell":"../cell/index","van-icon":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"van-icon":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/takeaway-search/@vant/weapp/dist/field/index.wxml'] = [$gwx38, './packages/takeaway-search/@vant/weapp/dist/field/index.wxml'];else __wxAppCode__['packages/takeaway-search/@vant/weapp/dist/field/index.wxml'] = $gwx38( './packages/takeaway-search/@vant/weapp/dist/field/index.wxml' );
		__wxAppCode__['packages/takeaway-search/@vant/weapp/dist/search/index.json'] = {"component":true,"usingComponents":{"a":"../field/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/takeaway-search/@vant/weapp/dist/search/index.wxml'] = [$gwx38, './packages/takeaway-search/@vant/weapp/dist/search/index.wxml'];else __wxAppCode__['packages/takeaway-search/@vant/weapp/dist/search/index.wxml'] = $gwx38( './packages/takeaway-search/@vant/weapp/dist/search/index.wxml' );
		__wxAppCode__['packages/takeaway-search/@vant/weapp/dist/tag/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/takeaway-search/@vant/weapp/dist/tag/index.wxml'] = [$gwx38, './packages/takeaway-search/@vant/weapp/dist/tag/index.wxml'];else __wxAppCode__['packages/takeaway-search/@vant/weapp/dist/tag/index.wxml'] = $gwx38( './packages/takeaway-search/@vant/weapp/dist/tag/index.wxml' );
		__wxAppCode__['packages/takeaway-search/components/showcase/components/input-number/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/takeaway-search/components/showcase/components/input-number/index.wxml'] = [$gwx38, './packages/takeaway-search/components/showcase/components/input-number/index.wxml'];else __wxAppCode__['packages/takeaway-search/components/showcase/components/input-number/index.wxml'] = $gwx38( './packages/takeaway-search/components/showcase/components/input-number/index.wxml' );
		__wxAppCode__['packages/takeaway-search/components/showcase/takeaway-bottom/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/takeaway-search/components/showcase/takeaway-bottom/index.wxml'] = [$gwx38, './packages/takeaway-search/components/showcase/takeaway-bottom/index.wxml'];else __wxAppCode__['packages/takeaway-search/components/showcase/takeaway-bottom/index.wxml'] = $gwx38( './packages/takeaway-search/components/showcase/takeaway-bottom/index.wxml' );
		__wxAppCode__['packages/takeaway-search/components/showcase/takeaway-cart/index.json'] = {"component":true,"usingComponents":{"a":"../components/input-number/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/takeaway-search/components/showcase/takeaway-cart/index.wxml'] = [$gwx38, './packages/takeaway-search/components/showcase/takeaway-cart/index.wxml'];else __wxAppCode__['packages/takeaway-search/components/showcase/takeaway-cart/index.wxml'] = $gwx38( './packages/takeaway-search/components/showcase/takeaway-cart/index.wxml' );
		__wxAppCode__['packages/takeaway-search/components/showcase/takeaway-detail/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"../../../@vant/weapp/dist/tag/index","c":"../components/input-number/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/takeaway-search/components/showcase/takeaway-detail/index.wxml'] = [$gwx38, './packages/takeaway-search/components/showcase/takeaway-detail/index.wxml'];else __wxAppCode__['packages/takeaway-search/components/showcase/takeaway-detail/index.wxml'] = $gwx38( './packages/takeaway-search/components/showcase/takeaway-detail/index.wxml' );
		__wxAppCode__['packages/takeaway-search/components/takeaway-goods/index.json'] = {"component":true,"usingComponents":{"a":"../../@vant/weapp/dist/tag/index","b":"../showcase/components/input-number/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/takeaway-search/components/takeaway-goods/index.wxml'] = [$gwx38, './packages/takeaway-search/components/takeaway-goods/index.wxml'];else __wxAppCode__['packages/takeaway-search/components/takeaway-goods/index.wxml'] = $gwx38( './packages/takeaway-search/components/takeaway-goods/index.wxml' );
		__wxAppCode__['packages/takeaway-search/index.json'] = {"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{"a":"./components/takeaway-goods/index","b":"./components/showcase/takeaway-detail/index","c":"./components/showcase/takeaway-bottom/index","d":"./components/showcase/takeaway-cart/index","e":"./@vant/weapp/dist/search/index","f":"../async-main/common/components/base-sku/index","_":"../../components/_/index"},"componentPlaceholder":{"f":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/takeaway-search/index.wxml'] = [$gwx38, './packages/takeaway-search/index.wxml'];else __wxAppCode__['packages/takeaway-search/index.wxml'] = $gwx38( './packages/takeaway-search/index.wxml' );
	
	define("packages/takeaway-search/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[1895],exports.modules={"8I0I":function(t,s,e){e.d(s,"d",function(){return S}),e.d(s,"a",function(){return c}),e.d(s,"c",function(){return l}),e.d(s,"b",function(){return T});var a=e("Fcif"),o=e("a1Mm"),i=e("Hhx2"),r=getApp(),d=r.request,h=0,n=7,u=r.globalData.isRetailApp?n:h,c={showToast(){var t={};t=1===arguments.length&&"object"==typeof(arguments.length<=0?void 0:arguments[0])?arguments.length<=0?void 0:arguments[0]:{title:arguments.length<=0?void 0:arguments[0],icon:arguments.length<=1?void 0:arguments[1],duration:arguments.length<=2?void 0:arguments[2]},wx.showToast({title:null==t.title?"加载中":t.title,icon:null==t.icon?"none":t.icon,duration:null==t.duration?3e3:t.duration})},hideToast(){wx.hideToast()},hideLoading(){wx.hideToast()},showLoading(t){this.showToast(Object(a.a)({icon:"loading",duration:1e5},t))},fetchGoodsList(t,s){this.showLoading();var{tagIds:e,goodsList:a}=this.data,{page:r,pageSize:h}=this;d({path:"/wscshop/showcase/takeaway/search.json",method:"POST",data:{page:r,pageSize:h,keyword:t,tagIds:e,shopType:u}}).then(t=>{var e=t.map(t=>{var{goods:s,marketing:e,spu:a,processProcedure:r}=t;return s.imageUrl||(s.imageUrl="/upload_files/no_pic.png"),s.picture=s.picUrl=Object(o.a)(s.imageUrl,"!300x300.jpg"),s.bigPicUrl=Object(o.a)(s.imageUrl,"!750x0.jpg"),e&&e.activities[0]&&e.activities[0].spu?(s.sku=Object(i.a)(e.activities[0].spu),s.activity=e.activities[0]):s.sku=Object(i.a)(a),s.price=s.sku.minPrice,s.processProcedure=r,t}),r=[];s?(r=e,this.UPDATE_FINISHED(!1)):r=a.concat(e),e.length<10&&this.UPDATE_FINISHED(!0),this.UPDATE_GOODS_LIST({goodsList:r}),this.hideLoading()}).catch(t=>{this.showToast(t.msg)})},updateCurrentActiveGoods(t){var{goods:s,showPreview:e}=t;this.UPDATE_CURRENT_ACTIVE_GOODS({goods:s}),e&&this.UPDATE_PREVIEW_GOODS(!0)},updateSkuData(t){var{alias:s,num:e}=t,{currentActiveGoods:a}=this.data,{sku:o}=a,i=o.noneSku&&(!o.messages||!o.messages.length);a.noneSku=o.noneSku,a.stockNum=o.stockNum,i?(a.num=e,a.skuId="empty",this.UPDATE_CURRENT_ACTIVE_GOODS({goods:a}),this.UPDATE_GOODS_TO_CART({alias:s,skuId:"empty",num:e})):(this.UPDATE_CURRENT_ACTIVE_GOODS({goods:a}),this.UPDATE_SHOW_SKU_STATUS(!0)),i&&this.UPDATE_CHOOSED_GOODS({alias:s})},multiSkuGoodsToCart(t){var{skuId:s,num:e}=t,{currentActiveGoods:o}=this.data,i=o.alias;o=Object(a.a)({},o,t),this.UPDATE_CURRENT_ACTIVE_GOODS({goods:o}),this.UPDATE_GOODS_TO_CART({alias:i,skuId:s,num:e,hasSku:!0}),this.UPDATE_CHOOSED_GOODS({alias:i,skuId:s}),this.UPDATE_SHOW_SKU_STATUS(!1)}},l={INIT_STARTFEE(t){this.setYZData({startfee:t.startfee})},INIT_TAGLIST_IDS(t){this.setYZData({tagIds:t.ids})},MERGE_GOODS_TO_CART(t){this.setYZData({cartGoods:t.goodsList}),this.allChoosedNumGetter(),this.allChoosedPriceGetter()},UPDATE_FINISHED(t){this.setYZData({finished:t})},UPDATE_GOODS_LIST(t){this.setYZData({goodsList:t.goodsList,searched:!0})},UPDATE_CURRENT_ACTIVE_GOODS(t){this.setYZData({currentActiveGoods:t.goods}),this.currentActiveSkuGetter()},UPDATE_PREVIEW_GOODS(t){this.setYZData({showGoodsPreview:t})},UPDATE_GOODS_TO_CART(t){var{cartGoods:s,newCartGoods:e,currentActiveGoods:a}=this.data,{skuId:o,alias:i,num:r,hasSku:d}=t,h=JSON.parse(JSON.stringify(s)),n=JSON.parse(JSON.stringify(e)),u=h.findIndex(t=>t.skuId===o&&t.alias===i);if(-1!==u){if(d){var c;h[u].num+=r;for(var l=h[u].sku.list,T=0;T<l.length;T++)o===l[T].id&&(c=l[T].stockNum);if(h[u].num>c)return this.showToast("数量超出范围")}else h[u].num=r;}else h.push(JSON.parse(JSON.stringify(a)));var S=n.findIndex(t=>t.skuId===o&&t.alias===i);-1!==S?d?n[S].num+=r:n[S].num=r:n.push(JSON.parse(JSON.stringify(a))),this.setYZData({cartGoods:h,newCartGoods:n})},UPDATE_CHOOSED_GOODS(t){var{alias:s,skuId:e,isCart:a}=t,{currentActiveGoods:o,cartGoods:i}=this.data,r=this.data.choosedGoods[s];if(a)r.num=i.reduce((t,e)=>e.alias===s?t+e.num:t,0);else if(r&&!r.noneSku){for(var d,h=i.find(t=>t.skuId===e&&t.alias===s),n=h.sku.list,u=0;u<n.length;u++)e===n[u].id&&(d=n[u].stockNum);if(h.num===d)return;r=Object.assign({},o,{num:r.num+o.num})}else r=o;this.setYZData({choosedGoods:Object.assign({},this.data.choosedGoods,{[s]:JSON.parse(JSON.stringify(r))})}),this.allChoosedNumGetter(),this.allChoosedPriceGetter()},UPDATE_SHOW_SKU_STATUS(t){this.setYZData({showTakeAwaySku:t})},UPDATE_SHOW_CART_STATUS(t){this.setYZData({showCart:t})},CLEAR_CART_GOODS(){var{choosedGoods:t}=this.data;Object.keys(t).forEach(s=>{t[s].num=0}),this.setYZData({cartGoods:[],showCart:!1,choosedGoods:t}),this.allChoosedNumGetter(),this.allChoosedPriceGetter()}},T={currentActiveSkuGetter(){var{currentActiveGoods:t}=this.data,s={};t.goods&&(s=t.goods.sku||{}),this.setYZData({currentActiveSku:s})},allChoosedNumGetter(){var{cartGoods:t}=this.data,s=t.reduce((t,s)=>t+s.num,0);this.setYZData({allChoosedNum:s})},allChoosedPriceGetter(){var{cartGoods:t}=this.data,s=t.reduce((t,s)=>t+s.price*s.num,0);this.setYZData({allChoosedPrice:s})}},S={goodsList:[],searched:!1,finished:!1,startfee:"",tagIds:[],currentActiveGoods:{},cartGoods:[],newCartGoods:[],choosedGoods:{},showGoodsPreview:!1,showCart:!1,showTakeAwaySku:!1,currentActiveSku:{},allChoosedNum:0,allChoosedPrice:0}}}; 
 			}); 
		__wxRoute = 'packages/takeaway-search/@vant/weapp/dist/cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/takeaway-search/@vant/weapp/dist/cell/index.js';	define("packages/takeaway-search/@vant/weapp/dist/cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("tH8Z",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{tH8Z:function(e,l,i){i.r(l);var t=i("GYYO"),r=i("py6f");Object(r.a)({classes:["title-class","label-class","value-class","right-icon-class","hover-class"],mixins:[t.a],props:{title:null,value:null,icon:String,size:String,label:String,center:Boolean,isLink:Boolean,required:Boolean,clickable:Boolean,titleWidth:String,customStyle:String,arrowDirection:String,useLabelSlot:Boolean,border:{type:Boolean,value:!0},titleStyle:String},methods:{onClick(e){this.$emit("click",e.detail),this.jumpLink()}}})}})); 
 			}); 	require("packages/takeaway-search/@vant/weapp/dist/cell/index.js");
 		__wxRoute = 'packages/takeaway-search/@vant/weapp/dist/field/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/takeaway-search/@vant/weapp/dist/field/index.js';	define("packages/takeaway-search/@vant/weapp/dist/field/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KF13",Object.assign({},require("~/v.js").modules,{KF13:function(e,a,t){t.r(a);var i=t("6MKc"),l=t("py6f"),s={value:{type:String,observer(e){e!==this.value&&(this.setData({innerValue:e}),this.value=e)}},placeholder:String,placeholderStyle:String,placeholderClass:String,disabled:Boolean,maxlength:{type:Number,value:-1},cursorSpacing:{type:Number,value:50},autoFocus:Boolean,focus:Boolean,cursor:{type:Number,value:-1},selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1},adjustPosition:{type:Boolean,value:!0},holdKeyboard:Boolean},r={type:{type:String,value:"text"},password:Boolean,confirmType:String,confirmHold:Boolean,alwaysEmbed:Boolean},o={autoHeight:Boolean,fixed:Boolean,showConfirmBar:{type:Boolean,value:!0},disableDefaultPadding:{type:Boolean,value:!0}};Object(l.a)({field:!0,classes:["input-class","right-icon-class","label-class"],props:Object.assign(Object.assign(Object.assign(Object.assign({},s),r),o),{size:String,icon:String,label:String,error:Boolean,center:Boolean,isLink:Boolean,leftIcon:String,rightIcon:String,autosize:null,required:Boolean,iconClass:String,clickable:Boolean,inputAlign:String,customStyle:String,errorMessage:String,arrowDirection:String,showWordLimit:Boolean,errorMessageAlign:String,readonly:{type:Boolean,observer:"setShowClear"},clearable:{type:Boolean,observer:"setShowClear"},clearTrigger:{type:String,value:"focus"},border:{type:Boolean,value:!0},titleWidth:{type:String,value:"6.2em"},clearIcon:{type:String,value:"clear"},extraEventParams:{type:Boolean,value:!1}}),data:{focused:!1,innerValue:"",showClear:!1},created(){this.value=this.data.value,this.setData({innerValue:this.value})},methods:{formatValue(e){var{maxlength:a}=this.data;return-1!==a&&e.length>a?e.slice(0,a):e},onInput(e){var{value:a=""}=e.detail||{},t=this.formatValue(a);return this.value=t,this.setShowClear(),this.emitChange(Object.assign(Object.assign({},e.detail),{value:t}))},onFocus(e){this.focused=!0,this.setShowClear(),this.$emit("focus",e.detail)},onBlur(e){this.focused=!1,this.setShowClear(),this.$emit("blur",e.detail)},onClickIcon(){this.$emit("click-icon")},onClickInput(e){this.$emit("click-input",e.detail)},onClear(){this.setData({innerValue:""}),this.value="",this.setShowClear(),Object(i.k)(()=>{this.emitChange({value:""}),this.$emit("clear","")})},onConfirm(e){var{value:a=""}=e.detail||{};this.value=a,this.setShowClear(),this.$emit("confirm",a)},setValue(e){this.value=e,this.setShowClear(),""===e&&this.setData({innerValue:""}),this.emitChange({value:e})},onLineChange(e){this.$emit("linechange",e.detail)},onKeyboardHeightChange(e){this.$emit("keyboardheightchange",e.detail)},emitChange(e){var a,{extraEventParams:t}=this.data;this.setData({value:e.value});var i=t?Object.assign(Object.assign({},e),{callback:e=>{a=e}}):e.value;return this.$emit("input",i),this.$emit("change",i),a},setShowClear(){var{clearable:e,readonly:a,clearTrigger:t}=this.data,{focused:i,value:l}=this,s=!1;e&&!a&&(s=!!l&&("always"===t||"focus"===t&&i));this.setData({showClear:s})},noop(){}}})}})); 
 			}); 	require("packages/takeaway-search/@vant/weapp/dist/field/index.js");
 		__wxRoute = 'packages/takeaway-search/@vant/weapp/dist/search/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/takeaway-search/@vant/weapp/dist/search/index.js';	define("packages/takeaway-search/@vant/weapp/dist/search/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("k83E",Object.assign({},require("~/v.js").modules,{k83E:function(e,t,a){a.r(t);var l=a("py6f"),i=a("ECkf");Object(l.a)({field:!0,classes:["field-class","input-class","cancel-class"],props:{value:{type:String,value:""},label:String,focus:Boolean,error:Boolean,disabled:Boolean,readonly:Boolean,inputAlign:String,showAction:Boolean,useActionSlot:Boolean,useLeftIconSlot:Boolean,useRightIconSlot:Boolean,leftIcon:{type:String,value:"search"},rightIcon:String,placeholder:String,placeholderStyle:String,actionText:{type:String,value:"取消"},background:{type:String,value:"#ffffff"},maxlength:{type:Number,value:-1},shape:{type:String,value:"square"},clearable:{type:Boolean,value:!0},clearTrigger:{type:String,value:"focus"},clearIcon:{type:String,value:"clear"},cursorSpacing:{type:Number,value:0}},methods:{onChange(e){Object(i.d)()&&this.setData({value:e.detail}),this.$emit("change",e.detail)},onCancel(){setTimeout(()=>{Object(i.d)()&&this.setData({value:""}),this.$emit("cancel"),this.$emit("change","")},200)},onSearch(e){this.$emit("search",e.detail)},onFocus(e){this.$emit("focus",e.detail)},onBlur(e){this.$emit("blur",e.detail)},onClear(e){this.$emit("clear",e.detail)},onClickInput(e){this.$emit("click-input",e.detail)}}})}})); 
 			}); 	require("packages/takeaway-search/@vant/weapp/dist/search/index.js");
 		__wxRoute = 'packages/takeaway-search/@vant/weapp/dist/tag/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/takeaway-search/@vant/weapp/dist/tag/index.js';	define("packages/takeaway-search/@vant/weapp/dist/tag/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4GOl",Object.assign({},require("~/v.js").modules,{"4GOl":function(e,o,r){r.r(o);var t=r("py6f");Object(t.a)({props:{size:String,mark:Boolean,color:String,plain:Boolean,round:Boolean,textColor:String,type:{type:String,value:"default"},closeable:Boolean},methods:{onClose(){this.$emit("close")}}})}})); 
 			}); 	require("packages/takeaway-search/@vant/weapp/dist/tag/index.js");
 		__wxRoute = 'packages/takeaway-search/components/showcase/components/input-number/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/takeaway-search/components/showcase/components/input-number/index.js';	define("packages/takeaway-search/components/showcase/components/input-number/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("EEvd",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{EEvd:function(e,a,u){u.r(a);var t=u("rqVN");Object(t.b)({properties:{step:{type:Number,value:1},min:{type:Number,value:1},max:{type:Number,value:Number.MAX_VALUE},value:{type:Number,value:1},isValueShow:{type:Boolean,value:!0},isAddShow:{type:Boolean,value:!0},isMinusShow:{type:Boolean,value:!0},disabled:{type:Boolean,value:!1}},methods:{handleNumChange(e,a){var{step:u,min:t,max:s}=this.data,i=this.data.value;"minus"===a?i-=u:"plus"===a&&(i+=u),i<t||i>s?this.triggerEvent("overlimit",{value:i,type:a}):this.triggerEvent("change",{value:i,type:a})},minusNum(e){this.handleNumChange(e,"minus")},addNum(e){this.data.disabled||this.handleNumChange(e,"plus")}}})}})); 
 			}); 	require("packages/takeaway-search/components/showcase/components/input-number/index.js");
 		__wxRoute = 'packages/takeaway-search/components/showcase/takeaway-bottom/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/takeaway-search/components/showcase/takeaway-bottom/index.js';	define("packages/takeaway-search/components/showcase/takeaway-bottom/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5LlC",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"5LlC":function(e,t,a){a.r(t);var s=a("Fcif"),i=a("rqVN"),r=a("jA1y"),o=a("zMoS"),d=getApp();Object(i.b)({properties:{alias:String,startFee:{type:Number,value:0},allChoosedNum:{type:Number,value:0},allChoosedPrice:{type:Number,value:0},takeoutCartData:{type:Array,value:[]}},externalClasses:["iphonex-class"],methods:{showTakeoutCartAction(){var e=this.data.takeoutCartData.some(e=>e.num>0);this.data.takeoutCartData.length&&e&&this.triggerEvent("toggleCart",!0)},goToPay(){var e=[];this.data.takeoutCartData.forEach(t=>{if(t.num>0){var a="empty"===t.skuId?t.sku.collectionId:t.skuId;e.push({activityAlias:"",activityId:0,activityType:0,message:t.message,num:t.num,price:t.price,skuId:a,goodsId:t.id,kdtId:d.getKdtId(),bizTracePointExt:""})}});var t=this.generateBuyOrderData(e);this.postBookKey(t).then(e=>{var{bookKey:t}=e;wx.navigateTo({url:"/packages/order/index?orderFrom=cart&bookKey="+t})}).catch(e=>{"string"==typeof e?wx.showToast({icon:"none",title:e}):wx.showToast({icon:"none",title:e.message})})},postBookKey(e,t){void 0===t&&(t="POST");return Object(r.c)({path:"/wsctrade/order/book.json",data:e,method:t,config:{}})},generateBuyOrderData(e){var t={canyinChannel:1,canyinIds:[]},a=[],i=[],r=[],n=[{kdtId:d.getKdtId(),storeId:d.getOfflineId()||0}];return e.forEach(e=>{var n="empty"===e.skuId?e.sku.collectionId:e.skuId,c={kdtId:d.getKdtId(),goodsId:e.goodsId,skuId:n,propertyIds:e.propertyIds||[],activityId:e.activityId||0,activityType:+e.activityType||0},u=Object(o.a)(e,"bizExtension.cartBizMark.tpps"),p=Object(s.a)({},c,{storeId:e.storeId||0,price:e.payPrice||0,num:e.num,itemMessage:JSON.stringify(e.message||{}),extensions:{tpps:u},isSevenDayUnconditionalReturn:e.isSevenDayUnconditionalReturn||!1});e.deliverTime&&(p.deliverTime=e.deliverTime);var I=Object(s.a)({},c),y=Object(s.a)({},c,{activityAlias:e.activityAlias||""});a.push(p),i.push(I),r.push(y),e.canyinId&&t.canyinIds.push(e.canyinId),(e.ingredientInfoList||[]).forEach(t=>{a.push({kdtId:t.kdtId,goodsId:t.goodsId,skuId:t.skuId,num:e.num,price:t.price,extensions:{tpps:u}}),r.push({kdtId:t.kdtId,goodsId:t.goodsId,skuId:t.skuId})})}),{config:t,items:a,sellers:n,source:{itemSources:i,orderFrom:"cart"},ump:{activities:r}}}}})}})); 
 			}); 	require("packages/takeaway-search/components/showcase/takeaway-bottom/index.js");
 		__wxRoute = 'packages/takeaway-search/components/showcase/takeaway-cart/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/takeaway-search/components/showcase/takeaway-cart/index.js';	define("packages/takeaway-search/components/showcase/takeaway-cart/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("g7YX",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{g7YX:function(e,r,t){t.r(r);var a=t("rqVN");Object(a.b)({properties:{showTakeoutCart:{type:Boolean},takeoutCartData:{type:Array}},externalClasses:["iphonex-class"],methods:{onTakeoutCartMaskClick(){this.triggerEvent("toggle",!1)},onClearCart(){this.triggerEvent("clear")},handleGoodsNumChange(e){var{value:r}=e.detail,{alias:t,skuId:a}=e.currentTarget.dataset;this.triggerEvent("change",{num:r,alias:t,skuId:a})}}})}})); 
 			}); 	require("packages/takeaway-search/components/showcase/takeaway-cart/index.js");
 		__wxRoute = 'packages/takeaway-search/components/showcase/takeaway-detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/takeaway-search/components/showcase/takeaway-detail/index.js';	define("packages/takeaway-search/components/showcase/takeaway-detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("DIex",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{DIex:function(e,t,a){a.r(t);var o=a("Fcif"),s=a("rqVN");Object(s.b)({properties:{show:{type:Boolean},tagAlias:{type:String},tagId:{type:Number},goodsInfo:{type:Object},choosedGoods:{type:Object}},methods:{onClose(){this.triggerEvent("close-preview")},onChange(e){var{goodsInfo:t,tagAlias:a,tagId:s}=this.data;this.triggerEvent("change",Object(o.a)({},e.detail,{goods:t,tagAlias:a,tagId:s}))},onOverlimit(e){var{goodsInfo:t,tagAlias:a,tagId:s}=this.data;this.triggerEvent("overlimit",Object(o.a)({},e.detail,{goods:t,tagAlias:a,tagId:s}))}}})}})); 
 			}); 	require("packages/takeaway-search/components/showcase/takeaway-detail/index.js");
 		__wxRoute = 'packages/takeaway-search/components/takeaway-goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/takeaway-search/components/takeaway-goods/index.js';	define("packages/takeaway-search/components/takeaway-goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8lRe",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8lRe":function(t,a,e){e.r(a);var i=e("Fcif"),s=e("rqVN");Object(s.b)({properties:{tagAlias:{type:String},tagId:{type:Number},goodsInfo:{type:Object},choosedGoods:{type:Object,value:{}}},methods:{onTap(){var{goodsInfo:t,tagAlias:a,tagId:e}=this.data;this.triggerEvent("preview",{goods:t,tagAlias:a,tagId:e})},onChange(t){var{goodsInfo:a,tagAlias:e,tagId:s}=this.data;this.triggerEvent("change",Object(i.a)({},t.detail,{goods:a,tagAlias:e,tagId:s}))},onOverlimit(t){var{goodsInfo:a,tagAlias:e,tagId:s}=this.data;this.triggerEvent("overlimit",Object(i.a)({},t.detail,{goods:a,tagAlias:e,tagId:s}))}}})}})); 
 			}); 	require("packages/takeaway-search/components/takeaway-goods/index.js");
 		__wxRoute = 'packages/takeaway-search/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/takeaway-search/index.js';	define("packages/takeaway-search/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("dB7J",Object.assign({},require("./c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{EA6O:function(e,a,t){t.d(a,"a",function(){return r}),t.d(a,"b",function(){return o});var i=t("a1Mm"),s=t("Hhx2");function r(e){var{marketing:a,spu:t,processProcedure:r}=e,{goods:o}=e;return o.imageUrl||(o.imageUrl="/upload_files/no_pic.png"),o.picture=o.picUrl=Object(i.a)(o.imageUrl,"!300x300.jpg"),o.bigPicUrl=Object(i.a)(o.imageUrl,"!750x0.jpg"),a&&a.activities[0]&&a.activities[0].spu?(o.sku=Object(s.a)(a.activities[0].spu),o.activity=a.activities[0]):o.sku=Object(s.a)(t),o.price=o.sku.minPrice,{goods:o={alias:o.alias,id:o.id,title:o.title,picture:o.picture,sellPoint:o.sellPoint,totalStock:o.totalStock,picUrl:o.picUrl,sku:o.sku,activity:o.activity,price:o.price,bigPicUrl:o.bigPicUrl,processProcedure:r,hideStock:o.hideStock}}}function o(e,a){var t={};return Object.keys(e).forEach((i,s)=>{var{name:r}=a[s],o=e["message_"+s];r&&(t[r]=o)}),t}},dB7J:function(e,a,t){t.r(a);var i=t("Fcif"),s=t("qJXH"),r=t("zMoS"),o=t("EA6O"),d=t("8I0I"),l=getApp();Object(s.b)(Object(i.a)({page:1,pageSize:10,keyword:"",data:d.d,onLoad(e){this.init(e)},onReady(){var{title:e}=l.globalData.featurePageConfig;wx.setNavigationBarTitle({title:e})},onUnload(){l.globalData.takeaway=Object(i.a)({},l.globalData.takeaway,{cartGoods:this.data.newCartGoods})},onReachBottom(){this.data.finished||(this.page++,this.fetchGoodsList(this.keyword))},init(e){var{startfee:a}=e;if(this.INIT_STARTFEE({startfee:a}),l.globalData.takeaway){l.globalData.takeaway.needMerge=!0;var t=(l.globalData.takeaway.tagList||[]).map(e=>e.id);this.INIT_TAGLIST_IDS({ids:t}),this.MERGE_GOODS_TO_CART({goodsList:l.globalData.takeaway.cartGoods||[]})}},takeAwayThemeSearchHandler(e){this.page=1,this.keyword=e.detail,this.fetchGoodsList(e.detail,!0)},takeAwayThemePreviewGoodsHandler(e){var{goods:a,tagAlias:t}=e.detail;this.updateCurrentActiveGoods({goods:a,tagAlias:t,showPreview:!0})},takeAwayThemeGoodsChangeHandler(e){var{goods:a,type:t,value:i}=e.detail;this.updateCurrentActiveGoods({goods:a}),this.updateSkuData({alias:a.alias,type:t,num:i})},takeAwayThemeGoodsOverlimitHandler(e){var{goods:a,type:t}=e.detail,{choosedGoods:i}=this.data;if(this.updateCurrentActiveGoods({goods:a}),"minus"===t&&i[a.alias]&&!1===i[a.alias].noneSku)return this.showToast("多规格商品请到购物车中删除")},takeAwayThemeClosePreviewHandler(){this.UPDATE_PREVIEW_GOODS(!1)},takeAwayThemeToggleCartHandler(e){var a=e.detail;this.UPDATE_SHOW_CART_STATUS(a)},takeAwayThemeClearCartHandler(){this.CLEAR_CART_GOODS()},takeAwayThemeCartGoodsChangeHandler(e){var{num:a,alias:t,skuId:i}=e.detail;this.UPDATE_GOODS_TO_CART({num:a,alias:t,skuId:i}),this.UPDATE_CHOOSED_GOODS({alias:t,num:a,isCart:!0})},takeAwayThemeSkuClickHandler(e){var{messages:a,selectedSkuValues:t,selectedNum:i,selectedSkuComb:{id:s,stockNum:d,price:l}}=e.detail,{messages:c=[]}=Object(r.a)(this.data,"currentActiveGoods.sku",{});this.multiSkuGoodsToCart({skuId:s,stockNum:d,price:l,num:i,skuName:t.join(" "),message:Object(o.b)(a,c)})},takeAwayThemeOrderHanlder(){this.CLEAR_CART_GOODS()},takeAwayThemeSkuCloseHandler(){this.UPDATE_SHOW_SKU_STATUS(!1)}},d.a,d.c,d.b))}})); 
 			}); 	require("packages/takeaway-search/index.js");
 	
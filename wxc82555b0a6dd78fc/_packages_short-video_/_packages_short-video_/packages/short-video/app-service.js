/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx48=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx48:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx48 || [];
function gz$gwx48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_1)return __WXML_GLOBAL__.ops_cached.$gwx48_1
__WXML_GLOBAL__.ops_cached.$gwx48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickOverlay'])
Z([[7],[3,'closeOnClickOverlay']])
Z([3,'van-action-sheet custom-class'])
Z([[7],[3,'overlay']])
Z([3,'bottom'])
Z([[7],[3,'round']])
Z([[7],[3,'safeAreaInsetBottom']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([[7],[3,'title']])
Z([3,'onClose'])
Z([3,'van-action-sheet__close'])
Z([3,'cross'])
Z([[7],[3,'description']])
Z([[2,'&&'],[[7],[3,'actions']],[[6],[[7],[3,'actions']],[3,'length']]])
Z([[7],[3,'actions']])
Z([3,'index'])
Z([[7],[3,'appParameter']])
Z([3,'onContact'])
Z([3,'onError'])
Z([3,'onGetPhoneNumber'])
Z([3,'onGetUserInfo'])
Z([3,'onLaunchApp'])
Z([3,'onOpenSetting'])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'item']],[3,'disabled']],[[6],[[7],[3,'item']],[3,'loading']]],[1,''],[1,'onSelect']])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'action-sheet__item']],[[8],'disabled',[[2,'||'],[[6],[[7],[3,'item']],[3,'disabled']],[[6],[[7],[3,'item']],[3,'loading']]]]]],[3,' '],[[2,'||'],[[6],[[7],[3,'item']],[3,'className']],[1,'']]])
Z([[7],[3,'index']])
Z([3,'van-action-sheet__item--hover'])
Z([[7],[3,'lang']])
Z([[2,'?:'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'item']],[3,'disabled']],[[6],[[7],[3,'item']],[3,'loading']]],[[2,'&&'],[[7],[3,'canIUseGetUserProfile']],[[2,'==='],[[6],[[7],[3,'item']],[3,'openType']],[1,'getUserInfo']]]],[1,''],[[6],[[7],[3,'item']],[3,'openType']]])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'color']],[[2,'+'],[1,'color: '],[[6],[[7],[3,'item']],[3,'color']]],[1,'']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'loading']]])
Z([[6],[[7],[3,'item']],[3,'subname']])
Z([1,true])
Z([3,'van-action-sheet__loading'])
Z([3,'22px'])
Z([[7],[3,'cancelText']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_1);return __WXML_GLOBAL__.ops_cached.$gwx48_1
}
function gz$gwx48_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_2)return __WXML_GLOBAL__.ops_cached.$gwx48_2
__WXML_GLOBAL__.ops_cached.$gwx48_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-class'])
Z([[7],[3,'elementStyle']])
Z([[7],[3,'borderAfter']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_2);return __WXML_GLOBAL__.ops_cached.$gwx48_2
}
function gz$gwx48_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_3)return __WXML_GLOBAL__.ops_cached.$gwx48_3
__WXML_GLOBAL__.ops_cached.$gwx48_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cus-img'])
})(__WXML_GLOBAL__.ops_cached.$gwx48_3);return __WXML_GLOBAL__.ops_cached.$gwx48_3
}
function gz$gwx48_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_4)return __WXML_GLOBAL__.ops_cached.$gwx48_4
__WXML_GLOBAL__.ops_cached.$gwx48_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'kdtId']])
Z([3,'short-video-wrapper'])
Z([3,'van-toast'])
Z([3,'handleSwiperAnimationfinish'])
Z([3,'handleSwiperChange'])
Z([[7],[3,'swiperCircular']])
Z([3,'swiper'])
Z([[7],[3,'swiperCurrent']])
Z([[7],[3,'swiperDuration']])
Z([a,[3,'padding-bottom:'],[[7],[3,'noSafeBottom']],[3,'px']])
Z([1,true])
Z([3,'videoSwiperIndex'])
Z([[7],[3,'videos']])
Z([3,'key'])
Z([3,'setCurrentItemInfo'])
Z([[6],[[7],[3,'liveInfo']],[3,'hasLiving']])
Z([a,[3,'singleVideo_'],[[6],[[7],[3,'item']],[3,'id']]])
Z([[2,'==='],[[7],[3,'swiperCurrent']],[[7],[3,'videoSwiperIndex']]])
Z(z[0])
Z(z[16][2])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'liveInfo']],[3,'roomId']])
Z([[7],[3,'salesman']])
Z([[7],[3,'shopLogo']])
Z([[6],[[7],[3,'item']],[3,'videoLabel']])
Z([[6],[[7],[3,'item']],[3,'playUri']])
Z([3,'onSalesmanShareCard'])
Z([1,false])
Z(z[10])
Z(z[10])
Z(z[10])
Z([[6],[[7],[3,'currentItemInfo']],[3,'description']])
Z([[6],[[7],[3,'currentItemInfo']],[3,'videoCoverUrl']])
Z([3,'share-goods'])
Z([[6],[[7],[3,'salesman']],[3,'seller']])
Z([[6],[[7],[3,'currentItemInfo']],[3,'videoLabel']])
Z(z[35])
Z([[7],[3,'guideShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_4);return __WXML_GLOBAL__.ops_cached.$gwx48_4
}
function gz$gwx48_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_5)return __WXML_GLOBAL__.ops_cached.$gwx48_5
__WXML_GLOBAL__.ops_cached.$gwx48_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_5);return __WXML_GLOBAL__.ops_cached.$gwx48_5
}
function gz$gwx48_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_6)return __WXML_GLOBAL__.ops_cached.$gwx48_6
__WXML_GLOBAL__.ops_cached.$gwx48_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx48_6);return __WXML_GLOBAL__.ops_cached.$gwx48_6
}
function gz$gwx48_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_7)return __WXML_GLOBAL__.ops_cached.$gwx48_7
__WXML_GLOBAL__.ops_cached.$gwx48_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeShareImageModal'])
Z([3,'share-image__popup'])
Z([[7],[3,'showModal']])
Z([1,1000])
Z([3,'main'])
Z([3,'clickSaveImage'])
Z([3,'main-text'])
Z([3,'zan-btn zan-btn--danger save-image--btn'])
Z([3,'closeActionSheet'])
Z(z[8])
Z([[6],[[7],[3,'sheet']],[3,'closeOnClickOverlay']])
Z([[6],[[7],[3,'sheet']],[3,'show']])
Z([[2,'&&'],[[7],[3,'isSupportOpenBusinessView']],[[7],[3,'isShowRecommendGoodThings']]])
})(__WXML_GLOBAL__.ops_cached.$gwx48_7);return __WXML_GLOBAL__.ops_cached.$gwx48_7
}
function gz$gwx48_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_8)return __WXML_GLOBAL__.ops_cached.$gwx48_8
__WXML_GLOBAL__.ops_cached.$gwx48_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'van-toast'])
Z([3,'handleScreenTap'])
Z([3,'main'])
Z([a,[3,'video-container '],[[7],[3,'platform']]])
Z([[7],[3,'kdtId']])
Z([[7],[3,'appId']])
Z([3,'handleVideoEnded'])
Z([3,'handlegetcontext'])
Z([3,'handleLoadedMetaData'])
Z([3,'handleTimeUpdate'])
Z([1,false])
Z([3,'video'])
Z(z[12])
Z([3,'height:100%;'])
Z(z[11])
Z(z[5])
Z([1,true])
Z([[7],[3,'objectFit']])
Z([3,'oDpvq0LNzwhMGfiNRbq-NthY5oUo'])
Z(z[5])
Z(z[11])
Z([[2,'||'],[[7],[3,'initialPlayUri']],[[7],[3,'playUri']]])
Z([[7],[3,'videoStyle']])
Z([[7],[3,'videoLoading']])
Z([a,[3,'infos '],[[2,'?:'],[[7],[3,'showInfos']],[1,'show'],[1,'hide']]])
Z([3,'noop'])
Z([3,'head'])
Z([[6],[[7],[3,'goodsInfo']],[3,'id']])
Z([[7],[3,'videoLabel']])
Z(z[26])
Z([3,'right'])
Z([[7],[3,'hasLiving']])
Z([3,'handleAvataClick'])
Z([3,'right-item avatar-df'])
Z(z[17])
Z([3,'default'])
Z([3,'togglePlaying'])
Z([[7],[3,'playing']])
Z([[7],[3,'likePopoverList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'left']])
Z([[6],[[7],[3,'item']],[3,'top']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_8);return __WXML_GLOBAL__.ops_cached.$gwx48_8
}
__WXML_GLOBAL__.ops_set.$gwx48=z;
__WXML_GLOBAL__.ops_init.$gwx48=true;
var nv_require=function(){var nnm={"p_./packages/short-video/single-video/data-formatter.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/short-video/@vant/weapp/dist/action-sheet/index.wxml']={};
f_['./packages/short-video/@vant/weapp/dist/action-sheet/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/short-video/@vant/weapp/dist/action-sheet/index.wxml']['utils']();

f_['./packages/short-video/single-video/data-formatter.wxs'] = nv_require("p_./packages/short-video/single-video/data-formatter.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_secondToTimeString:function nv_secondToTimeString(nv_second){function nv_padZero(nv_num){nv_num = Math.nv_floor(nv_num);return(nv_num < 10 ? '0' + nv_num:'' + nv_num)};var nv_minute = nv_padZero(nv_second / 60);nv_second %= 60;return(nv_minute + ':' + nv_padZero(nv_second))},});return nv_module.nv_exports;}

f_['./packages/short-video/single-video/index.wxml']={};
f_['./packages/short-video/single-video/index.wxml']['df'] =f_['./packages/short-video/single-video/data-formatter.wxs'] || nv_require("p_./packages/short-video/single-video/data-formatter.wxs");
f_['./packages/short-video/single-video/index.wxml']['df']();

var x=['./packages/short-video/@vant/weapp/dist/action-sheet/index.wxml','./packages/short-video/common/components/theme-view/index.wxml','./packages/short-video/components/showcase/components/live-dynamic-effect/index.wxml','./packages/short-video/index.wxml','./packages/short-video/like-popover/index.wxml','./packages/short-video/play-button/index.wxml','./packages/short-video/share-goods/index.wxml','./packages/short-video/single-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_1()
var oB=_mz(z,'b',['bind:close',0,'closeOnClickOverlay',1,'customClass',1,'overlay',2,'position',3,'round',4,'safeAreaInsetBottom',5,'show',6,'zIndex',7],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,9,e,s,gg)){xC.wxVkey=1
var hG=_mz(z,'a',['bind:click',10,'customClass',1,'name',2],[],e,s,gg)
_(xC,hG)
}
var oD=_v()
_(oB,oD)
if(_oz(z,13,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,14,e,s,gg)){fE.wxVkey=1
var oH=_v()
_(fE,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_mz(z,'button',['appParameter',17,'bindcontact',1,'binderror',2,'bindgetphonenumber',3,'bindgetuserinfo',4,'bindlaunchapp',5,'bindopensetting',6,'bindtap',7,'class',8,'data-index',9,'hoverClass',10,'lang',11,'openType',12,'sendMessageImg',13,'sendMessagePath',14,'sendMessageTitle',15,'sessionFrom',16,'showMessageCard',17,'style',18],[],lK,oJ,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,36,lK,oJ,gg)){bO.wxVkey=1
var oP=_v()
_(bO,oP)
if(_oz(z,37,lK,oJ,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
}
else{bO.wxVkey=2
var xQ=_mz(z,'c',['customClass',39,'size',1],[],lK,oJ,gg)
_(bO,xQ)
}
bO.wxXCkey=1
bO.wxXCkey=3
_(aL,eN)
return aL
}
oH.wxXCkey=4
_2z(z,15,cI,e,s,gg,oH,'item','index','index')
}
var oR=_n('slot')
_(oB,oR)
var cF=_v()
_(oB,cF)
if(_oz(z,41,e,s,gg)){cF.wxVkey=1
}
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx48_2()
var cT=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oV=_n('slot')
_(cT,oV)
var hU=_v()
_(cT,hU)
if(_oz(z,2,e,s,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
_(r,cT)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx48_3()
var oX=_n('slot')
_rz(z,oX,'name',0,e,s,gg)
_(r,oX)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx48_4()
var aZ=_v()
_(r,aZ)
if(_oz(z,0,e,s,gg)){aZ.wxVkey=1
var t1=_n('view')
_rz(z,t1,'class',1,e,s,gg)
var e2=_n('d')
_rz(z,e2,'id',2,e,s,gg)
_(t1,e2)
var b3=_mz(z,'swiper',['bind:animationfinish',3,'bind:change',1,'circular',2,'class',3,'current',4,'duration',5,'style',6,'vertical',7],[],e,s,gg)
var o4=_v()
_(b3,o4)
var x5=function(f7,o6,c8,gg){
var o0=_mz(z,'a',['bind:setcurrentiteminfo',14,'hasLiving',1,'id',2,'isCurrent',3,'kdtId',4,'liveStreamId',5,'noteData',6,'roomId',7,'salesmanInfo',8,'shopLogo',9,'videoLabel',10,'videoSrc',11],[],f7,o6,gg)
_(c8,o0)
return c8
}
o4.wxXCkey=4
_2z(z,12,x5,e,s,gg,o4,'item','videoSwiperIndex','key')
_(t1,b3)
var cAB=_mz(z,'b',['bind:share-card',26,'needBindRelation',1,'usePagePoster',2],[],e,s,gg)
_(t1,cAB)
var oBB=_n('e')
_rz(z,oBB,'noAutoAuth',29,e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,30,e,s,gg)){lCB.wxVkey=1
var tEB=_mz(z,'c',['desc',31,'goodsImage',1,'id',2,'salesmanAlias',3,'shopName',4,'title',5],[],e,s,gg)
_(lCB,tEB)
}
var aDB=_v()
_(oBB,aDB)
if(_oz(z,37,e,s,gg)){aDB.wxVkey=1
}
lCB.wxXCkey=1
lCB.wxXCkey=3
aDB.wxXCkey=1
_(t1,oBB)
_(aZ,t1)
}
aZ.wxXCkey=1
aZ.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx48_5()
var bGB=_v()
_(r,bGB)
if(_oz(z,0,e,s,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx48_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx48_7()
var oJB=_mz(z,'c',['bind:click-overlay',0,'customClass',1,'show',1,'zIndex',2],[],e,s,gg)
var fKB=_mz(z,'b',['bg',4,'bindtap',1,'color',2,'customClass',3],[],e,s,gg)
_(oJB,fKB)
_(r,oJB)
var cLB=_mz(z,'a',['bind:cancel',8,'bind:close',1,'closeOnClickOverlay',2,'show',3],[],e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,12,e,s,gg)){hMB.wxVkey=1
}
hMB.wxXCkey=1
_(r,cLB)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx48_8()
var cOB=_n('view')
_rz(z,cOB,'class',0,e,s,gg)
var oPB=_n('e')
_rz(z,oPB,'id',1,e,s,gg)
_(cOB,oPB)
var lQB=_mz(z,'view',['bind:tap',2,'class',1],[],e,s,gg)
var aRB=_n('view')
_rz(z,aRB,'class',4,e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,5,e,s,gg)){tSB.wxVkey=1
var bUB=_mz(z,'d',['appId',6,'bindended',1,'bindgetcontext',2,'bindloadedmetadata',3,'bindtimeupdate',4,'controls',5,'customClass',6,'customId',7,'customStyle',8,'enableProgressGesture',9,'kdtId',10,'loop',11,'objectFit',12,'openId',13,'shopId',14,'showCenterPlayBtn',15,'src',16,'videoStyle',17],[],e,s,gg)
_(tSB,bUB)
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,24,e,s,gg)){eTB.wxVkey=1
}
tSB.wxXCkey=1
tSB.wxXCkey=3
eTB.wxXCkey=1
_(lQB,aRB)
var oVB=_n('view')
_rz(z,oVB,'class',25,e,s,gg)
var xWB=_mz(z,'view',['catch:tap',26,'class',1],[],e,s,gg)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,28,e,s,gg)){oXB.wxVkey=1
}
var fYB=_v()
_(xWB,fYB)
if(_oz(z,29,e,s,gg)){fYB.wxVkey=1
}
oXB.wxXCkey=1
fYB.wxXCkey=1
_(oVB,xWB)
var cZB=_mz(z,'view',['catch:tap',30,'class',1],[],e,s,gg)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,32,e,s,gg)){h1B.wxVkey=1
var o2B=_mz(z,'view',['bind:tap',33,'class',1],[],e,s,gg)
var c3B=_n('c')
_(o2B,c3B)
_(h1B,o2B)
}
else{h1B.wxVkey=2
}
h1B.wxXCkey=1
h1B.wxXCkey=3
var o4B=_n('f')
_rz(z,o4B,'type',36,e,s,gg)
_(cZB,o4B)
_(oVB,cZB)
_(lQB,oVB)
var l5B=_mz(z,'a',['catch:tap',37,'playing',1],[],e,s,gg)
_(lQB,l5B)
var a6B=_v()
_(lQB,a6B)
var t7B=function(b9B,e8B,o0B,gg){
var oBC=_mz(z,'b',['left',41,'top',1],[],b9B,e8B,gg)
_(o0B,oBC)
return o0B
}
a6B.wxXCkey=4
_2z(z,39,t7B,e,s,gg,a6B,'item','index','index')
_(cOB,lQB)
_(r,cOB)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/short-video/@vant/weapp/dist/action-sheet/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/@vant/weapp/dist/popup/index","c":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/short-video/@vant/weapp/dist/action-sheet/index.wxml'] = [$gwx48, './packages/short-video/@vant/weapp/dist/action-sheet/index.wxml'];else __wxAppCode__['packages/short-video/@vant/weapp/dist/action-sheet/index.wxml'] = $gwx48( './packages/short-video/@vant/weapp/dist/action-sheet/index.wxml' );
		__wxAppCode__['packages/short-video/common/components/theme-view/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/short-video/common/components/theme-view/index.wxml'] = [$gwx48, './packages/short-video/common/components/theme-view/index.wxml'];else __wxAppCode__['packages/short-video/common/components/theme-view/index.wxml'] = $gwx48( './packages/short-video/common/components/theme-view/index.wxml' );
		__wxAppCode__['packages/short-video/components/showcase/components/live-dynamic-effect/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/short-video/components/showcase/components/live-dynamic-effect/index.wxml'] = [$gwx48, './packages/short-video/components/showcase/components/live-dynamic-effect/index.wxml'];else __wxAppCode__['packages/short-video/components/showcase/components/live-dynamic-effect/index.wxml'] = $gwx48( './packages/short-video/components/showcase/components/live-dynamic-effect/index.wxml' );
		__wxAppCode__['packages/short-video/index.json'] = {"navigationBarTitleText":"短视频","navigationBarBackgroundColor":"#000000","navigationBarTextStyle":"white","usingComponents":{"a":"./single-video/index","b":"../async-main/components/showcase/components/salesman-cube/index","c":"./share-goods/index","d":"../async-main/@vant/weapp/dist/toast/index","e":"../async-main/components/account/inject-protocol/index","_":"../../components/_/index"},"componentPlaceholder":{"b":"_","d":"_","e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/short-video/index.wxml'] = [$gwx48, './packages/short-video/index.wxml'];else __wxAppCode__['packages/short-video/index.wxml'] = $gwx48( './packages/short-video/index.wxml' );
		__wxAppCode__['packages/short-video/like-popover/index.json'] = {"component":true,"usingComponents":{"_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/short-video/like-popover/index.wxml'] = [$gwx48, './packages/short-video/like-popover/index.wxml'];else __wxAppCode__['packages/short-video/like-popover/index.wxml'] = $gwx48( './packages/short-video/like-popover/index.wxml' );
		__wxAppCode__['packages/short-video/play-button/index.json'] = {"component":true,"usingComponents":{"_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/short-video/play-button/index.wxml'] = [$gwx48, './packages/short-video/play-button/index.wxml'];else __wxAppCode__['packages/short-video/play-button/index.wxml'] = $gwx48( './packages/short-video/play-button/index.wxml' );
		__wxAppCode__['packages/short-video/share-goods/index.json'] = {"component":true,"usingComponents":{"a":"../@vant/weapp/dist/action-sheet/index","b":"../common/components/theme-view/index","c":"/@vant/weapp/dist/popup/index","_":"../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/short-video/share-goods/index.wxml'] = [$gwx48, './packages/short-video/share-goods/index.wxml'];else __wxAppCode__['packages/short-video/share-goods/index.wxml'] = $gwx48( './packages/short-video/share-goods/index.wxml' );
		__wxAppCode__['packages/short-video/single-video/index.json'] = {"component":true,"usingComponents":{"a":"../play-button/index","b":"../like-popover/index","c":"../components/showcase/components/live-dynamic-effect/index","d":"../../async-video/components/video-simple/index","e":"../../async-main/@vant/weapp/dist/toast/index","f":"../../async-main/common/components/form-view/index","_":"../../../components/_/index"},"componentPlaceholder":{"d":"view","e":"_","f":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/short-video/single-video/index.wxml'] = [$gwx48, './packages/short-video/single-video/index.wxml'];else __wxAppCode__['packages/short-video/single-video/index.wxml'] = $gwx48( './packages/short-video/single-video/index.wxml' );
	
	define("packages/short-video/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[45],exports.modules={PpBV:function(t,n,e){e.d(n,"b",function(){return o}),e.d(n,"a",function(){return s}),e.d(n,"c",function(){return p}),e.d(n,"d",function(){return d});var r=e("1Uvd"),u=Object(r.a)(8),i="seckill",a="helpCut",c=getApp(),o=function(t,n,e){return void 0===n&&(n=0),"shopnote."+t+"~"+e+"~"+n+"~"+u},s=t=>{t&&c.carmen({api:"youzan.salesman.wap.customer.relation/1.0.0/add",query:{sellerFrom:t},success:()=>{}})},p=function(t){return t.map((t,n)=>(t.key=t.id+"_"+n,t))},d=t=>{var n,e={};return null==t||null==(n=t.activityInfos)||n.forEach(t=>{var{type:n,activityAlias:r,activityId:u}=t;n===i&&(e={umpType:n,umpAlias:r}),n===a&&(e={activityId:u,type:n})}),e}}}; 
 			}); 
		__wxRoute = 'packages/short-video/@vant/weapp/dist/action-sheet/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/short-video/@vant/weapp/dist/action-sheet/index.js';	define("packages/short-video/@vant/weapp/dist/action-sheet/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("42i3",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"42i3":function(e,t,o){o.r(t);var s=o("py6f"),i=o("TzfB");Object(s.a)({classes:["list-class"],mixins:[i.a],props:{show:Boolean,title:String,cancelText:String,description:String,round:{type:Boolean,value:!0},zIndex:{type:Number,value:100},actions:{type:Array,value:[]},overlay:{type:Boolean,value:!0},closeOnClickOverlay:{type:Boolean,value:!0},closeOnClickAction:{type:Boolean,value:!0},safeAreaInsetBottom:{type:Boolean,value:!0}},methods:{onSelect(e){var{index:t}=e.currentTarget.dataset,{actions:o,closeOnClickAction:s,canIUseGetUserProfile:i}=this.data,l=o[t];l&&(this.$emit("select",l),s&&this.onClose(),"getUserInfo"===l.openType&&i&&wx.getUserProfile({desc:l.getUserProfileDesc||"  ",complete:e=>{this.$emit("getuserinfo",e)}}))},onCancel(){this.$emit("cancel")},onClose(){this.$emit("close")},onClickOverlay(){this.$emit("click-overlay"),this.onClose()}}})}})); 
 			}); 	require("packages/short-video/@vant/weapp/dist/action-sheet/index.js");
 		__wxRoute = 'packages/short-video/common/components/theme-view/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/short-video/common/components/theme-view/index.js';	define("packages/short-video/common/components/theme-view/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HDmz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{HDmz:function(e,r,t){t.r(r);var a=t("u8kV"),n=t("6i0Q");Object(a.c)({properties:{bg:{type:String,observer:"generateStyle"},opacity:{type:String,value:1,observer:"generateStyle"},color:{type:String,observer:"generateStyle"},border:{type:String,observer:"generateStyle"},borderAfter:{type:String,observer:"generateStyle"},gradient:{type:Boolean,observer:"generateStyle"},reverseGradient:Boolean,gradientDeg:{type:Number,value:0},twillGradient:{type:Number},gradientStart:String,gradientEnd:String,innerStyle:String},data:{elementStyle:"",borderAfterStyle:""},_themeType:0,_colors:[],externalClasses:["custom-class","custom-after-class"],methods:{generateStyle(){if("number"==typeof this._themeType){var e=this._colors,{bg:r,opacity:t,color:a,border:i,borderAfter:o,gradient:g,gradientDeg:s,innerStyle:l,twillGradient:d,reverseGradient:c}=this.data,b=this.data.gradientEnd||e[6],y=this.data.gradientStart||e[5],S="",v="",h="",p="";if(r){var u=this.convertToStyle(r);if(S="background-color: "+u+";",1!=+t){var[m,f,T]=n.a.switchHexToRgb(u);S="background-color: rgba("+m+", "+f+", "+T+", "+t+");"}}if(a)v="color: "+this.convertToStyle(a)+";";if(i)h="border-color: "+this.convertToStyle(i)+";";if(o)p="border-color: "+this.convertToStyle(o);if(g)S="background: "+("linear-gradient("+s+"deg, "+y+", "+b+")")+";";if(c){var[x,k,_]=n.a.switchHexToRgb(e[6]),[w,D,H]=n.a.switchHexToRgb(e[5]);S="background: "+("linear-gradient("+s+"deg, rgba("+x+", "+k+", "+_+", 0.8), rgba("+w+", "+D+", "+H+", 0.8))")+";"}if(d)S="background: "+("linear-gradient(135deg, "+e[6]+" 0, "+e[6]+" 25%, transparent 25%, transparent 50%, "+e[6]+" 50%, "+e[6]+" 75%, transparent 75%, transparent)")+"; background-size: 8px 8px;";var j=S+" "+h+" "+v+" "+l;this.setYZData({elementStyle:j,borderAfterStyle:p})}},convertToStyle:e=>n.a.getThemeColorWithType(e)},created(){n.a.getTheme().then(e=>{this._themeType=+e.type;var{colors:r}=e;this._colors=[r.general,r["main-bg"],r["main-text"],r["vice-bg"],r["vice-text"],r["start-bg"],r["end-bg"]],this.generateStyle()})}})}})); 
 			}); 	require("packages/short-video/common/components/theme-view/index.js");
 		__wxRoute = 'packages/short-video/components/showcase/components/live-dynamic-effect/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/short-video/components/showcase/components/live-dynamic-effect/index.js';	define("packages/short-video/components/showcase/components/live-dynamic-effect/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UfPc",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{UfPc:function(r,e,s){s.r(e);var i=s("rqVN");Object(i.b)({options:{multipleSlots:!0}})}})); 
 			}); 	require("packages/short-video/components/showcase/components/live-dynamic-effect/index.js");
 		__wxRoute = 'packages/short-video/like-popover/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/short-video/like-popover/index.js';	define("packages/short-video/like-popover/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Dlc9",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Dlc9:function(t,e,r){r.r(e);var a=r("u8kV");Object(a.c)({properties:{top:Number,left:Number},data:{show:!0},attached(){var t,e;this.setYZData({rotate:Math.floor((t=-35,e=35,Math.random()*(e-t)+t))})},methods:{handleAnimationEnd(){this.setYZData({show:!1})}}})}})); 
 			}); 	require("packages/short-video/like-popover/index.js");
 		__wxRoute = 'packages/short-video/play-button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/short-video/play-button/index.js';	define("packages/short-video/play-button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xOoG",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{xOoG:function(r,e,s){s.r(e);var i=s("u8kV");Object(i.c)({properties:{playing:Boolean}})}})); 
 			}); 	require("packages/short-video/play-button/index.js");
 		__wxRoute = 'packages/short-video/share-goods/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/short-video/share-goods/index.js';	define("packages/short-video/share-goods/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qDDK",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"5tio":function(e,t,a){a.d(t,"a",function(){return r});var s=a("8B9M"),i=Object(s.a)(),r=e=>{var t=(i.logger.getGlobal()||{}).user||{},a={is_share:1,share_cmpt:e};return t.uuid&&(a.from_uuid=t.uuid||""),a}},WmJz:function(e,t,a){a.d(t,"a",function(){return h}),a.d(t,"b",function(){return c});a("Fcif");var s=a("Sd3C"),i=a("Yt9W"),r=(a("2wjL"),a("8B9M")),o=a("5tio"),n=Object(o.a)("poster");function d(e,t,a){var s=Object(r.a)(),i=s.logger;s.carmen({api:"youzan.shop.weapp.codeimage/1.0.0/convert",method:"POST",data:{mimeType:"image/png",base64Str:"base64,"+e},success:e=>{var a=e.attachment_url||"";"string"==typeof a&&(a=a.replace(/^http:/,"https:")),t(a)},fail:t=>{i.requestError({alert:"warn",message:"小程序码转换失败",response:"err: "+JSON.stringify(t),request:{options:{base64Str:e}}}),a("小程序码地址获取失败")}})}function h(e,t,a){void 0===t&&(t={});var o=Object(r.a)(),n=i.b.getDCPS(),d=o.getOfflineId(),{chainStoreInfo:h={}}=o.getShopInfoSync(),{isMultiOnlineShop:c}=h,l=c?o.getHQKdtId():o.getKdtId(),p={kdtId:a=a||o.getAppKdtId&&o.getAppKdtId()||l,page:e,guestKdtId:o.getKdtId()};return Object.assign(p,t),t.nostoreid||Object.assign(p,{dcPs:n,offlineId:d}),t={scene:encodeURIComponent(JSON.stringify(p)),page:"pages/common/blank-page/index",kdtId:a,sid:o.getSessionId(),isWeapp:1,hyaLine:t.hyaLine?1:0},Object(s.a)({origin:"h5",query:t,pathname:"/v3/weapp/ultra-code.png"}).then(e=>g(e))}function c(e,t,a){void 0===t&&(t={});var s=Object(r.a)(),o=s.logger,{isYouzanApp:h}=s.globalData,c=i.b.getDCPS(),g=s.getOfflineId(),{chainStoreInfo:l={}}=s.getShopInfoSync(),{isMultiOnlineShop:p}=l,m=p?s.getHQKdtId():s.getKdtId(),u={kdtId:a=a||s.getAppKdtId&&s.getAppKdtId()||(h?40419900:m),page:e,guestKdtId:t.dsKdtId||s.getKdtId()};return Object.assign(u,t,n),t.nostoreid||Object.assign(u,{dcPs:c,offlineId:g}),new Promise((e,i)=>{s.request({data:{kdtId:a,page:"pages/common/blank-page/index",query:JSON.stringify(u)},method:"POST",path:"/v3/weapp/ultra-code.json"}).then(a=>{if(!a.image_base64)return o.requestError({alert:"warn",message:"获取小程序码失败",response:"res: "+JSON.stringify(a),request:{options:t}}),i("获取小程序码失败");d(a.image_base64||"",e,i)}).catch(e=>{o.requestError({alert:"warn",message:"获取小程序码失败",response:"err: "+JSON.stringify(e),request:{options:t}}),i("获取小程序码失败")})})}function g(e){var t=Object(r.a)();return new Promise((a,s)=>{t.downloadFile({url:e,success(e){var{tempFilePath:t,header:i}=e;if(i&&!/image/.test(i["content-type"]||i["Content-Type"]||i.contentType))return s("获取图片失败");a(t)},fail:s})})}},qDDK:function(e,t,a){a.r(t);var s=a("Fcif"),i=a("u8kV"),r=a("8B9M"),o=a("zMoS"),n=a("Sd3C"),d=a("a1Mm"),h=a("WOkX"),c=a("WmJz"),g=Object(r.a)();Object(i.c)({properties:{goodsImage:{type:String,value:""},salesmanAlias:String,path:String,title:String,desc:String,shopName:String},data:{canvasId:"drawerImage",showModal:!1,showCanvas:!1,src:"",img:"",weappCode:"",sheet:{show:!1,closeOnClickOverlay:!0},isSupportOpenBusinessView:!!wx.openBusinessView,wrapperClass:""},observers:{desc(e){if(!!e!=!!this._oldDesc){var t=e?"share-image__container-wrapper":"share-image__container-desc-wrapper";this.setYZData({wrapperClass:t})}this._oldDesc=e}},attached(){var e=this.properties.desc?"share-image__container-wrapper":"share-image__container-desc-wrapper";this.setYZData({wrapperClass:e})},methods:{drawSalemanCard(){wx.showLoading({title:"正在生成"}),this.setYZData({showCanvas:!0},this.draw.bind(this))},showSheet(e){this.setYZData({"sheet.show":e})},closeActionSheet(){this.setYZData({"sheet.show":!1}),this.triggerEvent("finished")},handlePoster(e){"share"!==e.detail.openType&&(wx.showLoading({title:"正在生成"}),this.setYZData({showCanvas:!0},this.draw.bind(this)))},handleRecommend(){this.shareGoodsRecommend(),this.closeActionSheet()},shareGoodsRecommend(){wx.showLoading({title:"正在同步",mask:!0});var e=()=>{wx.hideLoading(),wx.openBusinessView({businessType:"friendGoodsRecommend",extraData:{product:{item_code:this.shareGoodsId||this.data.goodsId,title:this.data.title,image_list:this.data.goodsImageList.map(e=>e.url)}},fail(e){var{errCode:t=-1}=e;0!==t&&-3!==t&&wx.showToast({title:"推荐失败"+JSON.stringify(e)+e.errCode,icon:"none",duration:2e3})}})};g.request({path:"/wscshop/goods/query-mall.json",data:{alias:this.data.alias}}).then(t=>{this.shareGoodsId=t.goodsId,t.need_wait?setTimeout(e,1500):e()}).catch(()=>{wx.hideLoading(),wx.showToast({title:"同步失败",icon:"none",duration:2e3})})},draw(){this.loadGoodsImage().then(this.drawQrCode.bind(this)).then(this.createTempPath.bind(this)).then(e=>{this.setYZData({showModal:!0,src:e},()=>{this.triggerEvent("success")})}).catch(e=>{var t="";if("object"==typeof e)try{t=JSON.stringify(e)}catch(a){t=String(e)}else t=String(e);wx.showToast({title:t||"生成图片路径失败",icon:"none"}),g.getUserInfo(e=>{g.logger&&g.logger.appError({name:"draw_goods_poster_error",message:"绘制商品海报失败",detail:{errMsg:t,userName:Object(o.a)(e,"userInfo.nickName")}})}),this.triggerEvent("failed",{err:e})}).then(()=>{this.setYZData({showCanvas:!1}),this.closeActionSheet(),this.triggerEvent("finished")})},drawQrCode(){var e=getCurrentPages(),t=e[e.length-1];if(!e.length)return Promise.reject();var a=t.route,i=t.options;return this.data.salesmanAlias&&(i=Object(s.a)({},i,Object(h.c)({sls:this.data.salesmanAlias}))),Object(c.a)(a,i).then(e=>(this.setYZData({weappCode:e}),this.drawShareImage(e)))},createTempPath(){return new Promise((e,t)=>{setTimeout(()=>{wx.canvasToTempFilePath({canvasId:this.data.canvasId,success:t=>{e(t.tempFilePath)},fail:t,complete:()=>{wx.hideLoading(),this.setYZData({show:!1})}},this)},100)})},loadGoodsImage(){return this.data.goodsImage?new Promise((e,t)=>{var a=Object(d.a)(this.data.goodsImage,"!730x0.jpg"),s=Object(n.d)(a);if(!s)return wx.showToast({title:"生成卡片失败:",icon:"none",duration:2e3});(function(e){var t=Object(r.a)();return new Promise((a,s)=>{t.downloadFile({url:e,success:e=>{a(e.tempFilePath)},fail:e=>{s(e)}})})})(s).then(t=>{this.setYZData({img:t},e)}).catch(e=>{e&&wx.showToast({title:"生成卡片失败:",icon:"none",duration:2e3}),t(e)})}):Promise.reject()},getImageInfo:e=>new Promise((t,a)=>{wx.getImageInfo({src:e,success:e=>{t(e)},error:e=>a(e)})}),drawTwoLineText(e,t,a,s,i,r){var o=e,n="",d=Math.floor(224/a),h=a+5;o.length>d&&(n=o.slice(d),o=o.slice(0,d)),n.length>=d&&(n=n.slice(0,d-1)+"..."),s.setFontSize(a),s.setFillStyle(t),s.fillText(o,i,r),s.fillText(n,i,r+h)},drawShareImage(e){var{img:t}=this.data,a=wx.createCanvasContext(this.data.canvasId,this),s=this.data.desc,i=e=>s?e:e-30;a.setFillStyle("white"),a.fillRect(0,0,260,i(320)),a.drawImage(t,0,0,260,145,260,145),a.setFontSize(18),a.setFillStyle("#000000");var r=this.data.title;this.drawTwoLineText(r,"#000000",18,a,17,170),s&&this.drawTwoLineText(s,"#AAAAAA",9,a,17,213),e&&a.drawImage(e,17,i(252),45,45),a.setFontSize(9),a.setFillStyle("#AAAAAA"),a.fillText("长按小程序阅读全文",69,i(273)),a.fillText("分享自"+this.data.shopName,69,i(287)),a.draw(),this.triggerEvent(e?"created":"inited",{canvasId:this.data.canvasId})},closeShareImageModal(){this.setYZData({showModal:!1})},clickSaveImage(){var e=this,{src:t}=this.data;t&&(wx.showLoading({title:"保存中"}),g.logger&&g.logger.log({et:"click",ei:"goods_savephoto",en:"点击海报保存按钮",si:"",params:{}}),this.saveShareImage(t).then(()=>{wx.hideLoading(),wx.showToast({title:"保存成功",icon:"success",duration:2e3}),this.closeShareImageModal(),this.triggerEvent("saved")}).catch(function(t){var{errMsg:a}=void 0===t?{}:t;wx.hideLoading(),"saveImageToPhotosAlbum:fail auth deny"!==a&&"saveImageToPhotosAlbum:fail authorize no response"!==a?wx.showToast({title:"保存失败",icon:"none",duration:2e3}):e.getSavePhotosRights()}))},getSavePhotosRights(){this.triggerEvent("open-setting"),wx.openSetting&&wx.openSetting({success:e=>{var{authSetting:t}=e;t["scope.writePhotosAlbum"]&&this.clickSaveImage()}})},saveShareImage:e=>new Promise((t,a)=>{wx.saveImageToPhotosAlbum({filePath:e,success:t,fail:a})})}})}})); 
 			}); 	require("packages/short-video/share-goods/index.js");
 		__wxRoute = 'packages/short-video/single-video/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/short-video/single-video/index.js';	define("packages/short-video/single-video/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("M7wf",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{M7wf:function(t,e,i){i.r(e);var o=i("Fcif"),a=i("2wjL"),s=i("GFa9"),d=i("zMoS"),r=i("GXW/"),h=i("WOkX"),n=i("u8kV"),l=i("PpBV"),g=i("XCh3"),v=i("hHpg");var{platform:p}=wx.getSystemInfoSync(),u=getApp();Object(n.c)({properties:{isCurrent:Boolean,liveStreamId:Number,shopLogo:String,videoSrc:String,videoInfo:Object,salesmanInfo:Object,noteData:Object,kdtId:Number,appId:String,roomId:Number,hasLiving:Boolean},data:{playing:!0,showInfos:!0,duration:0,currentTime:0,platform:p,likePopoverList:[],objectFit:"contain",componentData:{},videoLoading:!0},behaviors:[r.a],observers:{isCurrent(t){if(t!==this._oldIsCurrent&&t){this.goodsParams&&Object(g.a)(Object(g.b)("view",[this.goodsParams])),this.getVideoInfo();var{noteData:e={}}=this.properties;e.id&&u.logger.log({et:"custom",ei:"shopnote",en:"店铺笔记",params:{note_id:e.id,note_type:"short_video",note_model_id:5,spm:"shopnote."+e.id}})}this._oldIsCurrent=t}},pageLifetimes:{show(){this.hided&&(this.hided=!1,this.data.isCurrent&&(this.getVideoInfo(),this.data.playing&&this.videoContext.play())),this.setYZData({swiperCurrent:0})},hide(){this.hided=!0,this.videoContext.pause()},resize(t){if(this.videoLoadedMetaData){var{windowWidth:e,windowHeight:i}=t.size;this.setVideoObjectFit({videoWidth:this.videoWidth,videoHeight:this.videoHeight,windowWidth:e,windowHeight:i})}}},lifetimes:{attached(){var{isCurrent:t,videoSrc:e}=this.data;e&&this.setYZData({initialPlayUri:e}),t||this.getVideoInfo()},detached(){this.logStop()}},methods:{handlegetcontext(t){var{detail:e}=t;this.videoContext=e},setItemLoggerParams(t,e){var{liveStreamId:i}=this.data,s=Object(o.a)({},t),r=Object(l.b)(i,e+1,"goods"),n=Object(d.a)(this.properties,"salesmanInfo.seller","");return s.loggerParams={goods_id:t.id,banner_id:r,item_id:t.id,item_type:"goods",note_type:"short_video"},s.url=a.a.add("/pages/goods/detail/index",Object(o.a)({alias:t.alias,banner_id:r},Object(l.d)(t))),n&&(s.url=Object(h.a)({url:s.url,sls:n})),s},handleGoodsClick(){var{goodsInfo:t={}}=this.data,{url:e}=t;this.ensureAppLogger("open_goods",t.loggerParams),s.a.navigate({url:e})},handleAvataClick(){var{hasLiving:t,roomId:e}=this.data;if(t){var i="/packages/weapp-live/room/index?id="+e;wx.navigateTo({url:i})}else wx.switchTab({url:"/pages/home/dashboard/index"})},getVideoInfo(){var{liveStreamId:t,isCurrent:e}=this.data;if(0!==t){if(this.data.playUri){if(e){var{videoCoverUrl:i,description:o,videoLabel:a,goodsInfo:s}=this.data;this.triggerEvent("setcurrentiteminfo",{videoCoverUrl:i,description:o,videoLabel:a,goodsInfo:s})}}else u.request({path:"/wscshop/shortvideo/queryShopNotePage?noteId="+t,data:{kdt_id:u.getExtKdtId(),targetId:u.getKdtId()}}).then(i=>{var o;if(0===(null==i||null==(o=i.requestData)?void 0:o.length))return Object(v.a)({message:"短视频已失效",duration:1e3}),void setTimeout(()=>{wx.switchTab({url:"/pages/home/dashboard/index"})},1e3);var{videoUrl:a,thumbsUpCount:s,videoCoverUrl:d}=i,{shopNoteTemplate:r,userThumbsStatus:h=0}=i,{componentData:n}=r;n=JSON.parse(n);var{description:p="",videoLabel:u="",videoId:c=""}=n[0];this.videoId=c;var m,b=i.goodsInfo.length?this.setItemLoggerParams(i.goodsInfo[0],0,"goods"):{};b.price=(m=b.price,"¥"+Number(m/100).toFixed(2)),this.goodsParams={banner_id:Object(l.b)(t,0,"goods"),goods_id:b.id,item_id:b.id,item_type:"goods"},e&&(Object(g.a)(Object(g.b)("view",[this.goodsParams])),this.setYZData({playUri:a}),this.triggerEvent("setcurrentiteminfo",{videoCoverUrl:d,description:p,videoLabel:u,goodsInfo:b})),this.setYZData({videoCoverUrl:d,description:p,videoLabel:u,goodsInfo:b,statGoodJobCount:s,statGoodJobStatus:!!h})}).catch(()=>{wx.showToast({icon:"none",title:"获取视频失败"})});}else this.setYZData({deleted:!0})},play(){this.data.isCurrent&&(this.videoLoadedMetaData?(this.videoContext.play(),this.setYZData({playing:!0}),this.played=!0,this.logPlay()):this.waitForPlay=!0)},pause(){this.videoContext.pause(),this.setYZData({playing:!1})},stop(){this.videoContext&&(this.videoContext.stop(),this.videoContext.pause(),this.setYZData({playing:!1}),this.logStop())},handleTimeUpdate(t){var{detail:{currentTime:e,duration:i}}=t;this.setYZData({currentTime:Math.floor(e),duration:Math.floor(i)})},handleLoadedMetaData(t){var{duration:e,width:i,height:o}=t.detail,{windowWidth:a,windowHeight:s}=wx.getSystemInfoSync();this.videoWidth=i,this.videoHeight=o,this.setVideoObjectFit({videoWidth:this.videoWidth,videoHeight:this.videoHeight,windowWidth:a,windowHeight:s}),this.setYZData({videoLoading:!1}),this.videoLoadedMetaData=!0,this.waitForPlay&&this.play(),this.setYZData({duration:Math.floor(e)})},setVideoObjectFit(t){var{videoWidth:e,videoHeight:i,windowWidth:o,windowHeight:a}=t,{objectFit:s,videoStyleWidth:d,videoStyleHeight:r}=function(t){var e,i,o,a,{videoWidth:s,videoHeight:d,windowWidth:r,windowHeight:h}=t;return s/d>r/h?(o=r+"px",a="calc(100vw * "+(i=(e=r)*d/s)/e+")"):(a=h+"px",o="calc(100vh * "+(e=(i=h)*s/d)/i+")"),r-e<40&&h-i==0?{objectFit:"cover",videoStyleWidth:r+"px",videoStyleHeight:h+"px"}:{objectFit:"fill",videoStyleWidth:o,videoStyleHeight:a}}({videoWidth:e,videoHeight:i,windowWidth:o,windowHeight:a});this.setYZData({objectFit:s,videoStyle:"width: "+d+"; height: "+r+";"})},logPlay(){this.needLogStop=!0,setTimeout(()=>{this.ensureAppLogger("logger",{et:"click",ei:"video_valid_played",en:"开始播放",params:{channel:"showcase_shopnote",partner_biz_type:1,partner_biz_id:u.getHQKdtId(),video_id:this.videoId}})},3e3)},logStop(){this.needLogStop&&(this.needLogStop=!1)},toggleGoodJobStatus(){var{statGoodJobStatus:t,statGoodJobCount:e}=this.data;u.request({path:"/wscshop/shopnote/setThumbStatus.json",method:"POST",data:{shopNoteId:this.properties.liveStreamId,thumbsStatus:Number(!t)}}).then(i=>{i&&this.setYZData({statGoodJobStatus:Number(!t),statGoodJobCount:t?e-1:e+1})})},handleScreenTap(t){var{timeStamp:e,detail:i}=t;if(clearTimeout(this.doubleTapTimer),e-this.lastTapTimeStamp<300){var{statGoodJobStatus:o}=this.data;o||this.toggleGoodJobStatus();var{likePopoverList:a}=this.data;this.setYZData({["likePopoverList["+a.length+"]"]:{top:i.y,left:i.x}})}else this.data.playing?this.stop():this.data.playing||this.play();this.lastTapTimeStamp=e},togglePlaying(){var{data:{playing:t},videoContext:e}=this;t?e.pause():e.play(),this.setYZData({playing:!t})},handleSliderChanging(t){var{detail:{value:e}}=t,{videoContext:i}=this;i.pause(),i.seek(e)},handleSliderChange(t){var{detail:{value:e}}=t,{data:{playing:i},videoContext:o}=this;o.seek(e),i&&o.play()},noop(){}}})}})); 
 			}); 	require("packages/short-video/single-video/index.js");
 		__wxRoute = 'packages/short-video/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/short-video/index.js';	define("packages/short-video/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("J1BP",Object.assign({},require("./c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{J1BP:function(e,t,i){i.r(t);var s=i("Fcif"),o=i("WOkX"),a=i("2wjL"),n=i("qJXH"),r=i("XCh3"),d=i("PpBV"),h=i("gc3r");function l(e){return e?function(e){return c.request({path:"/wscshop/shortvideo/listBeforeAndAfterShopNotes",data:{noteId:e}}).then(e=>e)}(e):function(e){return c.request({path:"/wscshop/shortvideo/listStickShopNoteIds"}).then(t=>{var i;return e&&(i=t.indexOf(e)),{afterShopNoteIds:e?t.slice(i+1,t.length):t.slice(1,t.length),beforeShopNoteIds:e?t.slice(0,i):[],currentId:e||t[0]}})}()}var c=getApp();Object(n.b)({data:{videos:[],coverVisible:!1,swiperCircular:!1,swiperCurrent:0,swiperDuration:300,shopLogo:"",salesman:{},guideShow:!1,kdtId:0,liveInfo:{hasLiving:!1,roomId:void 0},currentItemInfo:{}},initData(e){var t=c.getExtKdtId(),i=c.getAppId();this.setYZData({kdtId:t,appId:i}),this.videoPool=[],this.videoIndex=0,this.fetchSalesmanBaseData(),this.showGuideDialog(),this.fetchLiveInfoPoll(),this.query=e;var{noteId:s,playUri:o,sl:a}=this.query;a&&Object(d.a)(a),c.getShopInfo().then(e=>{this.setYZData({shopLogo:e.logo})}),this.setYZData({videos:this.videoPool}),this.getPlaylist(s,"init")},onLoad(e){var t=Object(s.a)({},e);h.a.call(this,{sst:11}),c.waitForEnterShop().then(()=>{t.noteId?function(e){return c.request({path:"/wscshop/shortvideo/fetchCurrentNoteId",data:e}).then(e=>e)}({kdtId:c.getExtKdtId(),targetKdtId:c.getKdtId(),noteId:e.noteId}).then(e=>{t.noteId=e.noteId,this.initData(t)}):this.initData(t)})},onUnload(){this.fetchLiveInfoPollDisposer()},showGuideDialog(){wx.getStorage({key:"SHORT_VIDEO_GUIDE_KEY",success:e=>{"1"!==e.data&&this.setYZData({guideShow:!0})}}),wx.setStorage({key:"SHORT_VIDEO_GUIDE_KEY",data:"1"})},handleGuideClick(){this.setYZData({guideShow:!1})},fetchSalesmanBaseData(){c.carmen({api:"youzan.salesman.wap.account/1.0.0/get",success:e=>{this.setYZData({"salesman.openSalesman":e.openSalesman,"salesman.icon":e.settingIcon,"salesman.name":e.settingName,"salesman.isSalesman":e.salesman,"salesman.alias":e.sls})}})},async fetchLiveInfoPoll(){this.liveInfoTimer&&clearTimeout(this.liveInfoTimer);try{await this.fetchLiveInfo(),this.liveInfoTimer=setTimeout(()=>{this.fetchLiveInfoPoll()},4e4)}catch(e){this.fetchLiveInfoPollDisposer()}},fetchLiveInfoPollDisposer(){this.liveInfoTimer&&(clearTimeout(this.liveInfoTimer),this.liveInfoTimer=null)},async fetchLiveInfo(){var e=c.getKdtId(),t=await function(e){return c.request({path:"/wscshop/content-center/fetchLiveInfo.json",data:{kdtId:e,scene:4}}).then(e=>e)}(e);return this.setYZData({liveInfo:{hasLiving:t.hasLiving,roomId:t.roomId}}),t},setCurrentItemInfo(e){var{detail:t={}}=e;this.setYZData({currentItemInfo:t})},getPlaylist(e,t){void 0===t&&(t="init"),this.loading||(this.loading=!0,l(e).then(i=>{var{afterShopNoteIds:s=[]}=i,{beforeShopNoteIds:o=[]}=i,{currentId:a=""}=i,n=o.map(e=>({id:e})),r=s.map(e=>({id:e}));"init"===t&&(this.nextListFinished=!1,this.videoPool=[...n,{id:a||e},...r],this.videoIndex=e?this.videoPool.findIndex(t=>t.id===e):0),"prev"===t&&(this.videoPool.unshift(...n),this.videoIndex+=n.length),"next"===t&&this.videoPool.push(...r),this.videoPool=Object(d.c)(this.videoPool),"init"===t&&(0===this.videoIndex?this.setYZData({swiperCircular:!1,swiperCurrent:0,videos:this.videoPool.slice(0,3)},()=>{var{id:e=""}=this.data.videos[this.data.swiperCurrent];e&&this.getSingleVideo(e).play()}):this.videoIndex===this.videoPool.length-1?this.setYZData({swiperCircular:!1,swiperCurrent:2===this.videoPool.length?1:2,videos:this.videoPool.slice(-3)},()=>{var{id:e=""}=this.data.videos[this.data.swiperCurrent];e&&this.getSingleVideo(e).play()}):this.setYZData({swiperCircular:!0,swiperCurrent:1,videos:this.videoPool.slice(this.videoIndex-1,this.videoIndex+2)},()=>{var{id:e=""}=this.data.videos[this.data.swiperCurrent];e&&this.getSingleVideo(e).play()})),n.length||(this.prevListFinished=!0),r.length||c.request({path:"/wscshop/shortvideo/listStickShopNoteIds"}).then(e=>{var t=e.map(e=>({id:e}));this.videoPool.push(...t),this.nextListFinished=!1}),this.loading=!1}))},getSingleVideo(e){return this.selectComponent("#singleVideo_"+e)},clickShareLog(){var e=this.videoPool[this.videoIndex].id,t={banner_id:Object(d.b)(e,0,"share")},i=Object(r.b)("click_content",t);Object(r.a)(i)},handleSwiperChange(e){if("touch"===e.detail.source){var t=e.detail.current-this.data.swiperCurrent;"toNext"===(1===t||-2===t?"toNext":"toPrev")?(this.videoIndex+=1,!this.nextListFinished&&this.videoIndex>this.videoPool.length-4&&this.getPlaylist(this.videoPool[this.videoPool.length-1].id,"next")):(this.videoIndex-=1,!this.prevListFinished&&this.videoIndex<3&&this.getPlaylist(this.videoPool[0].id,"prev"));var i,s=this.videoPool[this.videoIndex-1],o=this.videoPool[this.videoIndex],a=this.videoPool[this.videoIndex+1],n=[];n[e.detail.current]=o,s&&(n[(i=e.detail.current,[2,0,1][i])]=s),a&&(n[function(e){return[1,2,0][e]}(e.detail.current)]=a),this.nextVideos=n,this.hasChanged=!0,this.nextListFinished||this.setYZData({coverVisible:!0,swiperCurrent:e.detail.current}),this.nextListFinished=!1}},handleSwiperAnimationfinish(){if(this.hasChanged){this.hasChanged=!1;var e=0===this.videoIndex,t=this.videoIndex===this.videoPool.length-1,i=e||t;if(this.videoPool.length>3&&i){var s,o=[];e&&(o=this.videoPool.slice(0,3),s=0),t&&(o=this.videoPool.slice(-3),s=2),this.setYZData({swiperDuration:0,coverVisible:!1,swiperCircular:!i},()=>{this.setYZData({videos:o,swiperCurrent:s,swiperDuration:300},()=>{for(var e=0;e<this.data.videos.length;e++){var{id:t}=this.data.videos[e];if(!t)break;this.data.swiperCurrent===e?this.getSingleVideo(t).play():this.getSingleVideo(t).stop()}})})}else this.setYZData({videos:this.nextVideos,coverVisible:!1,swiperCircular:!i},()=>{for(var e=0;e<this.data.videos.length;e++)if(this.data.videos[e]){var{id:t=""}=this.data.videos[e];this.data.swiperCurrent===e?this.getSingleVideo(t).play():this.getSingleVideo(t).stop()}})}},onSalesmanShareCard(){try{this.selectComponent("#share-goods").drawSalemanCard()}catch(e){}},onShareAppMessage(){var{description:e,videoCoverUrl:t}=this.data.currentItemInfo,{id:i}=this.videoPool[this.videoIndex],s=c.getKdtId(),n="packages/short-video/index?is_share=1",r="/pages/common/blank-page/index?weappSharePath="+encodeURIComponent(n)+"&kdt_id="+s;return i&&(r=a.a.add(r,{noteId:i})),this.data.salesman&&this.data.salesman.seller&&(r=Object(o.a)({url:i?a.a.add(n,{noteId:i}):n,sl:this.data.salesman.seller})),this.clickShareLog(),{title:e,path:r,imageUrl:t}},noop(){}})},gc3r:function(e,t,i){i.d(t,"b",function(){return c}),i.d(t,"a",function(){return v});var s=i("Fcif"),o=i("jA1y"),a=i("vgcL"),n=i("2wjL"),r=i("u8kV"),d=i("rDSc"),h=i("8B9M"),l=function(e,t){e||!1!==t.isNeedShareMore&&this.setYZData({salesman:t})},c=e=>{var t=Object(d.a)(Object(s.a)({},e,{path:e.url}),"url");return Object(o.c)(t)},v=function(e){var{scene:t,sst:i,gst:o,getSalesmanData:d=l,query:v}=e,u=Object(h.a)()||{},g=u.getToken()||{},{route:p="",options:I={}}=Object(r.d)(),f=v||I,m=n.a.add(p,f),P={gst:o=o||Object(a.e)(t),sst:i,sourceUrl:m},{yzUserId:w}=g;Object(a.f)({url:m,logParams:u.logger.getLogParams&&u.logger.getLogParams(),userId:w,request:c}),Object(a.a)(Object(s.a)({},P)),Object(a.b)({},d.bind(this))}}})); 
 			}); 	require("packages/short-video/index.js");
 	
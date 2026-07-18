/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx7=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx7:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx7 || [];
function gz$gwx7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_1)return __WXML_GLOBAL__.ops_cached.$gwx7_1
__WXML_GLOBAL__.ops_cached.$gwx7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-0b4b113a'])
Z([3,'__l'])
Z(z[0])
Z([[7],[3,'title']])
Z([3,'50f4f603-1'])
Z(z[1])
Z([3,'data-v-0b4b113a vue-ref'])
Z([3,'uForm'])
Z([3,'left'])
Z([1,220])
Z([[7],[3,'form']])
Z([[7],[3,'rules']])
Z([3,'50f4f603-2'])
Z([[4],[[5],[1,'default']]])
Z(z[1])
Z([1,true])
Z(z[6])
Z([3,'item1'])
Z([3,'姓名'])
Z([3,'realName'])
Z([[2,'+'],[[2,'+'],[1,'50f4f603-3'],[1,',']],[1,'50f4f603-2']])
Z(z[13])
Z(z[1])
Z([3,'__e'])
Z([3,'none'])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'realName']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'form']]]]]]]]]]])
Z([3,'请输入收货人'])
Z([[6],[[7],[3,'form']],[3,'realName']])
Z([[2,'+'],[[2,'+'],[1,'50f4f603-4'],[1,',']],[1,'50f4f603-3']])
Z(z[1])
Z(z[15])
Z(z[6])
Z(z[17])
Z([3,'手机号'])
Z([3,'phone'])
Z([[2,'+'],[[2,'+'],[1,'50f4f603-5'],[1,',']],[1,'50f4f603-2']])
Z(z[13])
Z(z[1])
Z(z[23])
Z(z[24])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'phone']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'form']]]]]]]]]]])
Z([3,'请输入手机号码'])
Z([[6],[[7],[3,'form']],[3,'phone']])
Z([[2,'+'],[[2,'+'],[1,'50f4f603-6'],[1,',']],[1,'50f4f603-5']])
Z(z[1])
Z(z[23])
Z(z[15])
Z(z[6])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'cityShow']]]]]]]]])
Z(z[17])
Z([3,'所在地区'])
Z([3,'provinceDistrict'])
Z([[2,'+'],[[2,'+'],[1,'50f4f603-7'],[1,',']],[1,'50f4f603-2']])
Z(z[13])
Z(z[1])
Z(z[23])
Z(z[24])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'provinceDistrict']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'form']]]]]]]]]]])
Z([3,'请输入所在地区'])
Z(z[15])
Z([[6],[[7],[3,'form']],[3,'provinceDistrict']])
Z([[2,'+'],[[2,'+'],[1,'50f4f603-8'],[1,',']],[1,'50f4f603-7']])
Z(z[1])
Z(z[15])
Z(z[6])
Z(z[17])
Z([3,'详细地址'])
Z([3,'detail'])
Z([[2,'+'],[[2,'+'],[1,'50f4f603-9'],[1,',']],[1,'50f4f603-2']])
Z(z[13])
Z(z[1])
Z(z[23])
Z(z[24])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'detail']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'form']]]]]]]]]]])
Z([3,'请输入详细地址'])
Z([[6],[[7],[3,'form']],[3,'detail']])
Z([[2,'+'],[[2,'+'],[1,'50f4f603-10'],[1,',']],[1,'50f4f603-9']])
Z(z[1])
Z(z[15])
Z(z[6])
Z(z[17])
Z([3,'设置默认地址'])
Z([[2,'+'],[[2,'+'],[1,'50f4f603-11'],[1,',']],[1,'50f4f603-2']])
Z(z[13])
Z([3,'#0FE06F'])
Z([3,'1'])
Z(z[1])
Z(z[23])
Z([3,'switch data-v-0b4b113a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'isDefault']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'form']]]]]]]]]]])
Z([3,'0'])
Z([3,'40'])
Z([[6],[[7],[3,'form']],[3,'isDefault']])
Z([[2,'+'],[[2,'+'],[1,'50f4f603-12'],[1,',']],[1,'50f4f603-11']])
Z(z[1])
Z(z[23])
Z(z[23])
Z(z[0])
Z([3,'确定要删除吗?'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'confirmDel']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'cancelDel']]]]]]]]])
Z([[7],[3,'showDel']])
Z(z[15])
Z([3,'标题'])
Z([3,'50f4f603-13'])
Z(z[1])
Z(z[23])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^onSelected']],[[4],[[5],[[4],[[5],[1,'onSelected']]]]]]]]])
Z([[4],[[5],[[5],[[5],[1,0]],[1,0]],[1,0]]])
Z([[7],[3,'showSheetView']])
Z([3,'50f4f603-14'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_1);return __WXML_GLOBAL__.ops_cached.$gwx7_1
}
function gz$gwx7_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_2)return __WXML_GLOBAL__.ops_cached.$gwx7_2
__WXML_GLOBAL__.ops_cached.$gwx7_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSheetView']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_2);return __WXML_GLOBAL__.ops_cached.$gwx7_2
}
function gz$gwx7_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_3)return __WXML_GLOBAL__.ops_cached.$gwx7_3
__WXML_GLOBAL__.ops_cached.$gwx7_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-1129e512'])
Z([3,'__l'])
Z(z[0])
Z([[7],[3,'title']])
Z([3,'14133e34-1'])
Z(z[1])
Z([3,'__e'])
Z(z[6])
Z(z[6])
Z([3,'data-v-1129e512 vue-ref'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^init']],[[4],[[5],[[4],[[5],[1,'mescrollInit']]]]]]]],[[4],[[5],[[5],[1,'^down']],[[4],[[5],[[4],[[5],[1,'downCallback']]]]]]]],[[4],[[5],[[5],[1,'^up']],[[4],[[5],[[4],[[5],[1,'upCallback']]]]]]]]])
Z([3,'mescrollRef'])
Z([1,false])
Z([3,'20'])
Z([[7],[3,'upOption']])
Z([3,'14133e34-2'])
Z([[4],[[5],[1,'default']]])
Z([3,'__i0__'])
Z([3,'item'])
Z([[7],[3,'dataList']])
Z([3,'id'])
Z(z[6])
Z([3,'list data-v-1129e512'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'saveAddress']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'dataList']],[1,'id']],[[6],[[7],[3,'item']],[3,'id']]]]]]]]]]]]]]]])
Z(z[6])
Z([3,'icon data-v-1129e512'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'edit']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'dataList']],[1,'id']],[[6],[[7],[3,'item']],[3,'id']]],[1,'id']]]]]]]]]]]]]]])
Z(z[1])
Z(z[0])
Z([3,'#222429'])
Z([3,'edit-pen'])
Z([3,'40'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'14133e34-3-'],[[7],[3,'__i0__']]],[1,',']],[1,'14133e34-2']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_3);return __WXML_GLOBAL__.ops_cached.$gwx7_3
}
function gz$gwx7_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_4)return __WXML_GLOBAL__.ops_cached.$gwx7_4
__WXML_GLOBAL__.ops_cached.$gwx7_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-00e502e0'])
Z([3,'__l'])
Z(z[0])
Z([[7],[3,'title']])
Z([3,'1bba5714-1'])
Z([3,'box data-v-00e502e0'])
Z([3,'#fff'])
Z(z[1])
Z([3,'__e'])
Z(z[8])
Z(z[6])
Z(z[0])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^search']],[[4],[[5],[[4],[[5],[1,'search']]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'keyword']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'56'])
Z([3,'请输入关键词搜索'])
Z(z[6])
Z([1,false])
Z([[7],[3,'keyword']])
Z([3,'1bba5714-2'])
Z(z[1])
Z(z[8])
Z(z[8])
Z(z[8])
Z([3,'data-v-00e502e0 vue-ref'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^init']],[[4],[[5],[[4],[[5],[1,'mescrollInit']]]]]]]],[[4],[[5],[[5],[1,'^down']],[[4],[[5],[[4],[[5],[1,'downCallback']]]]]]]],[[4],[[5],[[5],[1,'^up']],[[4],[[5],[[4],[[5],[1,'upCallback']]]]]]]]])
Z([3,'mescrollRef'])
Z([3,'300'])
Z([[7],[3,'upOption']])
Z([3,'1bba5714-3'])
Z([[4],[[5],[1,'default']]])
Z(z[1])
Z(z[8])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^storeInfo']],[[4],[[5],[[4],[[5],[1,'storeInfo']]]]]]]]])
Z([[7],[3,'dataList']])
Z([[2,'+'],[[2,'+'],[1,'1bba5714-4'],[1,',']],[1,'1bba5714-3']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_4);return __WXML_GLOBAL__.ops_cached.$gwx7_4
}
function gz$gwx7_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_5)return __WXML_GLOBAL__.ops_cached.$gwx7_5
__WXML_GLOBAL__.ops_cached.$gwx7_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-8bcf8838'])
Z([3,'__l'])
Z(z[0])
Z([[7],[3,'title']])
Z([3,'ee207cbc-1'])
Z([3,'box data-v-8bcf8838'])
Z([3,'rightStatus data-v-8bcf8838'])
Z([[2,'=='],[[6],[[7],[3,'info']],[3,'orderState']],[1,0]])
Z([1,true])
Z(z[1])
Z([3,'__e'])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^finish']],[[4],[[5],[[4],[[5],[1,'finish']]]]]]]]])
Z([3,'mm:ss'])
Z([[2,'*'],[[6],[[7],[3,'info']],[3,'redisTime']],[1,1000]])
Z([3,'ee207cbc-2'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'info']],[3,'storeState']],[1,0]],[[2,'!='],[[6],[[7],[3,'info']],[3,'orderState']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'info']],[3,'storeState']],[1,1]])
Z([[2,'!='],[[6],[[7],[3,'info']],[3,'storeState']],[1,1]])
Z(z[18])
Z(z[18])
Z(z[17])
Z(z[1])
Z(z[0])
Z([3,'1'])
Z([3,'column'])
Z(z[8])
Z([3,'ee207cbc-3'])
Z([[4],[[5],[1,'default']]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'logisticsData']],[3,'data']])
Z(z[29])
Z(z[1])
Z(z[0])
Z([[6],[[7],[3,'item']],[3,'context']])
Z([[6],[[7],[3,'item']],[3,'time']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'ee207cbc-4-'],[[7],[3,'index']]],[1,',']],[1,'ee207cbc-3']])
Z([3,'bottom data-v-8bcf8838'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[7],[3,'info']],[3,'orderState']],[1,0]],[[2,'!='],[[6],[[7],[3,'info']],[3,'orderState']],[1,3]]],[[2,'!='],[[6],[[7],[3,'info']],[3,'orderState']],[1,4]]],[[2,'!='],[[6],[[7],[3,'info']],[3,'orderState']],[1,5]]])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx7_5);return __WXML_GLOBAL__.ops_cached.$gwx7_5
}
function gz$gwx7_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_6)return __WXML_GLOBAL__.ops_cached.$gwx7_6
__WXML_GLOBAL__.ops_cached.$gwx7_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-4f14947c'])
Z([3,'__l'])
Z(z[0])
Z([[7],[3,'title']])
Z([3,'d90307ec-1'])
Z([3,'box data-v-4f14947c'])
Z([[7],[3,'data']])
Z(z[1])
Z([3,'__e'])
Z(z[8])
Z([3,'50'])
Z(z[0])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'changeNum']]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'amount']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'data']]]]]]]]]]])
Z(z[10])
Z([1,1])
Z([[6],[[7],[3,'data']],[3,'amount']])
Z([3,'d90307ec-2'])
Z([[7],[3,'item']])
Z([3,'index'])
Z([3,'data'])
Z(z[17])
Z([3,'id'])
Z([3,'info data-v-4f14947c'])
Z([[6],[[7],[3,'data']],[3,'twoSpecification']])
Z(z[1])
Z(z[8])
Z(z[8])
Z(z[10])
Z(z[0])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[[5],[1,'changeNum']],[[4],[[5],[[5],[1,'$event']],[[7],[3,'index']]]]]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'amount']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'item']],[1,'id']],[[6],[[7],[3,'data']],[3,'id']]]]]]]]]]]]]]]])
Z(z[10])
Z(z[14])
Z([3,'23'])
Z(z[15])
Z([[2,'+'],[1,'d90307ec-3-'],[[7],[3,'index']]])
Z(z[1])
Z(z[8])
Z(z[8])
Z(z[0])
Z([[7],[3,'columns']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'confirm']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'cancel']]]]]]]]])
Z([3,'label'])
Z([[7],[3,'show']])
Z([3,'d90307ec-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_6);return __WXML_GLOBAL__.ops_cached.$gwx7_6
}
function gz$gwx7_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_7)return __WXML_GLOBAL__.ops_cached.$gwx7_7
__WXML_GLOBAL__.ops_cached.$gwx7_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-1b810448'])
Z([3,'__l'])
Z(z[0])
Z([[7],[3,'title']])
Z([3,'54a005be-1'])
Z([3,'u-page data-v-1b810448'])
Z(z[1])
Z([3,'__e'])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'radiovalue1']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'row'])
Z([[7],[3,'radiovalue1']])
Z([3,'54a005be-2'])
Z([[4],[[5],[1,'default']]])
Z(z[1])
Z(z[0])
Z([[9],[[8],'margin',[1,'0 10px']],[[8],'fontWeight',[1,'600']]])
Z([3,'30'])
Z([3,'退货退款'])
Z(z[17])
Z([3,'0'])
Z(z[17])
Z(z[20])
Z([[2,'+'],[[2,'+'],[1,'54a005be-3'],[1,',']],[1,'54a005be-2']])
Z(z[1])
Z(z[0])
Z(z[16])
Z(z[17])
Z([3,'换货'])
Z(z[17])
Z([3,'1'])
Z(z[17])
Z(z[30])
Z([[2,'+'],[[2,'+'],[1,'54a005be-4'],[1,',']],[1,'54a005be-2']])
Z(z[1])
Z(z[0])
Z(z[16])
Z(z[17])
Z([3,'退款'])
Z(z[17])
Z([3,'2'])
Z(z[17])
Z(z[40])
Z([[2,'+'],[[2,'+'],[1,'54a005be-5'],[1,',']],[1,'54a005be-2']])
Z(z[1])
Z(z[7])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'refundState']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'300'])
Z([3,'请输入备注'])
Z([[7],[3,'refundState']])
Z([3,'54a005be-6'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_7);return __WXML_GLOBAL__.ops_cached.$gwx7_7
}
function gz$gwx7_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_8)return __WXML_GLOBAL__.ops_cached.$gwx7_8
__WXML_GLOBAL__.ops_cached.$gwx7_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-71bf3ec6'])
Z([3,'__l'])
Z(z[0])
Z([[7],[3,'title']])
Z([3,'73adca00-1'])
Z([3,'box data-v-71bf3ec6'])
Z(z[1])
Z([3,'__e'])
Z(z[7])
Z(z[0])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'bannerClick']]]]]]]],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z([1,400])
Z([1,true])
Z([3,'imageUrl'])
Z([[7],[3,'bannerList']])
Z([1,30])
Z([3,'73adca00-2'])
Z([[4],[[5],[1,'indicator']]])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g1']],[1,0]])
Z([3,'__i0__'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'g2']],[1,0]])
Z([3,'productList data-v-71bf3ec6'])
Z([3,'topLabel data-v-71bf3ec6'])
Z([3,'label data-v-71bf3ec6'])
Z([[2,'=='],[[7],[3,'num']],[1,0]])
Z(z[1])
Z(z[7])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[1,'sales']],[[4],[[5],[1,1]]]]]]]]]]])
Z([3,'arrow-down'])
Z([3,'22'])
Z([3,'73adca00-3'])
Z([[2,'=='],[[7],[3,'num']],[1,1]])
Z(z[1])
Z(z[7])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[1,'sales']],[[4],[[5],[1,0]]]]]]]]]]])
Z([3,'arrow-up'])
Z(z[32])
Z([3,'73adca00-4'])
Z(z[25])
Z([3,'width:100rpx;'])
Z([[2,'=='],[[7],[3,'num1']],[1,2]])
Z(z[1])
Z(z[7])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[1,'changePrice']],[[4],[[5],[1,3]]]]]]]]]]])
Z(z[31])
Z(z[32])
Z([3,'73adca00-5'])
Z([[2,'=='],[[7],[3,'num1']],[1,3]])
Z(z[1])
Z(z[7])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[1,'changePrice']],[[4],[[5],[1,2]]]]]]]]]]])
Z(z[39])
Z(z[32])
Z([3,'73adca00-6'])
Z(z[1])
Z(z[7])
Z(z[7])
Z(z[7])
Z([3,'data-v-71bf3ec6 vue-ref'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^init']],[[4],[[5],[[4],[[5],[1,'mescrollInit']]]]]]]],[[4],[[5],[[5],[1,'^down']],[[4],[[5],[[4],[[5],[1,'downCallback']]]]]]]],[[4],[[5],[[5],[1,'^up']],[[4],[[5],[[4],[[5],[1,'upCallback']]]]]]]]])
Z([3,'mescrollRef'])
Z([3,'940'])
Z([[7],[3,'upOption']])
Z([3,'73adca00-7'])
Z([[4],[[5],[1,'default']]])
Z(z[1])
Z(z[7])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^goInfo']],[[4],[[5],[[4],[[5],[1,'goInfo']]]]]]]]])
Z([[7],[3,'dataList']])
Z([[2,'+'],[[2,'+'],[1,'73adca00-8'],[1,',']],[1,'73adca00-7']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_8);return __WXML_GLOBAL__.ops_cached.$gwx7_8
}
function gz$gwx7_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_9)return __WXML_GLOBAL__.ops_cached.$gwx7_9
__WXML_GLOBAL__.ops_cached.$gwx7_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-11359d5e'])
Z([3,'__l'])
Z(z[0])
Z([[7],[3,'title']])
Z([3,'157e8f68-1'])
Z(z[1])
Z([3,'__e'])
Z(z[6])
Z(z[6])
Z(z[0])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^updateList']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_sync']],[[4],[[5],[[5],[[5],[1,'$0']],[1,'dataList']],[1,'$event']]]],[[4],[[5],[1,'']]]]]]]]]],[[4],[[5],[[5],[1,'^goInfo']],[[4],[[5],[[4],[[5],[1,'goInfo']]]]]]]],[[4],[[5],[[5],[1,'^del']],[[4],[[5],[[4],[[5],[1,'del']]]]]]]]])
Z([[7],[3,'dataList']])
Z([3,'157e8f68-2'])
Z(z[1])
Z(z[6])
Z(z[6])
Z(z[0])
Z([3,'确定要删除吗?'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'confirmDel']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'cancelDel']]]]]]]]])
Z([[7],[3,'showDel']])
Z([1,true])
Z([3,'标题'])
Z([3,'157e8f68-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_9);return __WXML_GLOBAL__.ops_cached.$gwx7_9
}
function gz$gwx7_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_10)return __WXML_GLOBAL__.ops_cached.$gwx7_10
__WXML_GLOBAL__.ops_cached.$gwx7_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-236f3994'])
Z([3,'__l'])
Z(z[0])
Z([[7],[3,'title']])
Z([3,'4a7879f2-1'])
Z([3,'box data-v-236f3994'])
Z(z[1])
Z([3,'__e'])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z([1,800])
Z([3,'aspectFit'])
Z([1,true])
Z([[7],[3,'bannerList']])
Z([1,30])
Z([3,'4a7879f2-2'])
Z(z[1])
Z(z[7])
Z([3,'50'])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'num']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z(z[18])
Z([1,1])
Z([3,'23'])
Z([[7],[3,'num']])
Z([3,'4a7879f2-3'])
Z(z[7])
Z([3,'shopCarIcon data-v-236f3994'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'goShopCar']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[1])
Z([3,'rightIcon data-v-236f3994'])
Z([3,'#fff'])
Z([3,'shopping-cart-fill'])
Z([3,'80'])
Z([3,'4a7879f2-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_10);return __WXML_GLOBAL__.ops_cached.$gwx7_10
}
function gz$gwx7_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_11)return __WXML_GLOBAL__.ops_cached.$gwx7_11
__WXML_GLOBAL__.ops_cached.$gwx7_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-91e94802'])
Z([3,'__l'])
Z(z[0])
Z([[7],[3,'title']])
Z([3,'2a60a4e7-1'])
Z([3,'box data-v-91e94802'])
Z(z[1])
Z([3,'rightIcon data-v-91e94802'])
Z([3,'#242424'])
Z([3,'arrow-right'])
Z([3,'24'])
Z([3,'2a60a4e7-2'])
Z(z[1])
Z([3,'__e'])
Z(z[13])
Z(z[13])
Z([3,'data-v-91e94802 vue-ref'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^init']],[[4],[[5],[[4],[[5],[1,'mescrollInit']]]]]]]],[[4],[[5],[[5],[1,'^down']],[[4],[[5],[[4],[[5],[1,'downCallback']]]]]]]],[[4],[[5],[[5],[1,'^up']],[[4],[[5],[[4],[[5],[1,'upCallback']]]]]]]]])
Z([3,'mescrollRef'])
Z([1,false])
Z([3,'20'])
Z([[7],[3,'upOption']])
Z([3,'2a60a4e7-3'])
Z([[4],[[5],[1,'default']]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_11);return __WXML_GLOBAL__.ops_cached.$gwx7_11
}
__WXML_GLOBAL__.ops_set.$gwx7=z;
__WXML_GLOBAL__.ops_init.$gwx7=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/shop/addAddress.wxml','./pages/shop/address/zxp-uniRegionSheet.wxml','./pages/shop/addressList.wxml','./pages/shop/allStore.wxml','./pages/shop/orderDetails.wxml','./pages/shop/orderInfo.wxml','./pages/shop/refund.wxml','./pages/shop/shop.wxml','./pages/shop/shopCar.wxml','./pages/shop/shopInfo.wxml','./pages/shop/storeSort.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(oB,xC)
var oD=_mz(z,'u--form',['bind:__l',5,'class',1,'data-ref',2,'labelPosition',3,'labelWidth',4,'model',5,'rules',6,'vueId',7,'vueSlots',8],[],e,s,gg)
var fE=_mz(z,'u-form-item',['bind:__l',14,'borderBottom',1,'class',2,'data-ref',3,'label',4,'prop',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var cF=_mz(z,'u--input',['bind:__l',22,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'placeholder',5,'value',6,'vueId',7],[],e,s,gg)
_(fE,cF)
_(oD,fE)
var hG=_mz(z,'u-form-item',['bind:__l',30,'borderBottom',1,'class',2,'data-ref',3,'label',4,'prop',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var oH=_mz(z,'u--input',['bind:__l',38,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'placeholder',5,'value',6,'vueId',7],[],e,s,gg)
_(hG,oH)
_(oD,hG)
var cI=_mz(z,'u-form-item',['bind:__l',46,'bind:click',1,'borderBottom',2,'class',3,'data-event-opts',4,'data-ref',5,'label',6,'prop',7,'vueId',8,'vueSlots',9],[],e,s,gg)
var oJ=_mz(z,'u--input',['bind:__l',56,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'placeholder',5,'readonly',6,'value',7,'vueId',8],[],e,s,gg)
_(cI,oJ)
_(oD,cI)
var lK=_mz(z,'u-form-item',['bind:__l',65,'borderBottom',1,'class',2,'data-ref',3,'label',4,'prop',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var aL=_mz(z,'u--input',['bind:__l',73,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'placeholder',5,'value',6,'vueId',7],[],e,s,gg)
_(lK,aL)
_(oD,lK)
var tM=_mz(z,'u-form-item',['bind:__l',81,'borderBottom',1,'class',2,'data-ref',3,'label',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var eN=_mz(z,'u-switch',['activeColor',88,'activeValue',1,'bind:__l',2,'bind:input',3,'class',4,'data-event-opts',5,'inactiveValue',6,'size',7,'value',8,'vueId',9],[],e,s,gg)
_(tM,eN)
_(oD,tM)
_(oB,oD)
var bO=_mz(z,'u-modal',['bind:__l',98,'bind:cancel',1,'bind:confirm',2,'class',3,'content',4,'data-event-opts',5,'show',6,'showCancelButton',7,'title',8,'vueId',9],[],e,s,gg)
_(oB,bO)
var oP=_mz(z,'uni-region-sheet',['bind:__l',108,'bind:onSelected',1,'class',2,'data-event-opts',3,'defaultIndexs',4,'showSheetView',5,'vueId',6],[],e,s,gg)
_(oB,oP)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx7_2()
var oR=_v()
_(r,oR)
if(_oz(z,0,e,s,gg)){oR.wxVkey=1
}
oR.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx7_3()
var cT=_n('view')
_rz(z,cT,'class',0,e,s,gg)
var hU=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(cT,hU)
var oV=_mz(z,'mescroll-uni',['bind:__l',5,'bind:down',1,'bind:init',2,'bind:up',3,'class',4,'data-event-opts',5,'data-ref',6,'fixed',7,'top',8,'up',9,'vueId',10,'vueSlots',11],[],e,s,gg)
var cW=_v()
_(oV,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_mz(z,'view',['bindtap',21,'class',1,'data-event-opts',2],[],aZ,lY,gg)
var o4=_mz(z,'view',['catchtap',24,'class',1,'data-event-opts',2],[],aZ,lY,gg)
var x5=_mz(z,'u-icon',['bind:__l',27,'class',1,'color',2,'name',3,'size',4,'vueId',5],[],aZ,lY,gg)
_(o4,x5)
_(b3,o4)
_(t1,b3)
return t1
}
cW.wxXCkey=4
_2z(z,19,oX,e,s,gg,cW,'item','__i0__','id')
_(cT,oV)
_(r,cT)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx7_4()
var f7=_n('view')
_rz(z,f7,'class',0,e,s,gg)
var c8=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(f7,c8)
var h9=_n('view')
_rz(z,h9,'class',5,e,s,gg)
var o0=_mz(z,'u-search',['bgColor',6,'bind:__l',1,'bind:input',2,'bind:search',3,'borderColor',4,'class',5,'data-event-opts',6,'height',7,'placeholder',8,'searchIconColor',9,'showAction',10,'value',11,'vueId',12],[],e,s,gg)
_(h9,o0)
var cAB=_mz(z,'mescroll-uni',['bind:__l',19,'bind:down',1,'bind:init',2,'bind:up',3,'class',4,'data-event-opts',5,'data-ref',6,'top',7,'up',8,'vueId',9,'vueSlots',10],[],e,s,gg)
var oBB=_mz(z,'store-list',['bind:__l',30,'bind:storeInfo',1,'class',2,'data-event-opts',3,'list',4,'vueId',5],[],e,s,gg)
_(cAB,oBB)
_(h9,cAB)
_(f7,h9)
_(r,f7)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx7_5()
var aDB=_n('view')
_rz(z,aDB,'class',0,e,s,gg)
var eFB=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(aDB,eFB)
var bGB=_n('view')
_rz(z,bGB,'class',5,e,s,gg)
var fKB=_n('view')
_rz(z,fKB,'class',6,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,7,e,s,gg)){cLB.wxVkey=1
var cOB=_mz(z,'u-count-down',['autoStart',8,'bind:__l',1,'bind:finish',2,'class',3,'data-event-opts',4,'format',5,'time',6,'vueId',7],[],e,s,gg)
_(cLB,cOB)
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,16,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(fKB,oNB)
if(_oz(z,17,e,s,gg)){oNB.wxVkey=1
}
cLB.wxXCkey=1
cLB.wxXCkey=3
hMB.wxXCkey=1
oNB.wxXCkey=1
_(bGB,fKB)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,18,e,s,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,19,e,s,gg)){xIB.wxVkey=1
}
var oJB=_v()
_(bGB,oJB)
if(_oz(z,20,e,s,gg)){oJB.wxVkey=1
}
oHB.wxXCkey=1
xIB.wxXCkey=1
oJB.wxXCkey=1
_(aDB,bGB)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,21,e,s,gg)){tEB.wxVkey=1
var oPB=_mz(z,'u-steps',['bind:__l',22,'class',1,'current',2,'direction',3,'dot',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_mz(z,'u-steps-item',['bind:__l',33,'class',1,'desc',2,'title',3,'vueId',4],[],eTB,tSB,gg)
_(bUB,xWB)
return bUB
}
lQB.wxXCkey=4
_2z(z,31,aRB,e,s,gg,lQB,'item','index','index')
_(tEB,oPB)
}
var oXB=_n('view')
_rz(z,oXB,'class',38,e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,39,e,s,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,40,e,s,gg)){cZB.wxVkey=1
}
fYB.wxXCkey=1
cZB.wxXCkey=1
_(aDB,oXB)
tEB.wxXCkey=1
tEB.wxXCkey=3
_(r,aDB)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx7_6()
var o2B=_n('view')
_rz(z,o2B,'class',0,e,s,gg)
var c3B=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(o2B,c3B)
var o4B=_n('view')
_rz(z,o4B,'class',5,e,s,gg)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,6,e,s,gg)){l5B.wxVkey=1
var t7B=_mz(z,'u-number-box',['bind:__l',7,'bind:change',1,'bind:input',2,'buttonSize',3,'class',4,'data-event-opts',5,'inputWidth',6,'min',7,'value',8,'vueId',9],[],e,s,gg)
_(l5B,t7B)
}
var a6B=_v()
_(o4B,a6B)
if(_oz(z,17,e,s,gg)){a6B.wxVkey=1
var e8B=_v()
_(a6B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_n('view')
_rz(z,cDC,'class',22,xAC,o0B,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,23,xAC,o0B,gg)){hEC.wxVkey=1
}
var oFC=_mz(z,'u-number-box',['bind:__l',24,'bind:change',1,'bind:input',2,'buttonSize',3,'class',4,'data-event-opts',5,'inputWidth',6,'min',7,'size',8,'value',9,'vueId',10],[],xAC,o0B,gg)
_(cDC,oFC)
hEC.wxXCkey=1
_(oBC,cDC)
return oBC
}
e8B.wxXCkey=4
_2z(z,20,b9B,e,s,gg,e8B,'data','index','id')
}
l5B.wxXCkey=1
l5B.wxXCkey=3
a6B.wxXCkey=1
a6B.wxXCkey=3
_(o2B,o4B)
var cGC=_mz(z,'u-picker',['bind:__l',35,'bind:cancel',1,'bind:confirm',2,'class',3,'columns',4,'data-event-opts',5,'keyName',6,'show',7,'vueId',8],[],e,s,gg)
_(o2B,cGC)
_(r,o2B)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx7_7()
var lIC=_n('view')
_rz(z,lIC,'class',0,e,s,gg)
var aJC=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(lIC,aJC)
var tKC=_n('view')
_rz(z,tKC,'class',5,e,s,gg)
var eLC=_mz(z,'u-radio-group',['bind:__l',6,'bind:input',1,'class',2,'data-event-opts',3,'placement',4,'value',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var bMC=_mz(z,'u-radio',['bind:__l',14,'class',1,'customStyle',2,'iconSize',3,'label',4,'labelSize',5,'name',6,'size',7,'value',8,'vueId',9],[],e,s,gg)
_(eLC,bMC)
var oNC=_mz(z,'u-radio',['bind:__l',24,'class',1,'customStyle',2,'iconSize',3,'label',4,'labelSize',5,'name',6,'size',7,'value',8,'vueId',9],[],e,s,gg)
_(eLC,oNC)
var xOC=_mz(z,'u-radio',['bind:__l',34,'class',1,'customStyle',2,'iconSize',3,'label',4,'labelSize',5,'name',6,'size',7,'value',8,'vueId',9],[],e,s,gg)
_(eLC,xOC)
_(tKC,eLC)
var oPC=_mz(z,'u--textarea',['bind:__l',44,'bind:input',1,'class',2,'data-event-opts',3,'height',4,'placeholder',5,'value',6,'vueId',7],[],e,s,gg)
_(tKC,oPC)
_(lIC,tKC)
_(r,lIC)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx7_8()
var cRC=_n('view')
_rz(z,cRC,'class',0,e,s,gg)
var hSC=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(cRC,hSC)
var oTC=_n('view')
_rz(z,oTC,'class',5,e,s,gg)
var oVC=_mz(z,'u-swiper',['bind:__l',6,'bind:change',1,'bind:click',2,'class',3,'data-event-opts',4,'height',5,'indicator',6,'keyName',7,'list',8,'radius',9,'vueId',10,'vueSlots',11],[],e,s,gg)
_(oTC,oVC)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,18,e,s,gg)){cUC.wxVkey=1
var lWC=_v()
_(cUC,lWC)
var aXC=function(eZC,tYC,b1C,gg){
var x3C=_v()
_(b1C,x3C)
if(_oz(z,22,eZC,tYC,gg)){x3C.wxVkey=1
}
x3C.wxXCkey=1
return b1C
}
lWC.wxXCkey=2
_2z(z,21,aXC,e,s,gg,lWC,'item','__i0__','')
}
var o4C=_n('view')
_rz(z,o4C,'class',23,e,s,gg)
var f5C=_n('view')
_rz(z,f5C,'class',24,e,s,gg)
var c6C=_n('view')
_rz(z,c6C,'class',25,e,s,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,26,e,s,gg)){h7C.wxVkey=1
var c9C=_mz(z,'u-icon',['bind:__l',27,'bind:click',1,'class',2,'data-event-opts',3,'name',4,'size',5,'vueId',6],[],e,s,gg)
_(h7C,c9C)
}
var o8C=_v()
_(c6C,o8C)
if(_oz(z,34,e,s,gg)){o8C.wxVkey=1
var o0C=_mz(z,'u-icon',['bind:__l',35,'bind:click',1,'class',2,'data-event-opts',3,'name',4,'size',5,'vueId',6],[],e,s,gg)
_(o8C,o0C)
}
h7C.wxXCkey=1
h7C.wxXCkey=3
o8C.wxXCkey=1
o8C.wxXCkey=3
_(f5C,c6C)
var lAD=_mz(z,'view',['class',42,'style',1],[],e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,44,e,s,gg)){aBD.wxVkey=1
var eDD=_mz(z,'u-icon',['bind:__l',45,'bind:click',1,'class',2,'data-event-opts',3,'name',4,'size',5,'vueId',6],[],e,s,gg)
_(aBD,eDD)
}
var tCD=_v()
_(lAD,tCD)
if(_oz(z,52,e,s,gg)){tCD.wxVkey=1
var bED=_mz(z,'u-icon',['bind:__l',53,'bind:click',1,'class',2,'data-event-opts',3,'name',4,'size',5,'vueId',6],[],e,s,gg)
_(tCD,bED)
}
aBD.wxXCkey=1
aBD.wxXCkey=3
tCD.wxXCkey=1
tCD.wxXCkey=3
_(f5C,lAD)
_(o4C,f5C)
var oFD=_mz(z,'mescroll-uni',['bind:__l',60,'bind:down',1,'bind:init',2,'bind:up',3,'class',4,'data-event-opts',5,'data-ref',6,'top',7,'up',8,'vueId',9,'vueSlots',10],[],e,s,gg)
var xGD=_mz(z,'product-list1',['bind:__l',71,'bind:goInfo',1,'class',2,'data-event-opts',3,'list',4,'vueId',5],[],e,s,gg)
_(oFD,xGD)
_(o4C,oFD)
_(oTC,o4C)
cUC.wxXCkey=1
_(cRC,oTC)
_(r,cRC)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx7_9()
var fID=_n('view')
_rz(z,fID,'class',0,e,s,gg)
var cJD=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(fID,cJD)
var hKD=_mz(z,'shop-car',['bind:__l',5,'bind:del',1,'bind:goInfo',2,'bind:updateList',3,'class',4,'data-event-opts',5,'list',6,'vueId',7],[],e,s,gg)
_(fID,hKD)
var oLD=_mz(z,'u-modal',['bind:__l',13,'bind:cancel',1,'bind:confirm',2,'class',3,'content',4,'data-event-opts',5,'show',6,'showCancelButton',7,'title',8,'vueId',9],[],e,s,gg)
_(fID,oLD)
_(r,fID)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx7_10()
var oND=_n('view')
_rz(z,oND,'class',0,e,s,gg)
var lOD=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(oND,lOD)
var aPD=_n('view')
_rz(z,aPD,'class',5,e,s,gg)
var tQD=_mz(z,'u-swiper',['bind:__l',6,'bind:change',1,'class',2,'data-event-opts',3,'height',4,'imgMode',5,'indicator',6,'list',7,'radius',8,'vueId',9],[],e,s,gg)
_(aPD,tQD)
var eRD=_mz(z,'u-number-box',['bind:__l',16,'bind:input',1,'buttonSize',2,'class',3,'data-event-opts',4,'inputWidth',5,'min',6,'size',7,'value',8,'vueId',9],[],e,s,gg)
_(aPD,eRD)
_(oND,aPD)
var bSD=_mz(z,'view',['bindtap',26,'class',1,'data-event-opts',2],[],e,s,gg)
var oTD=_mz(z,'u-icon',['bind:__l',29,'class',1,'color',2,'name',3,'size',4,'vueId',5],[],e,s,gg)
_(bSD,oTD)
_(oND,bSD)
_(r,oND)
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx7_11()
var oVD=_n('view')
_rz(z,oVD,'class',0,e,s,gg)
var fWD=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(oVD,fWD)
var cXD=_n('view')
_rz(z,cXD,'class',5,e,s,gg)
var hYD=_mz(z,'u-icon',['bind:__l',6,'class',1,'color',2,'name',3,'size',4,'vueId',5],[],e,s,gg)
_(cXD,hYD)
var oZD=_mz(z,'mescroll-uni',['bind:__l',12,'bind:down',1,'bind:init',2,'bind:up',3,'class',4,'data-event-opts',5,'data-ref',6,'fixed',7,'top',8,'up',9,'vueId',10,'vueSlots',11],[],e,s,gg)
_(cXD,oZD)
_(oVD,cXD)
_(r,oVD)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/shop/addAddress.json'] = {"navigationBarTitleText":"收货地址","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u--form":"/uni_modules/uview-ui/components/u--form/u--form","u-form-item":"/uni_modules/uview-ui/components/u-form-item/u-form-item","u--input":"/uni_modules/uview-ui/components/u--input/u--input","u-switch":"/uni_modules/uview-ui/components/u-switch/u-switch","u-modal":"/uni_modules/uview-ui/components/u-modal/u-modal","uni-region-sheet":"/pages/shop/address/zxp-uniRegionSheet","van-cell":"/wxcomponents/vant/cell/index","van-icon":"/wxcomponents/vant/icon/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","navbar":"/components/navbar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/shop/addAddress.wxml'] = [$gwx7, './pages/shop/addAddress.wxml'];else __wxAppCode__['pages/shop/addAddress.wxml'] = $gwx7( './pages/shop/addAddress.wxml' );
		__wxAppCode__['pages/shop/address/zxp-uniRegionSheet.json'] = {"component":true,"usingComponents":{"van-cell":"/wxcomponents/vant/cell/index","van-icon":"/wxcomponents/vant/icon/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","navbar":"/components/navbar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/shop/address/zxp-uniRegionSheet.wxml'] = [$gwx7, './pages/shop/address/zxp-uniRegionSheet.wxml'];else __wxAppCode__['pages/shop/address/zxp-uniRegionSheet.wxml'] = $gwx7( './pages/shop/address/zxp-uniRegionSheet.wxml' );
		__wxAppCode__['pages/shop/addressList.json'] = {"navigationBarTitleText":"修改地址","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"mescroll-uni":"/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni","u-icon":"/uni_modules/uview-ui/components/u-icon/u-icon","van-cell":"/wxcomponents/vant/cell/index","van-icon":"/wxcomponents/vant/icon/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","navbar":"/components/navbar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/shop/addressList.wxml'] = [$gwx7, './pages/shop/addressList.wxml'];else __wxAppCode__['pages/shop/addressList.wxml'] = $gwx7( './pages/shop/addressList.wxml' );
		__wxAppCode__['pages/shop/allStore.json'] = {"navigationBarTitleText":"店铺列表","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-search":"/uni_modules/uview-ui/components/u-search/u-search","mescroll-uni":"/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni","store-list":"/common/shop/storeList","van-cell":"/wxcomponents/vant/cell/index","van-icon":"/wxcomponents/vant/icon/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","navbar":"/components/navbar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/shop/allStore.wxml'] = [$gwx7, './pages/shop/allStore.wxml'];else __wxAppCode__['pages/shop/allStore.wxml'] = $gwx7( './pages/shop/allStore.wxml' );
		__wxAppCode__['pages/shop/orderDetails.json'] = {"navigationBarTitleText":"订单详情","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-count-down":"/uni_modules/uview-ui/components/u-count-down/u-count-down","u-steps":"/uni_modules/uview-ui/components/u-steps/u-steps","u-steps-item":"/uni_modules/uview-ui/components/u-steps-item/u-steps-item","van-cell":"/wxcomponents/vant/cell/index","van-icon":"/wxcomponents/vant/icon/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","navbar":"/components/navbar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/shop/orderDetails.wxml'] = [$gwx7, './pages/shop/orderDetails.wxml'];else __wxAppCode__['pages/shop/orderDetails.wxml'] = $gwx7( './pages/shop/orderDetails.wxml' );
		__wxAppCode__['pages/shop/orderInfo.json'] = {"navigationBarTitleText":"确认订单","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-number-box":"/uni_modules/uview-ui/components/u-number-box/u-number-box","u-picker":"/uni_modules/uview-ui/components/u-picker/u-picker","van-cell":"/wxcomponents/vant/cell/index","van-icon":"/wxcomponents/vant/icon/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","navbar":"/components/navbar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/shop/orderInfo.wxml'] = [$gwx7, './pages/shop/orderInfo.wxml'];else __wxAppCode__['pages/shop/orderInfo.wxml'] = $gwx7( './pages/shop/orderInfo.wxml' );
		__wxAppCode__['pages/shop/refund.json'] = {"navigationBarTitleText":"申请退款","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-radio-group":"/uni_modules/uview-ui/components/u-radio-group/u-radio-group","u-radio":"/uni_modules/uview-ui/components/u-radio/u-radio","u--textarea":"/uni_modules/uview-ui/components/u--textarea/u--textarea","header1":"/common/header","van-cell":"/wxcomponents/vant/cell/index","van-icon":"/wxcomponents/vant/icon/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","navbar":"/components/navbar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/shop/refund.wxml'] = [$gwx7, './pages/shop/refund.wxml'];else __wxAppCode__['pages/shop/refund.wxml'] = $gwx7( './pages/shop/refund.wxml' );
		__wxAppCode__['pages/shop/shop.json'] = {"navigationBarTitleText":"商城","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-swiper":"/uni_modules/uview-ui/components/u-swiper/u-swiper","u-icon":"/uni_modules/uview-ui/components/u-icon/u-icon","mescroll-uni":"/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni","header1":"/common/header","product-list1":"/common/shop/productList1","van-cell":"/wxcomponents/vant/cell/index","van-icon":"/wxcomponents/vant/icon/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","navbar":"/components/navbar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/shop/shop.wxml'] = [$gwx7, './pages/shop/shop.wxml'];else __wxAppCode__['pages/shop/shop.wxml'] = $gwx7( './pages/shop/shop.wxml' );
		__wxAppCode__['pages/shop/shopCar.json'] = {"navigationBarTitleText":"购物车","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-modal":"/uni_modules/uview-ui/components/u-modal/u-modal","shop-car":"/common/shop/shopCarList","van-cell":"/wxcomponents/vant/cell/index","van-icon":"/wxcomponents/vant/icon/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","navbar":"/components/navbar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/shop/shopCar.wxml'] = [$gwx7, './pages/shop/shopCar.wxml'];else __wxAppCode__['pages/shop/shopCar.wxml'] = $gwx7( './pages/shop/shopCar.wxml' );
		__wxAppCode__['pages/shop/shopInfo.json'] = {"navigationBarTitleText":"商品详情","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-swiper":"/uni_modules/uview-ui/components/u-swiper/u-swiper","u-number-box":"/uni_modules/uview-ui/components/u-number-box/u-number-box","u-icon":"/uni_modules/uview-ui/components/u-icon/u-icon","van-cell":"/wxcomponents/vant/cell/index","van-icon":"/wxcomponents/vant/icon/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","navbar":"/components/navbar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/shop/shopInfo.wxml'] = [$gwx7, './pages/shop/shopInfo.wxml'];else __wxAppCode__['pages/shop/shopInfo.wxml'] = $gwx7( './pages/shop/shopInfo.wxml' );
		__wxAppCode__['pages/shop/storeSort.json'] = {"navigationBarTitleText":"店铺","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-icon":"/uni_modules/uview-ui/components/u-icon/u-icon","mescroll-uni":"/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni","store-list":"/common/shop/storeList","van-cell":"/wxcomponents/vant/cell/index","van-icon":"/wxcomponents/vant/icon/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","navbar":"/components/navbar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/shop/storeSort.wxml'] = [$gwx7, './pages/shop/storeSort.wxml'];else __wxAppCode__['pages/shop/storeSort.wxml'] = $gwx7( './pages/shop/storeSort.wxml' );
	
	__wxRoute = 'pages/shop/address/zxp-uniRegionSheet';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/shop/address/zxp-uniRegionSheet.js';	define("pages/shop/address/zxp-uniRegionSheet.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/shop/address/zxp-uniRegionSheet"],{1723:function(e,n,a){a.r(n);var m=a(1724),t=a(1726);for(var i in t)["default"].indexOf(i)<0&&function(e){a.d(n,e,(function(){return t[e]}))}(i);a(1728);var s=a(38),l=Object(s.default)(t.default,m.render,m.staticRenderFns,!1,null,"1011877e",null,!1,m.components,void 0);l.options.__file="pages/shop/address/zxp-uniRegionSheet.vue",n.default=l.exports},1724:function(e,n,a){a.r(n);var m=a(1725);a.d(n,"render",(function(){return m.render})),a.d(n,"staticRenderFns",(function(){return m.staticRenderFns})),a.d(n,"recyclableRender",(function(){return m.recyclableRender})),a.d(n,"components",(function(){return m.components}))},1725:function(e,n,a){a.r(n),a.d(n,"render",(function(){return m})),a.d(n,"staticRenderFns",(function(){return i})),a.d(n,"recyclableRender",(function(){return t})),a.d(n,"components",(function(){}));var m=function(){this.$createElement;this._self._c},t=!1,i=[];m._withStripped=!0},1726:function(e,n,a){a.r(n);var m=a(1727),t=a.n(m);for(var i in m)["default"].indexOf(i)<0&&function(e){a.d(n,e,(function(){return m[e]}))}(i);n.default=t.a},1727:function(e,n,a){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var m={name:"uniRegionSheet",data:function(){return{viewTitle:null,modalAnimation:!1,indicatorStyle:"height: 50px;",selValue:[0,0,0],col1Index:0,col2Index:0,col3Index:0,dataList:[{name:"北京市",list:[{name:"市辖区",list:[{name:"东城区"},{name:"西城区"},{name:"朝阳区"},{name:"丰台区"},{name:"石景山区"},{name:"海淀区"},{name:"门头沟区"},{name:"房山区"},{name:"通州区"},{name:"顺义区"},{name:"昌平区"},{name:"大兴区"},{name:"怀柔区"},{name:"平谷区"},{name:"密云区"},{name:"延庆区"}]}]},{name:"天津市",list:[{name:"市辖区",list:[{name:"和平区"},{name:"河东区"},{name:"河西区"},{name:"南开区"},{name:"河北区"},{name:"红桥区"},{name:"东丽区"},{name:"西青区"},{name:"津南区"},{name:"北辰区"},{name:"武清区"},{name:"宝坻区"},{name:"滨海新区"},{name:"宁河区"},{name:"静海区"},{name:"蓟州区"}]}]},{name:"上海市",list:[{name:"市辖区",list:[{name:"黄浦区"},{name:"徐汇区"},{name:"长宁区"},{name:"静安区"},{name:"普陀区"},{name:"虹口区"},{name:"杨浦区"},{name:"闵行区"},{name:"宝山区"},{name:"嘉定区"},{name:"浦东新区"},{name:"金山区"},{name:"松江区"},{name:"青浦区"},{name:"奉贤区"},{name:"崇明区"}]}]},{name:"重庆市",list:[{name:"市辖区",list:[{name:"万州区"},{name:"涪陵区"},{name:"渝中区"},{name:"大渡口区"},{name:"江北区"},{name:"沙坪坝区"},{name:"九龙坡区"},{name:"南岸区"},{name:"北碚区"},{name:"綦江区"},{name:"大足区"},{name:"渝北区"},{name:"巴南区"},{name:"黔江区"},{name:"长寿区"},{name:"江津区"},{name:"合川区"},{name:"永川区"},{name:"南川区"},{name:"璧山区"},{name:"铜梁区"},{name:"潼南区"},{name:"荣昌区"},{name:"开州区"},{name:"梁平县"},{name:"城口县"},{name:"丰都县"},{name:"垫江县"},{name:"武隆县"},{name:"忠县"},{name:"云阳县"},{name:"奉节县"},{name:"巫山县"},{name:"巫溪县"},{name:"石柱土家族自治县"},{name:"秀山土家族苗族自治县"},{name:"酉阳土家族苗族自治县"},{name:"彭水苗族土家族自治县"}]}]},{name:"河北省",list:[{name:"石家庄市",list:[{name:"长安区"},{name:"桥西区"},{name:"新华区"},{name:"井陉矿区"},{name:"裕华区"},{name:"藁城区"},{name:"鹿泉区"},{name:"栾城区"},{name:"井陉县"},{name:"正定县"},{name:"行唐县"},{name:"灵寿县"},{name:"高邑县"},{name:"深泽县"},{name:"赞皇县"},{name:"无极县"},{name:"平山县"},{name:"元氏县"},{name:"赵县"},{name:"晋州市"},{name:"新乐市"},{name:"辛集市"}]},{name:"唐山市",list:[{name:"路南区"},{name:"路北区"},{name:"古冶区"},{name:"开平区"},{name:"丰南区"},{name:"丰润区"},{name:"曹妃甸区"},{name:"滦县"},{name:"滦南县"},{name:"乐亭县"},{name:"迁西县"},{name:"玉田县"},{name:"遵化市"},{name:"迁安市"}]},{name:"秦皇岛市",list:[{name:"海港区"},{name:"山海关区"},{name:"北戴河区"},{name:"抚宁区"},{name:"青龙满族自治县"},{name:"昌黎县"},{name:"卢龙县"}]},{name:"邯郸市",list:[{name:"邯山区"},{name:"丛台区"},{name:"复兴区"},{name:"峰峰矿区"},{name:"邯郸县"},{name:"临漳县"},{name:"成安县"},{name:"大名县"},{name:"涉县"},{name:"磁县"},{name:"肥乡县"},{name:"永年县"},{name:"邱县"},{name:"鸡泽县"},{name:"广平县"},{name:"馆陶县"},{name:"魏县"},{name:"曲周县"},{name:"武安市"}]},{name:"邢台市",list:[{name:"桥东区"},{name:"桥西区"},{name:"邢台县"},{name:"临城县"},{name:"内丘县"},{name:"柏乡县"},{name:"隆尧县"},{name:"任县"},{name:"南和县"},{name:"宁晋县"},{name:"巨鹿县"},{name:"新河县"},{name:"广宗县"},{name:"平乡县"},{name:"威县"},{name:"清河县"},{name:"临西县"},{name:"南宫市"},{name:"沙河市"}]},{name:"保定市",list:[{name:"竞秀区"},{name:"莲池区"},{name:"满城区"},{name:"清苑区"},{name:"徐水区"},{name:"涞水县"},{name:"阜平县"},{name:"定兴县"},{name:"唐县"},{name:"高阳县"},{name:"容城县"},{name:"涞源县"},{name:"望都县"},{name:"安新县"},{name:"易县"},{name:"曲阳县"},{name:"蠡县"},{name:"顺平县"},{name:"博野县"},{name:"雄县"},{name:"涿州市"},{name:"安国市"},{name:"高碑店市"},{name:"定州市"}]},{name:"张家口市",list:[{name:"桥东区"},{name:"桥西区"},{name:"宣化区"},{name:"下花园区"},{name:"万全区"},{name:"崇礼区"},{name:"张北县"},{name:"康保县"},{name:"沽源县"},{name:"尚义县"},{name:"蔚县"},{name:"阳原县"},{name:"怀安县"},{name:"怀来县"},{name:"涿鹿县"},{name:"赤城县"}]},{name:"承德市",list:[{name:"双桥区"},{name:"双滦区"},{name:"鹰手营子矿区"},{name:"承德县"},{name:"兴隆县"},{name:"平泉县"},{name:"滦平县"},{name:"隆化县"},{name:"丰宁满族自治县"},{name:"宽城满族自治县"},{name:"围场满族蒙古族自治县"}]},{name:"沧州市",list:[{name:"新华区"},{name:"运河区"},{name:"沧县"},{name:"青县"},{name:"东光县"},{name:"海兴县"},{name:"盐山县"},{name:"肃宁县"},{name:"南皮县"},{name:"吴桥县"},{name:"献县"},{name:"孟村回族自治县"},{name:"泊头市"},{name:"任丘市"},{name:"黄骅市"},{name:"河间市"}]},{name:"廊坊市",list:[{name:"安次区"},{name:"广阳区"},{name:"固安县"},{name:"永清县"},{name:"香河县"},{name:"大城县"},{name:"文安县"},{name:"大厂回族自治县"},{name:"霸州市"}]},{name:"衡水市",list:[{name:"三河市"},{name:"桃城区"},{name:"冀州区"},{name:"枣强县"},{name:"武邑县"},{name:"武强县"},{name:"饶阳县"},{name:"安平县"},{name:"故城县"},{name:"景县"},{name:"阜城县"},{name:"深州市"}]}]},{name:"山西省",list:[{name:"太原市",list:[{name:"小店区"},{name:"迎泽区"},{name:"杏花岭区"},{name:"尖草坪区"},{name:"万柏林区"},{name:"晋源区"},{name:"清徐县"},{name:"阳曲县"},{name:"娄烦县"},{name:"古交市"}]},{name:"大同市",list:[{name:"城区"},{name:"矿区"},{name:"南郊区"},{name:"新荣区"},{name:"阳高县"},{name:"天镇县"},{name:"广灵县"},{name:"灵丘县"},{name:"浑源县"},{name:"左云县"},{name:"大同县"}]},{name:"阳泉市",list:[{name:"城区"},{name:"矿区"},{name:"郊区"},{name:"平定县"},{name:"盂县"}]},{name:"长治市",list:[{name:"城区"},{name:"郊区"},{name:"长治县"},{name:"襄垣县"},{name:"屯留县"},{name:"平顺县"},{name:"黎城县"},{name:"壶关县"},{name:"长子县"},{name:"武乡县"},{name:"沁县"},{name:"沁源县"},{name:"潞城市"}]},{name:"晋城市",list:[{name:"城区"},{name:"沁水县"},{name:"阳城县"},{name:"陵川县"},{name:"泽州县"},{name:"高平市"}]},{name:"朔州市",list:[{name:"朔城区"},{name:"平鲁区"},{name:"山阴县"},{name:"应县"},{name:"右玉县"},{name:"怀仁县"}]},{name:"晋中市",list:[{name:"榆次区"},{name:"榆社县"},{name:"左权县"},{name:"和顺县"},{name:"昔阳县"},{name:"寿阳县"},{name:"太谷县"},{name:"祁县"},{name:"平遥县"},{name:"灵石县"},{name:"介休市"}]},{name:"运城市",list:[{name:"盐湖区"},{name:"临猗县"},{name:"万荣县"},{name:"闻喜县"},{name:"稷山县"},{name:"新绛县"},{name:"绛县"},{name:"垣曲县"},{name:"夏县"},{name:"平陆县"},{name:"芮城县"},{name:"永济市"},{name:"河津市"}]},{name:"忻州市",list:[{name:"忻府区"},{name:"定襄县"},{name:"五台县"},{name:"代县"},{name:"繁峙县"},{name:"宁武县"},{name:"静乐县"},{name:"神池县"},{name:"五寨县"},{name:"岢岚县"},{name:"河曲县"},{name:"保德县"},{name:"偏关县"},{name:"原平市"}]},{name:"临汾市",list:[{name:"尧都区"},{name:"曲沃县"},{name:"翼城县"},{name:"襄汾县"},{name:"洪洞县"},{name:"古县"},{name:"安泽县"},{name:"浮山县"},{name:"吉县"},{name:"乡宁县"},{name:"大宁县"},{name:"隰县"},{name:"永和县"},{name:"蒲县"},{name:"汾西县"},{name:"侯马市"},{name:"霍州市"}]},{name:"吕梁市",list:[{name:"离石区"},{name:"文水县"},{name:"交城县"},{name:"兴县"},{name:"临县"},{name:"柳林县"},{name:"石楼县"},{name:"岚县"},{name:"方山县"},{name:"中阳县"},{name:"交口县"},{name:"孝义市"},{name:"汾阳市"}]}]},{name:"台湾省",list:[{name:"台北市",list:[{name:"北投区"},{name:"大安区"},{name:"大同区"},{name:"南港区"},{name:"内湖区"},{name:"士林区"},{name:"松山区"},{name:"万华区"},{name:"文山区"},{name:"信义区"},{name:"中山区"},{name:"中正区"}]},{name:"高雄市",list:[{name:"楠梓区"},{name:"左营区"},{name:"鼓山区"},{name:"三民区"},{name:"盐埕区"},{name:"前金区"},{name:"新兴区"},{name:"苓雅区"},{name:"前镇区"},{name:"旗津区"},{name:"小港区"},{name:"凤山区"},{name:"大寮区"},{name:"鸟松区"},{name:"林园区"},{name:"仁武区"},{name:"大树区"},{name:"大社区"},{name:"冈山区"},{name:"路竹区"},{name:"桥头区"},{name:"梓官区"},{name:"弥陀区"},{name:"永安区"},{name:"燕巢区"},{name:"阿莲区"},{name:"茄萣区"},{name:"湖内区"},{name:"旗山区"},{name:"美浓区"},{name:"内门区"},{name:"杉林区"},{name:"甲仙区"},{name:"六龟区"},{name:"茂林区"},{name:"桃源区"},{name:"那玛夏区"}]},{name:"基隆市",list:[{name:"安乐区"},{name:"暖暖区"},{name:"七堵区"},{name:"仁爱区"},{name:"信义区"},{name:"中山区"},{name:"中正区"}]},{name:"台中市",list:[{name:"中区"},{name:"东区"},{name:"西区"},{name:"南区"},{name:"北区"},{name:"西屯区"},{name:"南屯区"},{name:"北屯区"},{name:"丰原区"},{name:"大里区"},{name:"太平区"},{name:"东势区"},{name:"大甲区"},{name:"清水区"},{name:"沙鹿区"},{name:"梧栖区"},{name:"后里区"},{name:"神冈区"},{name:"潭子区"},{name:"大雅区"},{name:"新小区"},{name:"石冈区"},{name:"外埔区"},{name:"大安区"},{name:"乌日区"},{name:"大肚区"},{name:"龙井区"},{name:"雾峰区"},{name:"和平区"}]},{name:"台南市",list:[{name:"中西区"},{name:"东区"},{name:"南区"},{name:"北区"},{name:"安平区"},{name:"安南区"},{name:"永康区"},{name:"归仁区"},{name:"新化区"},{name:"左镇区"},{name:"玉井区"},{name:"楠西区"},{name:"南化区"},{name:"仁德区"},{name:"关庙区"},{name:"龙崎区"},{name:"官田区"},{name:"麻豆区"},{name:"佳里区"},{name:"西港区"},{name:"七股区"},{name:"将军区"},{name:"学甲区"},{name:"北门区"},{name:"新营区"},{name:"后壁区"},{name:"白河区"},{name:"东山区"},{name:"六甲区"},{name:"下营区"},{name:"柳营区"},{name:"盐水区"},{name:"善化区"},{name:"大内区"},{name:"山上区"},{name:"新市区"},{name:"安定区"}]},{name:"新竹市",list:[{name:"东区"},{name:"北区"},{name:"香山区"}]},{name:"嘉义市",list:[{name:"东区"},{name:"西区"}]},{name:"台北县",list:[{name:"板桥市"},{name:"三重市"},{name:"中和市"},{name:"永和市"},{name:"新庄市"},{name:"新店市"},{name:"土城市"},{name:"卢洲市"},{name:"树林市"},{name:"汐止市"}]},{name:"宜兰县",list:[{name:"宜兰市"},{name:"头城镇"},{name:"罗东镇"},{name:"苏澳镇"},{name:"礁溪乡"},{name:"壮围乡"},{name:"员山乡"},{name:"冬山乡"},{name:"五结乡"},{name:"三星乡"},{name:"大同乡"},{name:"南澳乡"}]},{name:"桃园县",list:[{name:"桃园区"},{name:"中坜区"},{name:"平镇区"},{name:"八德区"},{name:"杨梅区"},{name:"芦竹区"},{name:"大溪区"},{name:"龙潭区"},{name:"龟山区"},{name:"大园区"},{name:"观音区"},{name:"新屋区"},{name:"复兴区"},{name:"桃园市"}]},{name:"新竹县",list:[{name:"竹北市"},{name:"竹东镇"},{name:"新埔镇"},{name:"关西镇"},{name:"湖口乡"},{name:"新丰乡"},{name:"芎林乡"},{name:"横山乡"},{name:"北埔乡"},{name:"宝山乡"},{name:"峨眉乡"},{name:"尖石乡"},{name:"五峰乡"}]},{name:"苗栗县",list:[{name:"苗栗市"},{name:"通霄镇"},{name:"苑里镇"},{name:"西湖乡"},{name:"头屋乡"},{name:"公馆乡"},{name:"铜锣乡"},{name:"三义乡"},{name:"竹南镇"},{name:"头份市"},{name:"后龙镇"},{name:"造桥乡"},{name:"三湾乡"},{name:"南庄乡"},{name:"大湖乡"},{name:"卓兰镇"},{name:"狮潭乡"},{name:"泰安乡"}]},{name:"台中县",list:[{name:"中区"},{name:"东区"},{name:"西区"},{name:"南区"},{name:"北区"},{name:"西屯区"},{name:"南屯区"},{name:"北屯区"},{name:"丰原区"},{name:"大里区"},{name:"太平区"},{name:"东势区"},{name:"大甲区"},{name:"清水区"},{name:"沙鹿区"},{name:"梧栖区"},{name:"后里区"},{name:"神冈区"},{name:"潭子区"},{name:"大雅区"},{name:"新小区"},{name:"石冈区"},{name:"外埔区"},{name:"大安区"},{name:"乌日区"},{name:"大肚区"},{name:"龙井区"},{name:"雾峰区"},{name:"和平区"}]},{name:"彰化县",list:[{name:"员林镇"},{name:"和美镇"},{name:"鹿港镇"},{name:"溪湖镇"},{name:"田中镇"},{name:"北斗镇"},{name:"二林镇"},{name:"线西乡"},{name:"伸港乡"},{name:"芬园乡"},{name:"秀水乡"},{name:"花坛乡"},{name:"福兴乡"},{name:"大村乡"},{name:"埔心乡"},{name:"埔盐乡"},{name:"永靖乡"},{name:"社头乡"},{name:"田尾乡"},{name:"二水乡"},{name:"埤头乡"},{name:"溪州乡"},{name:"竹塘乡"},{name:"芳苑乡"},{name:"大城乡"}]},{name:"南投县",list:[{name:"南投市"},{name:"草屯镇"},{name:"埔里镇"},{name:"集集镇"},{name:"竹山镇"},{name:"中寮乡"},{name:"国姓乡"},{name:"仁爱乡"},{name:"名间乡"},{name:"水里乡"},{name:"鱼池乡"},{name:"信义乡"},{name:"鹿谷乡"}]},{name:"云林县",list:[{name:"斗六市"},{name:"斗南镇"},{name:"虎尾镇"},{name:"西螺镇"},{name:"土库镇"},{name:"北港镇"},{name:"古坑乡"},{name:"大埤乡"},{name:"莿桐乡"},{name:"林内乡"},{name:"二仑乡"},{name:"仑背乡"},{name:"麦寮乡"},{name:"东势乡"},{name:"褒忠乡"},{name:"台西乡"},{name:"元长乡"},{name:"四湖乡"},{name:"口湖乡"},{name:"水林乡"}]},{name:"嘉义县",list:[{name:"太保市"},{name:"朴子市"},{name:"布袋镇"},{name:"大林镇"},{name:"民雄乡"},{name:"溪口乡"},{name:"新港乡"},{name:"六脚乡"},{name:"东石乡"},{name:"义竹乡"},{name:"鹿草乡"},{name:"水上乡"},{name:"中埔乡"},{name:"竹崎乡"},{name:"梅山乡"},{name:"番路乡"},{name:"大埔乡"},{name:"阿里山乡"}]},{name:"台南县",list:[{name:"中西区"},{name:"东区"},{name:"南区"},{name:"北区"},{name:"安平区"},{name:"安南区"},{name:"永康区"},{name:"归仁区"},{name:"新化区"},{name:"左镇区"},{name:"玉井区"},{name:"楠西区"},{name:"南化区"},{name:"仁德区"},{name:"关庙区"},{name:"龙崎区"},{name:"官田区"},{name:"麻豆区"},{name:"佳里区"},{name:"西港区"},{name:"七股区"},{name:"将军区"},{name:"学甲区"},{name:"北门区"},{name:"新营区"},{name:"后壁区"},{name:"白河区"},{name:"东山区"},{name:"六甲区"},{name:"下营区"},{name:"柳营区"},{name:"盐水区"},{name:"善化区"},{name:"大内区"},{name:"山上区"},{name:"新市区"},{name:"安定区"}]},{name:"屏东县",list:[{name:"屏东市"},{name:"潮州镇"},{name:"东港镇"},{name:"恒春镇"},{name:"三地门乡"},{name:"雾台乡"},{name:"玛家乡"},{name:"九如乡"},{name:"里港乡"},{name:"高树乡"},{name:"盐埔乡"},{name:"长治乡"},{name:"麟洛乡"},{name:"竹田乡"},{name:"内埔乡"},{name:"万丹乡"},{name:"泰武乡"},{name:"来义乡"},{name:"万峦乡"},{name:"莰顶乡"},{name:"新埤乡"},{name:"南州乡"},{name:"林边乡"},{name:"琉球乡"},{name:"佳冬乡"},{name:"新园乡"},{name:"枋寮乡"},{name:"枋山乡"},{name:"春日乡"},{name:"狮子乡"},{name:"车城乡"},{name:"牡丹乡"},{name:"满州乡"}]},{name:"澎湖县",list:[{name:"马公市"},{name:"西屿乡"},{name:"望安乡"},{name:"七美乡"},{name:"白沙乡"},{name:"湖西乡"}]},{name:"台东县",list:[{name:"台东市"},{name:"成功镇"},{name:"关山镇"},{name:"卑南乡"},{name:"鹿野乡"},{name:"池上乡"},{name:"东河乡"},{name:"长滨乡"},{name:"太麻里乡"},{name:"大武乡"},{name:"绿岛乡"},{name:"海端乡"},{name:"延平乡"},{name:"金峰乡"},{name:"达仁乡"},{name:"兰屿乡"}]},{name:"花莲县",list:[{name:"花莲市"},{name:"凤林镇"},{name:"玉里镇"},{name:"新城乡"},{name:"吉安乡"},{name:"寿丰乡"},{name:"光复乡"},{name:"丰滨乡"},{name:"瑞穗乡"},{name:"富里乡"},{name:"秀林乡"},{name:"万荣乡"},{name:"卓溪乡"}]}]},{name:"辽宁省",list:[{name:"沈阳市",list:[{name:"和平区"},{name:"沈河区"},{name:"大东区"},{name:"皇姑区"},{name:"铁西区"},{name:"苏家屯区"},{name:"浑南区"},{name:"沈北新区"},{name:"于洪区"},{name:"辽中区"},{name:"康平县"},{name:"法库县"},{name:"新民市"}]},{name:"大连市",list:[{name:"中山区"},{name:"西岗区"},{name:"沙河口区"},{name:"甘井子区"},{name:"旅顺口区"},{name:"金州区"},{name:"普兰店区"},{name:"长海县"},{name:"瓦房店市"},{name:"庄河市"}]},{name:"鞍山市",list:[{name:"铁东区"},{name:"铁西区"},{name:"立山区"},{name:"千山区"},{name:"台安县"},{name:"岫岩满族自治县"},{name:"海城市"}]},{name:"抚顺市",list:[{name:"新抚区"},{name:"东洲区"},{name:"望花区"},{name:"顺城区"},{name:"抚顺县"},{name:"新宾满族自治县"},{name:"清原满族自治县"}]},{name:"本溪市",list:[{name:"平山区"},{name:"溪湖区"},{name:"明山区"},{name:"南芬区"},{name:"本溪满族自治县"},{name:"桓仁满族自治县"}]},{name:"丹东市",list:[{name:"元宝区"},{name:"振兴区"},{name:"振安区"},{name:"宽甸满族自治县"},{name:"东港市"}]},{name:"锦州市",list:[{name:"凤城市"},{name:"古塔区"},{name:"凌河区"},{name:"太和区"},{name:"黑山县"},{name:"义县"},{name:"凌海市"},{name:"北镇市"}]},{name:"营口市",list:[{name:"站前区"},{name:"西市区"},{name:"鲅鱼圈区"},{name:"老边区"},{name:"盖州市"},{name:"大石桥市"}]},{name:"阜新市",list:[{name:"海州区"},{name:"新邱区"},{name:"太平区"},{name:"清河门区"},{name:"细河区"},{name:"阜新蒙古族自治县"},{name:"彰武县"}]},{name:"辽阳市",list:[{name:"白塔区"},{name:"文圣区"},{name:"宏伟区"},{name:"弓长岭区"},{name:"太子河区"},{name:"辽阳县"},{name:"灯塔市"}]},{name:"盘锦市",list:[{name:"双台子区"},{name:"兴隆台区"},{name:"大洼区"},{name:"盘山县"}]},{name:"铁岭市",list:[{name:"银州区"},{name:"清河区"},{name:"铁岭县"},{name:"西丰县"},{name:"昌图县"},{name:"调兵山市"},{name:"开原市"}]},{name:"朝阳市",list:[{name:"双塔区"},{name:"龙城区"},{name:"朝阳县"},{name:"建平县"},{name:"喀喇沁左翼蒙古族自治县"},{name:"北票市"},{name:"凌源市"}]},{name:"葫芦岛市",list:[{name:"连山区"},{name:"龙港区"},{name:"南票区"},{name:"绥中县"},{name:"建昌县"},{name:"兴城市"}]}]},{name:"吉林省",list:[{name:"长春市",list:[{name:"南关区"},{name:"宽城区"},{name:"朝阳区"},{name:"二道区"},{name:"绿园区"},{name:"双阳区"},{name:"九台区"},{name:"农安县"},{name:"榆树市"},{name:"德惠市"}]},{name:"吉林市",list:[{name:"昌邑区"},{name:"龙潭区"},{name:"船营区"},{name:"丰满区"},{name:"永吉县"},{name:"蛟河市"},{name:"桦甸市"},{name:"舒兰市"},{name:"磐石市"}]},{name:"四平市",list:[{name:"铁西区"},{name:"铁东区"},{name:"梨树县"},{name:"伊通满族自治县"},{name:"公主岭市"},{name:"双辽市"}]},{name:"辽源市",list:[{name:"龙山区"},{name:"西安区"},{name:"东丰县"},{name:"东辽县"}]},{name:"通化市",list:[{name:"东昌区"},{name:"二道江区"},{name:"通化县"},{name:"辉南县"},{name:"柳河县"},{name:"梅河口市"},{name:"集安市"}]},{name:"白山市",list:[{name:"浑江区"},{name:"江源区"},{name:"抚松县"},{name:"靖宇县"},{name:"长白朝鲜族自治县"},{name:"临江市"}]},{name:"松原市",list:[{name:"宁江区"},{name:"前郭尔罗斯蒙古族自治县"},{name:"长岭县"},{name:"乾安县"},{name:"扶余市"}]},{name:"白城市",list:[{name:"洮北区"},{name:"镇赉县"},{name:"通榆县"},{name:"洮南市"},{name:"大安市"}]},{name:"延边朝鲜族自治州",list:[{name:"延吉市"},{name:"图们市"},{name:"敦化市"},{name:"珲春市"},{name:"龙井市"},{name:"和龙市"},{name:"汪清县"},{name:"安图县"}]}]},{name:"黑龙江省",list:[{name:"哈尔滨市",list:[{name:"道里区"},{name:"南岗区"},{name:"道外区"},{name:"平房区"},{name:"松北区"},{name:"香坊区"},{name:"呼兰区"},{name:"阿城区"},{name:"双城区"},{name:"依兰县"},{name:"方正县"},{name:"宾县"},{name:"巴彦县"},{name:"木兰县"},{name:"通河县"},{name:"延寿县"},{name:"尚志市"},{name:"五常市"}]},{name:"齐齐哈尔市",list:[{name:"龙沙区"},{name:"建华区"},{name:"铁锋区"},{name:"昂昂溪区"},{name:"富拉尔基区"},{name:"碾子山区"},{name:"梅里斯达斡尔族区"},{name:"龙江县"},{name:"依安县"},{name:"泰来县"},{name:"甘南县"},{name:"富裕县"},{name:"克山县"},{name:"克东县"},{name:"拜泉县"},{name:"讷河市"}]},{name:"鹤岗市",list:[{name:"鸡冠区"},{name:"恒山区"},{name:"滴道区"},{name:"梨树区"},{name:"城子河区"},{name:"麻山区"},{name:"鸡东县"},{name:"虎林市"},{name:"密山市"}]},{name:"双鸭山市",list:[{name:"向阳区"},{name:"工农区"},{name:"南山区"},{name:"兴安区"},{name:"东山区"},{name:"兴山区"},{name:"萝北县"},{name:"绥滨县"}]},{name:"鸡西市",list:[{name:"尖山区"},{name:"岭东区"},{name:"四方台区"},{name:"宝山区"},{name:"集贤县"},{name:"友谊县"},{name:"宝清县"},{name:"饶河县"}]},{name:"大庆市",list:[{name:"萨尔图区"},{name:"龙凤区"},{name:"让胡路区"},{name:"红岗区"},{name:"大同区"},{name:"肇州县"},{name:"肇源县"},{name:"林甸县"},{name:"杜尔伯特蒙古族自治县"}]},{name:"伊春市",list:[{name:"伊春区"},{name:"南岔区"},{name:"友好区"},{name:"西林区"},{name:"翠峦区"},{name:"新青区"},{name:"美溪区"},{name:"金山屯区"},{name:"五营区"},{name:"乌马河区"},{name:"汤旺河区"},{name:"带岭区"},{name:"乌伊岭区"},{name:"红星区"},{name:"上甘岭区"},{name:"嘉荫县"},{name:"铁力市"}]},{name:"牡丹江市",list:[{name:"向阳区"},{name:"前进区"},{name:"东风区"},{name:"郊区"},{name:"桦南县"},{name:"桦川县"},{name:"汤原县"},{name:"同江市"},{name:"富锦市"},{name:"抚远市"}]},{name:"七台河市",list:[{name:"新兴区"},{name:"桃山区"},{name:"茄子河区"},{name:"勃利县"}]},{name:"黑河市",list:[{name:"东安区"},{name:"阳明区"},{name:"爱民区"},{name:"西安区"},{name:"林口县"},{name:"绥芬河市"},{name:"海林市"},{name:"宁安市"},{name:"穆棱市"},{name:"东宁市"}]},{name:"绥化市",list:[{name:"爱辉区"},{name:"嫩江县"},{name:"逊克县"},{name:"孙吴县"},{name:"北安市"},{name:"五大连池市"}]},{name:"大兴安岭地区",list:[{name:"北林区"},{name:"望奎县"},{name:"兰西县"},{name:"青冈县"},{name:"庆安县"},{name:"明水县"},{name:"绥棱县"},{name:"安达市"},{name:"肇东市"},{name:"海伦市"},{name:"呼玛县"},{name:"塔河县"},{name:"漠河县"}]}]},{name:"江苏省",list:[{name:"南京市",list:[{name:"玄武区"},{name:"秦淮区"},{name:"建邺区"},{name:"鼓楼区"},{name:"浦口区"},{name:"栖霞区"},{name:"雨花台区"},{name:"江宁区"},{name:"六合区"},{name:"溧水区"},{name:"高淳区"}]},{name:"无锡市",list:[{name:"锡山区"},{name:"惠山区"},{name:"滨湖区"},{name:"梁溪区"},{name:"新吴区"},{name:"江阴市"},{name:"宜兴市"}]},{name:"徐州市",list:[{name:"鼓楼区"},{name:"云龙区"},{name:"贾汪区"},{name:"泉山区"},{name:"铜山区"},{name:"丰县"},{name:"沛县"},{name:"睢宁县"},{name:"新沂市"},{name:"邳州市"}]},{name:"常州市",list:[{name:"天宁区"},{name:"钟楼区"},{name:"新北区"},{name:"武进区"},{name:"金坛区"},{name:"溧阳市"}]},{name:"苏州市",list:[{name:"虎丘区"},{name:"吴中区"},{name:"相城区"},{name:"姑苏区"},{name:"吴江区"},{name:"常熟市"},{name:"张家港市"},{name:"昆山市"},{name:"太仓市"}]},{name:"南通市",list:[{name:"崇川区"},{name:"港闸区"},{name:"通州区"},{name:"海安县"},{name:"如东县"},{name:"启东市"},{name:"如皋市"},{name:"海门市"}]},{name:"连云港市",list:[{name:"连云区"},{name:"海州区"},{name:"赣榆区"},{name:"东海县"},{name:"灌云县"},{name:"灌南县"}]},{name:"淮安市",list:[{name:"淮安区"},{name:"淮阴区"},{name:"清江浦区"},{name:"洪泽区"},{name:"涟水县"},{name:"盱眙县"},{name:"金湖县"}]},{name:"盐城市",list:[{name:"亭湖区"},{name:"盐都区"},{name:"大丰区"},{name:"响水县"},{name:"滨海县"},{name:"阜宁县"},{name:"射阳县"},{name:"建湖县"},{name:"东台市"}]},{name:"扬州市",list:[{name:"广陵区"},{name:"邗江区"},{name:"江都区"},{name:"宝应县"},{name:"仪征市"},{name:"高邮市"}]},{name:"镇江市",list:[{name:"京口区"},{name:"润州区"},{name:"丹徒区"},{name:"丹阳市"},{name:"扬中市"},{name:"句容市"}]},{name:"泰州市",list:[{name:"海陵区"},{name:"高港区"},{name:"姜堰区"},{name:"兴化市"},{name:"靖江市"},{name:"泰兴市"}]},{name:"宿迁市",list:[{name:"宿城区"},{name:"宿豫区"},{name:"沭阳县"},{name:"泗阳县"},{name:"泗洪县"}]}]},{name:"浙江省",list:[{name:"杭州市",list:[{name:"上城区"},{name:"下城区"},{name:"江干区"},{name:"拱墅区"},{name:"西湖区"},{name:"滨江区"},{name:"萧山区"},{name:"余杭区"},{name:"富阳区"},{name:"桐庐县"},{name:"淳安县"},{name:"建德市"},{name:"临安市"}]},{name:"宁波市",list:[{name:"海曙区"},{name:"江东区"},{name:"江北区"},{name:"北仑区"},{name:"镇海区"},{name:"鄞州区"},{name:"象山县"},{name:"宁海县"},{name:"余姚市"},{name:"慈溪市"},{name:"奉化市"}]},{name:"温州市",list:[{name:"鹿城区"},{name:"龙湾区"},{name:"瓯海区"},{name:"洞头区"},{name:"永嘉县"},{name:"平阳县"},{name:"苍南县"},{name:"文成县"},{name:"泰顺县"},{name:"瑞安市"},{name:"乐清市"}]},{name:"嘉兴市",list:[{name:"南湖区"},{name:"秀洲区"},{name:"嘉善县"},{name:"海盐县"},{name:"海宁市"},{name:"平湖市"},{name:"桐乡市"}]},{name:"湖州市",list:[{name:"吴兴区"},{name:"南浔区"},{name:"德清县"},{name:"长兴县"},{name:"安吉县"}]},{name:"绍兴市",list:[{name:"越城区"},{name:"柯桥区"},{name:"上虞区"},{name:"新昌县"},{name:"诸暨市"},{name:"嵊州市"}]},{name:"金华市",list:[{name:"婺城区"},{name:"金东区"},{name:"武义县"},{name:"浦江县"},{name:"磐安县"},{name:"兰溪市"},{name:"义乌市"},{name:"东阳市"},{name:"永康市"}]},{name:"衢州市",list:[{name:"柯城区"},{name:"衢江区"},{name:"常山县"},{name:"开化县"},{name:"龙游县"},{name:"江山市"}]},{name:"舟山市",list:[{name:"定海区"},{name:"普陀区"},{name:"岱山县"},{name:"嵊泗县"}]},{name:"台州市",list:[{name:"椒江区"},{name:"黄岩区"},{name:"路桥区"},{name:"玉环县"},{name:"三门县"},{name:"天台县"},{name:"仙居县"},{name:"温岭市"},{name:"临海市"}]},{name:"丽水市",list:[{name:"莲都区"},{name:"青田县"},{name:"缙云县"},{name:"遂昌县"},{name:"松阳县"},{name:"云和县"},{name:"庆元县"},{name:"景宁畲族自治县"},{name:"龙泉市"}]}]},{name:"安徽省",list:[{name:"合肥市",list:[{name:"瑶海区"},{name:"庐阳区"},{name:"蜀山区"},{name:"包河区"},{name:"长丰县"},{name:"肥东县"},{name:"肥西县"},{name:"庐江县"},{name:"巢湖市"}]},{name:"芜湖市",list:[{name:"镜湖区"},{name:"弋江区"},{name:"鸠江区"},{name:"三山区"},{name:"芜湖县"},{name:"繁昌县"},{name:"南陵县"},{name:"无为县"}]},{name:"蚌埠市",list:[{name:"龙子湖区"},{name:"蚌山区"},{name:"禹会区"},{name:"淮上区"},{name:"怀远县"},{name:"五河县"},{name:"固镇县"}]},{name:"淮南市",list:[{name:"大通区"},{name:"田家庵区"},{name:"谢家集区"},{name:"八公山区"},{name:"潘集区"},{name:"凤台县"},{name:"寿县"}]},{name:"马鞍山市",list:[{name:"花山区"},{name:"雨山区"},{name:"博望区"},{name:"当涂县"},{name:"含山县"},{name:"和县"}]},{name:"淮北市",list:[{name:"杜集区"},{name:"相山区"},{name:"烈山区"},{name:"濉溪县"}]},{name:"铜陵市",list:[{name:"铜官区"},{name:"义安区"},{name:"郊区"},{name:"枞阳县"}]},{name:"安庆市",list:[{name:"迎江区"},{name:"大观区"},{name:"宜秀区"},{name:"怀宁县"},{name:"潜山县"},{name:"太湖县"},{name:"宿松县"},{name:"望江县"},{name:"岳西县"},{name:"桐城市"}]},{name:"黄山市",list:[{name:"屯溪区"},{name:"黄山区"},{name:"徽州区"},{name:"歙县"},{name:"休宁县"},{name:"黟县"},{name:"祁门县"}]},{name:"滁州市",list:[{name:"琅琊区"},{name:"南谯区"},{name:"来安县"},{name:"全椒县"},{name:"定远县"},{name:"凤阳县"},{name:"天长市"},{name:"明光市"}]},{name:"阜阳市",list:[{name:"颍州区"},{name:"颍东区"},{name:"颍泉区"},{name:"临泉县"},{name:"太和县"},{name:"阜南县"},{name:"颍上县"},{name:"界首市"}]},{name:"宿州市",list:[{name:"埇桥区"},{name:"砀山县"},{name:"萧县"},{name:"灵璧县"},{name:"泗县"}]},{name:"六安市",list:[{name:"金安区"},{name:"裕安区"},{name:"叶集区"},{name:"霍邱县"},{name:"舒城县"},{name:"金寨县"},{name:"霍山县"}]},{name:"亳州市",list:[{name:"谯城区"},{name:"涡阳县"},{name:"蒙城县"},{name:"利辛县"}]},{name:"池州市",list:[{name:"贵池区"},{name:"东至县"},{name:"石台县"},{name:"青阳县"}]},{name:"宣城市",list:[{name:"宣州区"},{name:"郎溪县"},{name:"广德县"},{name:"泾县"},{name:"绩溪县"},{name:"旌德县"},{name:"宁国市"}]}]},{name:"福建省",list:[{name:"福州市",list:[{name:"鼓楼区"},{name:"台江区"},{name:"仓山区"},{name:"马尾区"},{name:"晋安区"},{name:"闽侯县"},{name:"连江县"},{name:"罗源县"},{name:"闽清县"},{name:"永泰县"},{name:"平潭县"},{name:"福清市"},{name:"长乐市"}]},{name:"厦门市",list:[{name:"思明区"},{name:"海沧区"},{name:"湖里区"},{name:"集美区"},{name:"同安区"},{name:"翔安区"}]},{name:"莆田市",list:[{name:"城厢区"},{name:"涵江区"},{name:"荔城区"},{name:"秀屿区"},{name:"仙游县"}]},{name:"三明市",list:[{name:"梅列区"},{name:"三元区"},{name:"明溪县"},{name:"清流县"},{name:"宁化县"},{name:"大田县"},{name:"尤溪县"},{name:"沙县"},{name:"将乐县"},{name:"泰宁县"},{name:"建宁县"},{name:"永安市"}]},{name:"泉州市",list:[{name:"鲤城区"},{name:"丰泽区"},{name:"洛江区"},{name:"泉港区"},{name:"惠安县"},{name:"安溪县"},{name:"永春县"},{name:"德化县"},{name:"金门县"},{name:"石狮市"},{name:"晋江市"},{name:"南安市"}]},{name:"漳州市",list:[{name:"芗城区"},{name:"龙文区"},{name:"云霄县"},{name:"漳浦县"},{name:"诏安县"},{name:"长泰县"},{name:"东山县"},{name:"南靖县"},{name:"平和县"},{name:"华安县"},{name:"龙海市"}]},{name:"南平市",list:[{name:"建阳区"},{name:"顺昌县"},{name:"浦城县"},{name:"光泽县"},{name:"松溪县"},{name:"政和县"},{name:"邵武市"},{name:"武夷山市"},{name:"建瓯市"}]},{name:"龙岩市",list:[{name:"新罗区"},{name:"永定区"},{name:"长汀县"},{name:"上杭县"},{name:"武平县"},{name:"连城县"},{name:"漳平市"}]},{name:"宁德市",list:[{name:"蕉城区"},{name:"霞浦县"},{name:"古田县"},{name:"屏南县"},{name:"寿宁县"},{name:"周宁县"},{name:"柘荣县"},{name:"福安市"},{name:"福鼎市"}]}]},{name:"江西省",list:[{name:"南昌市",list:[{name:"东湖区"},{name:"西湖区"},{name:"青云谱区"},{name:"湾里区"},{name:"青山湖区"},{name:"新建区"},{name:"南昌县"},{name:"安义县"},{name:"进贤县"}]},{name:"景德镇市",list:[{name:"昌江区"},{name:"珠山区"},{name:"浮梁县"},{name:"乐平市"}]},{name:"萍乡市",list:[{name:"安源区"},{name:"湘东区"},{name:"莲花县"},{name:"上栗县"},{name:"芦溪县"}]},{name:"九江市",list:[{name:"濂溪区"},{name:"浔阳区"},{name:"九江县"},{name:"武宁县"},{name:"修水县"},{name:"永修县"},{name:"德安县"},{name:"都昌县"},{name:"湖口县"},{name:"彭泽县"},{name:"瑞昌市"},{name:"共青城市"},{name:"庐山市"}]},{name:"新余市",list:[{name:"渝水区"},{name:"分宜县"}]},{name:"鹰潭市",list:[{name:"月湖区"},{name:"余江县"},{name:"贵溪市"}]},{name:"赣州市",list:[{name:"章贡区"},{name:"南康区"},{name:"赣县"},{name:"信丰县"},{name:"大余县"},{name:"上犹县"},{name:"崇义县"},{name:"安远县"},{name:"龙南县"},{name:"定南县"},{name:"全南县"},{name:"宁都县"},{name:"于都县"},{name:"兴国县"},{name:"会昌县"},{name:"寻乌县"},{name:"石城县"},{name:"瑞金市"}]},{name:"井冈山市",list:[{name:"吉州区"},{name:"青原区"},{name:"吉安县"},{name:"吉水县"},{name:"峡江县"},{name:"新干县"},{name:"永丰县"},{name:"泰和县"},{name:"遂川县"},{name:"万安县"},{name:"安福县"},{name:"永新县"},{name:"井冈山市"}]},{name:"宜春市",list:[{name:"袁州区"},{name:"奉新县"},{name:"万载县"},{name:"上高县"},{name:"宜丰县"},{name:"靖安县"},{name:"铜鼓县"},{name:"丰城市"},{name:"樟树市"},{name:"高安市"}]},{name:"抚州市",list:[{name:"临川区"},{name:"南城县"},{name:"黎川县"},{name:"南丰县"},{name:"崇仁县"},{name:"乐安县"},{name:"宜黄县"},{name:"金溪县"},{name:"资溪县"},{name:"东乡县"},{name:"广昌县"}]},{name:"上饶市",list:[{name:"信州区"},{name:"广丰区"},{name:"上饶县"},{name:"玉山县"},{name:"铅山县"},{name:"横峰县"},{name:"弋阳县"},{name:"余干县"},{name:"鄱阳县"},{name:"万年县"},{name:"婺源县"},{name:"德兴市"}]}]},{name:"山东省",list:[{name:"济南市",list:[{name:"历下区"},{name:"市中区"},{name:"槐荫区"},{name:"天桥区"},{name:"历城区"},{name:"长清区"},{name:"平阴县"},{name:"济阳县"},{name:"商河县"},{name:"章丘市"}]},{name:"青岛市",list:[{name:"市南区"},{name:"市北区"},{name:"黄岛区"},{name:"崂山区"},{name:"李沧区"},{name:"城阳区"},{name:"胶州市"},{name:"即墨市"},{name:"平度市"},{name:"莱西市"}]},{name:"淄博市",list:[{name:"淄川区"},{name:"张店区"},{name:"博山区"},{name:"临淄区"},{name:"周村区"},{name:"桓台县"},{name:"高青县"},{name:"沂源县"}]},{name:"枣庄市",list:[{name:"市中区"},{name:"薛城区"},{name:"峄城区"},{name:"台儿庄区"},{name:"山亭区"},{name:"滕州市"}]},{name:"东营市",list:[{name:"东营区"},{name:"河口区"},{name:"垦利区"},{name:"利津县"},{name:"广饶县"}]},{name:"烟台市",list:[{name:"芝罘区"},{name:"福山区"},{name:"牟平区"},{name:"莱山区"},{name:"长岛县"},{name:"龙口市"},{name:"莱阳市"},{name:"莱州市"},{name:"蓬莱市"},{name:"招远市"},{name:"栖霞市"},{name:"海阳市"}]},{name:"潍坊市",list:[{name:"潍城区"},{name:"寒亭区"},{name:"坊子区"},{name:"奎文区"},{name:"临朐县"},{name:"昌乐县"},{name:"青州市"},{name:"诸城市"},{name:"寿光市"},{name:"安丘市"},{name:"高密市"},{name:"昌邑市"}]},{name:"济宁市",list:[{name:"任城区"},{name:"兖州区"},{name:"微山县"},{name:"鱼台县"},{name:"金乡县"},{name:"嘉祥县"},{name:"汶上县"},{name:"泗水县"},{name:"梁山县"},{name:"曲阜市"},{name:"邹城市"}]},{name:"泰安市",list:[{name:"泰山区"},{name:"岱岳区"},{name:"宁阳县"},{name:"东平县"},{name:"新泰市"},{name:"肥城市"}]},{name:"威海市",list:[{name:"环翠区"},{name:"文登区"},{name:"荣成市"},{name:"乳山市"}]},{name:"日照市",list:[{name:"东港区"},{name:"岚山区"},{name:"五莲县"},{name:"莒县"}]},{name:"莱芜市",list:[{name:"莱城区"},{name:"钢城区"}]},{name:"临沂市",list:[{name:"兰山区"},{name:"罗庄区"},{name:"河东区"},{name:"沂南县"},{name:"郯城县"},{name:"沂水县"},{name:"兰陵县"},{name:"费县"},{name:"平邑县"},{name:"莒南县"},{name:"蒙阴县"},{name:"临沭县"}]},{name:"德州市",list:[{name:"德城区"},{name:"陵城区"},{name:"宁津县"},{name:"庆云县"},{name:"临邑县"},{name:"齐河县"},{name:"平原县"},{name:"夏津县"},{name:"武城县"},{name:"乐陵市"},{name:"禹城市"}]},{name:"聊城市",list:[{name:"东昌府区"},{name:"阳谷县"},{name:"莘县"},{name:"茌平县"},{name:"东阿县"},{name:"冠县"},{name:"高唐县"},{name:"临清市"}]},{name:"滨州市",list:[{name:"滨城区"},{name:"沾化区"},{name:"惠民县"},{name:"阳信县"},{name:"无棣县"},{name:"博兴县"},{name:"邹平县"}]},{name:"菏泽市",list:[{name:"牡丹区"},{name:"定陶区"},{name:"曹县"},{name:"单县"},{name:"成武县"},{name:"巨野县"},{name:"郓城县"},{name:"鄄城县"},{name:"东明县"}]}]},{name:"河南省",list:[{name:"郑州市",list:[{name:"中原区"},{name:"二七区"},{name:"管城回族区"},{name:"金水区"},{name:"上街区"},{name:"惠济区"},{name:"中牟县"},{name:"巩义市"},{name:"荥阳市"},{name:"新密市"},{name:"新郑市"},{name:"登封市"},{name:"龙亭区"}]},{name:"开封市",list:[{name:"顺河回族区"},{name:"鼓楼区"},{name:"禹王台区"},{name:"金明区"},{name:"祥符区"},{name:"杞县"},{name:"通许县"},{name:"尉氏县"},{name:"兰考县"}]},{name:"洛阳市",list:[{name:"老城区"},{name:"西工区"},{name:"瀍河回族区"},{name:"涧西区"},{name:"吉利区"},{name:"洛龙区"},{name:"孟津县"},{name:"新安县"},{name:"栾川县"},{name:"嵩县"},{name:"汝阳县"},{name:"宜阳县"},{name:"洛宁县"},{name:"伊川县"},{name:"偃师市"}]},{name:"平顶山市",list:[{name:"新华区"},{name:"卫东区"},{name:"石龙区"},{name:"湛河区"},{name:"宝丰县"},{name:"叶县"},{name:"鲁山县"},{name:"郏县"},{name:"舞钢市"},{name:"汝州市"}]},{name:"安阳市",list:[{name:"文峰区"},{name:"北关区"},{name:"殷都区"},{name:"龙安区"},{name:"安阳县"},{name:"汤阴县"},{name:"滑县"},{name:"内黄县"},{name:"林州市"}]},{name:"鹤壁市",list:[{name:"鹤山区"},{name:"山城区"},{name:"淇滨区"},{name:"浚县"},{name:"淇县"}]},{name:"新乡市",list:[{name:"红旗区"},{name:"卫滨区"},{name:"凤泉区"},{name:"牧野区"},{name:"新乡县"},{name:"获嘉县"},{name:"原阳县"},{name:"延津县"},{name:"封丘县"},{name:"长垣县"},{name:"卫辉市"},{name:"辉县市"}]},{name:"焦作市",list:[{name:"解放区"},{name:"中站区"},{name:"马村区"},{name:"山阳区"},{name:"修武县"},{name:"博爱县"},{name:"武陟县"},{name:"温县"},{name:"沁阳市"},{name:"孟州市"}]},{name:"濮阳市",list:[{name:"华龙区"},{name:"清丰县"},{name:"南乐县"},{name:"范县"},{name:"台前县"},{name:"濮阳县"}]},{name:"许昌市",list:[{name:"魏都区"},{name:"许昌县"},{name:"鄢陵县"},{name:"襄城县"},{name:"禹州市"},{name:"长葛市"}]},{name:"漯河市",list:[{name:"源汇区"},{name:"郾城区"},{name:"召陵区"},{name:"舞阳县"},{name:"临颍县"}]},{name:"三门峡市",list:[{name:"湖滨区"},{name:"陕州区"},{name:"渑池县"},{name:"卢氏县"},{name:"义马市"},{name:"灵宝市"}]},{name:"南阳市",list:[{name:"宛城区"},{name:"卧龙区"},{name:"南召县"},{name:"方城县"},{name:"西峡县"},{name:"镇平县"},{name:"内乡县"},{name:"淅川县"},{name:"社旗县"},{name:"唐河县"},{name:"新野县"},{name:"桐柏县"},{name:"邓州市"}]},{name:"商丘市",list:[{name:"梁园区"},{name:"睢阳区"},{name:"民权县"},{name:"睢县"},{name:"宁陵县"},{name:"柘城县"},{name:"虞城县"},{name:"夏邑县"},{name:"永城市"}]},{name:"信阳市",list:[{name:"浉河区"},{name:"平桥区"},{name:"罗山县"},{name:"光山县"},{name:"新县"},{name:"商城县"},{name:"固始县"},{name:"潢川县"},{name:"淮滨县"},{name:"息县"}]},{name:"周口市",list:[{name:"川汇区"},{name:"扶沟县"},{name:"西华县"},{name:"商水县"},{name:"沈丘县"},{name:"郸城县"},{name:"淮阳县"},{name:"太康县"},{name:"鹿邑县"},{name:"项城市"}]},{name:"驻马店市",list:[{name:"驿城区"},{name:"西平县"},{name:"上蔡县"},{name:"平舆县"},{name:"正阳县"},{name:"确山县"},{name:"泌阳县"},{name:"汝南县"},{name:"遂平县"},{name:"新蔡县"}]},{name:"济源市",list:[{name:"济源市"}]}]},{name:"湖北省",list:[{name:"武汉市",list:[{name:"江岸区"},{name:"江汉区"},{name:"硚口区"},{name:"汉阳区"},{name:"武昌区"},{name:"青山区"},{name:"洪山区"},{name:"东西湖区"},{name:"汉南区"},{name:"蔡甸区"},{name:"江夏区"},{name:"黄陂区"},{name:"新洲区"}]},{name:"黄石市",list:[{name:"黄石港区"},{name:"西塞山区"},{name:"下陆区"},{name:"铁山区"},{name:"阳新县"},{name:"大冶市"}]},{name:"十堰市",list:[{name:"茅箭区"},{name:"张湾区"},{name:"郧阳区"},{name:"郧西县"},{name:"竹山县"},{name:"竹溪县"},{name:"房县"},{name:"丹江口市"}]},{name:"荆州市",list:[{name:"荆州区"},{name:"沙市区"},{name:"江陵县"},{name:"松滋市"},{name:"公安县"},{name:"石首市"},{name:"监利县"},{name:"洪湖市"}]},{name:"宜昌市",list:[{name:"西陵区"},{name:"伍家岗区"},{name:"点军区"},{name:"猇亭区"},{name:"夷陵区"},{name:"远安县"},{name:"兴山县"},{name:"秭归县"},{name:"长阳土家族自治县"},{name:"五峰土家族自治县"},{name:"宜都市"},{name:"当阳市"},{name:"枝江市"}]},{name:"襄樊市",list:[{name:"襄城区"},{name:"樊城区"},{name:"襄州区"},{name:"南漳县"},{name:"谷城县"},{name:"保康县"},{name:"老河口市"},{name:"枣阳市"},{name:"宜城市"}]},{name:"鄂州市",list:[{name:"梁子湖区"},{name:"华容区"},{name:"鄂城区"}]},{name:"荆门市",list:[{name:"东宝区"},{name:"掇刀区"},{name:"京山县"},{name:"沙洋县"},{name:"钟祥市"}]},{name:"孝感市",list:[{name:"孝南区"},{name:"孝昌县"},{name:"大悟县"},{name:"云梦县"},{name:"应城市"},{name:"安陆市"},{name:"汉川市"}]},{name:"黄冈市",list:[{name:"黄州区"},{name:"团风县"},{name:"红安县"},{name:"罗田县"},{name:"英山县"},{name:"浠水县"},{name:"蕲春县"},{name:"黄梅县"},{name:"麻城市"},{name:"武穴市"}]},{name:"咸宁市",list:[{name:"咸安区"},{name:"嘉鱼县"},{name:"通城县"},{name:"崇阳县"},{name:"通山县"},{name:"赤壁市"}]},{name:"随州市",list:[{name:"曾都区"},{name:"随县"},{name:"广水市"}]},{name:"仙桃市",list:[{name:"仙桃市"}]},{name:"天门市",list:[{name:"天门市"}]},{name:"潜江市",list:[{name:"潜江市"}]},{name:"神农架林区",list:[{name:"神农架林区"}]},{name:"恩施土家族苗族自治州",list:[{name:"恩施市"},{name:"利川市"},{name:"建始县"},{name:"巴东县"},{name:"宣恩县"},{name:"咸丰县"},{name:"来凤县"},{name:"鹤峰县"}]}]},{name:"湖南省",list:[{name:"长沙市",list:[{name:"芙蓉区"},{name:"天心区"},{name:"岳麓区"},{name:"开福区"},{name:"雨花区"},{name:"望城区"},{name:"长沙县"},{name:"宁乡县"},{name:"浏阳市"}]},{name:"株洲市",list:[{name:"荷塘区"},{name:"芦淞区"},{name:"石峰区"},{name:"天元区"},{name:"株洲县"},{name:"攸县"},{name:"茶陵县"},{name:"炎陵县"},{name:"醴陵市"}]},{name:"湘潭市",list:[{name:"雨湖区"},{name:"岳塘区"},{name:"湘潭县"},{name:"湘乡市"},{name:"韶山市"}]},{name:"衡阳市",list:[{name:"珠晖区"},{name:"雁峰区"},{name:"石鼓区"},{name:"蒸湘区"},{name:"南岳区"},{name:"衡阳县"},{name:"衡南县"},{name:"衡山县"},{name:"衡东县"},{name:"祁东县"},{name:"耒阳市"},{name:"常宁市"}]},{name:"邵阳市",list:[{name:"双清区"},{name:"大祥区"},{name:"北塔区"},{name:"邵东县"},{name:"新邵县"},{name:"邵阳县"},{name:"隆回县"},{name:"洞口县"},{name:"绥宁县"},{name:"新宁县"},{name:"城步苗族自治县"},{name:"武冈市"}]},{name:"岳阳市",list:[{name:"岳阳楼区"},{name:"云溪区"},{name:"君山区"},{name:"岳阳县"},{name:"华容县"},{name:"湘阴县"},{name:"平江县"},{name:"汨罗市"},{name:"临湘市"}]},{name:"常德市",list:[{name:"武陵区"},{name:"鼎城区"},{name:"安乡县"},{name:"汉寿县"},{name:"澧县"},{name:"临澧县"},{name:"桃源县"},{name:"石门县"},{name:"津市市"}]},{name:"张家界",list:[{name:"永定区"},{name:"武陵源区"},{name:"慈利县"},{name:"桑植县"}]},{name:"益阳市",list:[{name:"资阳区"},{name:"赫山区"},{name:"南县"},{name:"桃江县"},{name:"安化县"},{name:"沅江市"}]},{name:"彬州市",list:[{name:"北湖区"},{name:"苏仙区"},{name:"桂阳县"},{name:"宜章县"},{name:"永兴县"},{name:"嘉禾县"},{name:"临武县"},{name:"汝城县"},{name:"桂东县"},{name:"安仁县"},{name:"资兴市"}]},{name:"永州市",list:[{name:"零陵区"},{name:"冷水滩区"},{name:"祁阳县"},{name:"东安县"},{name:"双牌县"},{name:"道县"},{name:"江永县"},{name:"宁远县"},{name:"蓝山县"},{name:"新田县"},{name:"江华瑶族自治县"}]},{name:"怀化市",list:[{name:"鹤城区"},{name:"中方县"},{name:"沅陵县"},{name:"辰溪县"},{name:"溆浦县"},{name:"会同县"},{name:"麻阳苗族自治县"},{name:"新晃侗族自治县"},{name:"芷江侗族自治县"},{name:"靖州苗族侗族自治县"},{name:"通道侗族自治县"},{name:"洪江市"}]},{name:"娄底市",list:[{name:"娄星区"},{name:"双峰县"},{name:"新化县"},{name:"冷水江市"},{name:"涟源市"}]},{name:"湘西土家族苗族自治州",list:[{name:"吉首市"},{name:"泸溪县"},{name:"凤凰县"},{name:"花垣县"},{name:"保靖县"},{name:"古丈县"},{name:"永顺县"},{name:"龙山县"}]}]},{name:"广东省",list:[{name:"广州市",list:[{name:"荔湾区"},{name:"越秀区"},{name:"海珠区"},{name:"天河区"},{name:"白云区"},{name:"黄埔区"},{name:"番禺区"},{name:"花都区"},{name:"南沙区"},{name:"从化区"},{name:"增城区"}]},{name:"深圳市",list:[{name:"罗湖区"},{name:"福田区"},{name:"南山区"},{name:"宝安区"},{name:"龙岗区"},{name:"盐田区"},{name:"龙华区"},{name:"坪山区"},{name:"光明区"},{name:"大鹏新区"}]},{name:"珠海市",list:[{name:"香洲区"},{name:"斗门区"},{name:"金湾区"}]},{name:"汕头市",list:[{name:"龙湖区"},{name:"金平区"},{name:"濠江区"},{name:"潮阳区"},{name:"潮南区"},{name:"澄海区"},{name:"南澳县"}]},{name:"韶关市",list:[{name:"武江区"},{name:"浈江区"},{name:"曲江区"},{name:"始兴县"},{name:"仁化县"},{name:"翁源县"},{name:"乳源瑶族自治县"},{name:"新丰县"},{name:"乐昌市"},{name:"南雄市"}]},{name:"佛山市",list:[{name:"禅城区"},{name:"南海区"},{name:"顺德区"},{name:"三水区"},{name:"高明区"}]},{name:"江门市",list:[{name:"蓬江区"},{name:"江海区"},{name:"新会区"},{name:"台山市"},{name:"开平市"},{name:"鹤山市"},{name:"恩平市"}]},{name:"湛江市",list:[{name:"赤坎区"},{name:"霞山区"},{name:"坡头区"},{name:"麻章区"},{name:"遂溪县"},{name:"徐闻县"},{name:"廉江市"},{name:"雷州市"},{name:"吴川市"}]},{name:"茂名市",list:[{name:"茂南区"},{name:"电白区"},{name:"高州市"},{name:"化州市"},{name:"信宜市"}]},{name:"肇庆市",list:[{name:"端州区"},{name:"鼎湖区"},{name:"高要区"},{name:"广宁县"},{name:"怀集县"},{name:"封开县"},{name:"德庆县"},{name:"四会市"}]},{name:"惠州市",list:[{name:"惠城区"},{name:"惠阳区"},{name:"博罗县"},{name:"惠东县"},{name:"龙门县"}]},{name:"梅州市",list:[{name:"梅江区"},{name:"梅县区"},{name:"大埔县"},{name:"丰顺县"},{name:"五华县"},{name:"平远县"},{name:"蕉岭县"},{name:"兴宁市"}]},{name:"汕尾市",list:[{name:"城区"},{name:"海丰县"},{name:"陆河县"},{name:"陆丰市"}]},{name:"河源市",list:[{name:"源城区"},{name:"紫金县"},{name:"龙川县"},{name:"连平县"},{name:"和平县"},{name:"东源县"}]},{name:"阳江市",list:[{name:"江城区"},{name:"阳东区"},{name:"阳西县"},{name:"阳春市"}]},{name:"清远市",list:[{name:"清城区"},{name:"清新区"},{name:"佛冈县"},{name:"阳山县"},{name:"连山壮族瑶族自治县"},{name:"连南瑶族自治县"},{name:"英德市"},{name:"连州市"}]},{name:"东莞市",list:[{name:"东莞市"}]},{name:"中山市",list:[{name:"中山市"}]},{name:"潮州市",list:[{name:"湘桥区"},{name:"潮安区"},{name:"饶平县"}]},{name:"揭阳市",list:[{name:"榕城区"},{name:"揭东区"},{name:"揭西县"},{name:"惠来县"},{name:"普宁市"}]},{name:"云浮市",list:[{name:"云城区"},{name:"云安区"},{name:"新兴县"},{name:"郁南县"},{name:"罗定市"}]}]},{name:"甘肃省",list:[{name:"兰州市",list:[{name:"城关区"},{name:"七里河区"},{name:"西固区"},{name:"安宁区"},{name:"红古区"},{name:"永登县"},{name:"皋兰县"},{name:"榆中县"}]},{name:"金昌市",list:[{name:"金川区"},{name:"永昌县"}]},{name:"白银市",list:[{name:"白银区"},{name:"平川区"},{name:"靖远县"},{name:"会宁县"},{name:"景泰县"}]},{name:"天水市",list:[{name:"秦州区"},{name:"麦积区"},{name:"清水县"},{name:"秦安县"},{name:"甘谷县"},{name:"武山县"},{name:"张家川回族自治县"}]},{name:"嘉峪关市",list:[{name:"嘉峪关市"}]},{name:"武威市",list:[{name:"凉州区"},{name:"民勤县"},{name:"古浪县"},{name:"天祝藏族自治县"}]},{name:"张掖市",list:[{name:"甘州区"},{name:"肃南裕固族自治县"},{name:"民乐县"},{name:"临泽县"},{name:"高台县"},{name:"山丹县"}]},{name:"平凉市",list:[{name:"崆峒区"},{name:"泾川县"},{name:"灵台县"},{name:"崇信县"},{name:"华亭县"},{name:"庄浪县"},{name:"静宁县"}]},{name:"酒泉市",list:[{name:"肃州区"},{name:"金塔县"},{name:"瓜州县"},{name:"肃北蒙古族自治县"},{name:"阿克塞哈萨克族自治县"},{name:"玉门市"},{name:"敦煌市"}]},{name:"庆阳市",list:[{name:"西峰区"},{name:"庆城县"},{name:"环县"},{name:"华池县"},{name:"合水县"},{name:"正宁县"},{name:"宁县"},{name:"镇原县"}]},{name:"定西市",list:[{name:"安定区"},{name:"通渭县"},{name:"陇西县"},{name:"渭源县"},{name:"临洮县"},{name:"漳县"},{name:"岷县"}]},{name:"陇南市",list:[{name:"武都区"},{name:"成县"},{name:"文县"},{name:"宕昌县"},{name:"康县"},{name:"西和县"},{name:"礼县"},{name:"徽县"},{name:"两当县"}]},{name:"临夏回族自治州",list:[{name:"临夏市"},{name:"临夏县"},{name:"康乐县"},{name:"永靖县"},{name:"广河县"},{name:"和政县"},{name:"东乡族自治县"},{name:"积石山保安族东乡族撒拉族自治县"}]},{name:"甘南藏族自治州",list:[{name:"合作市"},{name:"临潭县"},{name:"卓尼县"},{name:"舟曲县"},{name:"迭部县"},{name:"玛曲县"},{name:"碌曲县"},{name:"夏河县"}]}]},{name:"四川省",list:[{name:"成都市",list:[{name:"锦江区"},{name:"青羊区"},{name:"金牛区"},{name:"武侯区"},{name:"成华区"},{name:"龙泉驿区"},{name:"青白江区"},{name:"新都区"},{name:"温江区"},{name:"双流区"},{name:"金堂县"},{name:"郫县"},{name:"大邑县"},{name:"蒲江县"},{name:"新津县"},{name:"都江堰市"},{name:"彭州市"},{name:"邛崃市"},{name:"崇州市"},{name:"简阳市"}]},{name:"自贡市",list:[{name:"自流井区"},{name:"贡井区"},{name:"大安区"},{name:"沿滩区"},{name:"荣县"},{name:"富顺县"}]},{name:"攀枝花市",list:[{name:"东区"},{name:"西区"},{name:"仁和区"},{name:"米易县"},{name:"盐边县"}]},{name:"泸州市",list:[{name:"江阳区"},{name:"纳溪区"},{name:"龙马潭区"},{name:"泸县"},{name:"合江县"},{name:"叙永县"},{name:"古蔺县"}]},{name:"德阳市",list:[{name:"旌阳区"},{name:"中江县"},{name:"罗江县"},{name:"广汉市"},{name:"什邡市"},{name:"绵竹市"}]},{name:"绵阳市",list:[{name:"涪城区"},{name:"游仙区"},{name:"安州区"},{name:"三台县"},{name:"盐亭县"},{name:"梓潼县"},{name:"北川羌族自治县"},{name:"平武县"},{name:"江油市"}]},{name:"广元市",list:[{name:"利州区"},{name:"昭化区"},{name:"朝天区"},{name:"旺苍县"},{name:"青川县"},{name:"剑阁县"},{name:"苍溪县"}]},{name:"遂宁市",list:[{name:"船山区"},{name:"安居区"},{name:"蓬溪县"},{name:"射洪县"},{name:"大英县"}]},{name:"内江市",list:[{name:"市中区"},{name:"东兴区"},{name:"威远县"},{name:"资中县"},{name:"隆昌县"}]},{name:"乐山市",list:[{name:"市中区"},{name:"沙湾区"},{name:"五通桥区"},{name:"金口河区"},{name:"犍为县"},{name:"井研县"},{name:"夹江县"},{name:"沐川县"},{name:"峨边彝族自治县"},{name:"马边彝族自治县"},{name:"峨眉山市"}]},{name:"南充市",list:[{name:"顺庆区"},{name:"高坪区"},{name:"嘉陵区"},{name:"南部县"},{name:"营山县"},{name:"蓬安县"},{name:"仪陇县"},{name:"西充县"},{name:"阆中市"}]},{name:"眉山市",list:[{name:"东坡区"},{name:"彭山区"},{name:"仁寿县"},{name:"洪雅县"},{name:"丹棱县"},{name:"青神县"}]},{name:"宜宾市",list:[{name:"翠屏区"},{name:"南溪区"},{name:"宜宾县"},{name:"江安县"},{name:"长宁县"},{name:"高县"},{name:"珙县"},{name:"筠连县"},{name:"兴文县"},{name:"屏山县"}]},{name:"广安市",list:[{name:"广安区"},{name:"前锋区"},{name:"岳池县"},{name:"武胜县"},{name:"邻水县"},{name:"华蓥市"}]},{name:"达州市",list:[{name:"通川区"},{name:"达川区"},{name:"宣汉县"},{name:"开江县"},{name:"大竹县"},{name:"渠县"},{name:"万源市"}]},{name:"雅安市",list:[{name:"雨城区"},{name:"名山区"},{name:"荥经县"},{name:"汉源县"},{name:"石棉县"},{name:"天全县"},{name:"芦山县"},{name:"宝兴县"}]},{name:"巴中市",list:[{name:"巴州区"},{name:"恩阳区"},{name:"通江县"},{name:"南江县"},{name:"平昌县"}]},{name:"资阳市",list:[{name:"雁江区"},{name:"安岳县"},{name:"乐至县"}]},{name:"阿坝藏族羌族自治州",list:[{name:"马尔康市"},{name:"汶川县"},{name:"理县"},{name:"茂县"},{name:"松潘县"},{name:"九寨沟县"},{name:"金川县"},{name:"小金县"},{name:"黑水县"},{name:"壤塘县"},{name:"阿坝县"},{name:"若尔盖县"},{name:"红原县"}]},{name:"甘孜藏族自治州",list:[{name:"康定市"},{name:"泸定县"},{name:"丹巴县"},{name:"九龙县"},{name:"雅江县"},{name:"道孚县"},{name:"炉霍县"},{name:"甘孜县"},{name:"新龙县"},{name:"德格县"},{name:"白玉县"},{name:"石渠县"},{name:"色达县"},{name:"理塘县"},{name:"巴塘县"},{name:"乡城县"},{name:"稻城县"},{name:"得荣县"}]},{name:"凉山彝族自治州",list:[{name:"西昌市"},{name:"木里藏族自治县"},{name:"盐源县"},{name:"德昌县"},{name:"会理县"},{name:"会东县"},{name:"宁南县"},{name:"普格县"},{name:"布拖县"},{name:"金阳县"},{name:"昭觉县"},{name:"喜德县"},{name:"冕宁县"},{name:"越西县"},{name:"甘洛县"},{name:"美姑县"},{name:"雷波县"}]}]},{name:"贵州省",list:[{name:"贵阳市",list:[{name:"南明区"},{name:"云岩区"},{name:"花溪区"},{name:"乌当区"},{name:"白云区"},{name:"观山湖区"},{name:"开阳县"},{name:"息烽县"},{name:"修文县"},{name:"清镇市"}]},{name:"六盘水市",list:[{name:"钟山区"},{name:"六枝特区"},{name:"水城县"},{name:"盘县"}]},{name:"遵义市",list:[{name:"红花岗区"},{name:"汇川区"},{name:"播州区"},{name:"桐梓县"},{name:"绥阳县"},{name:"正安县"},{name:"道真仡佬族苗族自治县"},{name:"务川仡佬族苗族自治县"},{name:"凤冈县"},{name:"湄潭县"},{name:"余庆县"},{name:"习水县"},{name:"赤水市"},{name:"仁怀市"}]},{name:"安顺市",list:[{name:"西秀区"},{name:"平坝区"},{name:"普定县"},{name:"镇宁布依族苗族自治县"},{name:"关岭布依族苗族自治县"},{name:"紫云苗族布依族自治县"}]},{name:"铜仁市",list:[{name:"碧江区"},{name:"万山区"},{name:"江口县"},{name:"玉屏侗族自治县"},{name:"石阡县"},{name:"思南县"},{name:"印江土家族苗族自治县"},{name:"德江县"},{name:"沿河土家族自治县"},{name:"松桃苗族自治县"}]},{name:"毕节市",list:[{name:"七星关区"},{name:"大方县"},{name:"黔西县"},{name:"金沙县"},{name:"织金县"},{name:"纳雍县"},{name:"威宁彝族回族苗族自治县"},{name:"赫章县"}]},{name:"黔西南布依族苗族自治州",list:[{name:"兴义市"},{name:"兴仁县"},{name:"普安县"},{name:"晴隆县"},{name:"贞丰县"},{name:"望谟县"},{name:"册亨县"},{name:"安龙县"}]},{name:"黔东南苗族侗族自治州",list:[{name:"凯里市"},{name:"黄平县"},{name:"施秉县"},{name:"三穗县"},{name:"镇远县"},{name:"岑巩县"},{name:"天柱县"},{name:"锦屏县"},{name:"剑河县"},{name:"台江县"},{name:"黎平县"},{name:"榕江县"},{name:"从江县"},{name:"雷山县"},{name:"麻江县"},{name:"丹寨县"}]},{name:"黔南布依族苗族自治州",list:[{name:"都匀市"},{name:"福泉市"},{name:"荔波县"},{name:"贵定县"},{name:"瓮安县"},{name:"独山县"},{name:"平塘县"},{name:"罗甸县"},{name:"长顺县"},{name:"龙里县"},{name:"惠水县"},{name:"三都水族自治县"}]}]},{name:"海南省",list:[{name:"海口市",list:[{name:"秀英区"},{name:"龙华区"},{name:"琼山区"},{name:"美兰区"}]},{name:"三亚市",list:[{name:"市辖区"},{name:"海棠区"},{name:"吉阳区"},{name:"天涯区"},{name:"崖州区"}]},{name:"三沙市",list:[{name:"西沙群岛"},{name:"南沙群岛"},{name:"中沙群岛的岛礁及其海域"}]},{name:"五指山市",list:[{name:"五指山市"}]},{name:"琼海市",list:[{name:"琼海市"}]},{name:"儋州市",list:[{name:"儋州市"}]},{name:"文昌市",list:[{name:"文昌市"}]},{name:"万宁市",list:[{name:"万宁市"}]},{name:"东方市",list:[{name:"东方市"}]},{name:"澄迈县",list:[{name:"澄迈县"}]},{name:"定安县",list:[{name:"定安县"}]},{name:"屯昌县",list:[{name:"屯昌县"}]},{name:"临高县",list:[{name:"临高县"}]},{name:"白沙黎族自治县",list:[{name:"白沙黎族自治县"}]},{name:"昌江黎族自治县",list:[{name:"昌江黎族自治县"}]},{name:"乐东黎族自治县",list:[{name:"乐东黎族自治县"}]},{name:"陵水黎族自治县",list:[{name:"陵水黎族自治县"}]},{name:"保亭黎族苗族自治县",list:[{name:"保亭黎族苗族自治县"}]},{name:"琼中黎族苗族自治县",list:[{name:"琼中黎族苗族自治县"}]}]},{name:"云南省",list:[{name:"昆明市",list:[{name:"五华区"},{name:"盘龙区"},{name:"官渡区"},{name:"西山区"},{name:"东川区"},{name:"呈贡区"},{name:"晋宁县"},{name:"富民县"},{name:"宜良县"},{name:"石林彝族自治县"},{name:"嵩明县"},{name:"禄劝彝族苗族自治县"},{name:"寻甸回族彝族自治县"},{name:"安宁市"}]},{name:"曲靖市",list:[{name:"麒麟区"},{name:"沾益区"},{name:"马龙县"},{name:"陆良县"},{name:"师宗县"},{name:"罗平县"},{name:"富源县"},{name:"会泽县"},{name:"宣威市"}]},{name:"玉溪市",list:[{name:"红塔区"},{name:"江川区"},{name:"澄江县"},{name:"通海县"},{name:"华宁县"},{name:"易门县"},{name:"峨山彝族自治县"},{name:"新平彝族傣族自治县"},{name:"元江哈尼族彝族傣族自治县"}]},{name:"保山市",list:[{name:"隆阳区"},{name:"施甸县"},{name:"龙陵县"},{name:"昌宁县"},{name:"腾冲市"}]},{name:"昭通市",list:[{name:"昭阳区"},{name:"鲁甸县"},{name:"巧家县"},{name:"盐津县"},{name:"大关县"},{name:"永善县"},{name:"绥江县"},{name:"镇雄县"},{name:"彝良县"},{name:"威信县"},{name:"水富县"}]},{name:"丽江市",list:[{name:"古城区"},{name:"玉龙纳西族自治县"},{name:"永胜县"},{name:"华坪县"},{name:"宁蒗彝族自治县"}]},{name:"思茅市",list:[{name:"思茅区"},{name:"宁洱哈尼族彝族自治县"},{name:"墨江哈尼族自治县"},{name:"景东彝族自治县"},{name:"景谷傣族彝族自治县"},{name:"镇沅彝族哈尼族拉祜族自治县"},{name:"江城哈尼族彝族自治县"},{name:"孟连傣族拉祜族佤族自治县"},{name:"澜沧拉祜族自治县"},{name:"西盟佤族自治县"}]},{name:"临沧市",list:[{name:"临翔区"},{name:"凤庆县"},{name:"云县"},{name:"永德县"},{name:"镇康县"},{name:"双江拉祜族佤族布朗族傣族自治县"},{name:"耿马傣族佤族自治县"},{name:"沧源佤族自治县"}]},{name:"文山壮族苗族自治州",list:[{name:"楚雄市"},{name:"双柏县"},{name:"牟定县"},{name:"南华县"},{name:"姚安县"},{name:"大姚县"},{name:"永仁县"},{name:"元谋县"},{name:"武定县"},{name:"禄丰县"}]},{name:"红河哈尼族彝族自治州",list:[{name:"个旧市"},{name:"开远市"},{name:"蒙自市"},{name:"弥勒市"},{name:"屏边苗族自治县"},{name:"建水县"},{name:"石屏县"},{name:"泸西县"},{name:"元阳县"},{name:"红河县"},{name:"金平苗族瑶族傣族自治县"},{name:"绿春县"},{name:"河口瑶族自治县"}]},{name:"西双版纳傣族自治州",list:[{name:"文山市"},{name:"砚山县"},{name:"西畴县"},{name:"麻栗坡县"},{name:"马关县"},{name:"丘北县"},{name:"广南县"},{name:"富宁县"}]},{name:"楚雄彝族自治州",list:[{name:"景洪市"},{name:"勐海县"},{name:"勐腊县"}]},{name:"大理白族自治州",list:[{name:"大理市"},{name:"漾濞彝族自治县"},{name:"祥云县"},{name:"宾川县"},{name:"弥渡县"},{name:"南涧彝族自治县"},{name:"巍山彝族回族自治县"},{name:"永平县"},{name:"云龙县"},{name:"洱源县"},{name:"剑川县"},{name:"鹤庆县"}]},{name:"德宏傣族景颇族自治州",list:[{name:"瑞丽市"},{name:"芒市"},{name:"梁河县"},{name:"盈江县"},{name:"陇川县"}]},{name:"怒江傈傈族自治州",list:[{name:"泸水市"},{name:"福贡县"},{name:"贡山独龙族怒族自治县"},{name:"兰坪白族普米族自治县"}]},{name:"迪庆藏族自治州",list:[{name:"香格里拉市"},{name:"德钦县"},{name:"维西傈僳族自治县"}]}]},{name:"青海省",list:[{name:"西宁市",list:[{name:"城东区"},{name:"城中区"},{name:"城西区"},{name:"城北区"},{name:"大通回族土族自治县"},{name:"湟中县"},{name:"湟源县"}]},{name:"海东市",list:[{name:"乐都区"},{name:"平安区"},{name:"民和回族土族自治县"},{name:"互助土族自治县"},{name:"化隆回族自治县"},{name:"循化撒拉族自治县"}]},{name:"海北藏族自治州",list:[{name:"门源回族自治县"},{name:"祁连县"},{name:"海晏县"},{name:"刚察县"}]},{name:"黄南藏族自治州",list:[{name:"同仁县"},{name:"尖扎县"},{name:"泽库县"},{name:"河南蒙古族自治县"}]},{name:"海南藏族自治州",list:[{name:"共和县"},{name:"同德县"},{name:"贵德县"},{name:"兴海县"},{name:"贵南县"}]},{name:"果洛藏族自治州",list:[{name:"玛沁县"},{name:"班玛县"},{name:"甘德县"},{name:"达日县"},{name:"久治县"},{name:"玛多县"}]},{name:"玉树藏族自治州",list:[{name:"玉树市"},{name:"杂多县"},{name:"称多县"},{name:"治多县"},{name:"囊谦县"},{name:"曲麻莱县"}]},{name:"海西蒙古族藏族自治州",list:[{name:"格尔木市"},{name:"德令哈市"},{name:"乌兰县"},{name:"都兰县"},{name:"天峻县"}]}]},{name:"陕西省",list:[{name:"西安市",list:[{name:"新城区"},{name:"碑林区"},{name:"莲湖区"},{name:"灞桥区"},{name:"未央区"},{name:"雁塔区"},{name:"阎良区"},{name:"临潼区"},{name:"长安区"},{name:"高陵区"},{name:"蓝田县"},{name:"周至县"},{name:"户县"}]},{name:"铜川市",list:[{name:"王益区"},{name:"印台区"},{name:"耀州区"},{name:"宜君县"}]},{name:"宝鸡市",list:[{name:"渭滨区"},{name:"金台区"},{name:"陈仓区"},{name:"凤翔县"},{name:"岐山县"},{name:"扶风县"},{name:"眉县"},{name:"陇县"},{name:"千阳县"},{name:"麟游县"},{name:"凤县"},{name:"太白县"}]},{name:"咸阳市",list:[{name:"秦都区"},{name:"杨陵区"},{name:"渭城区"},{name:"三原县"},{name:"泾阳县"},{name:"乾县"},{name:"礼泉县"},{name:"永寿县"},{name:"彬县"},{name:"长武县"},{name:"旬邑县"},{name:"淳化县"},{name:"武功县"},{name:"兴平市"}]},{name:"渭南市",list:[{name:"临渭区"},{name:"华州区"},{name:"潼关县"},{name:"大荔县"},{name:"合阳县"},{name:"澄城县"},{name:"蒲城县"},{name:"白水县"},{name:"富平县"},{name:"韩城市"},{name:"华阴市"}]},{name:"延安市",list:[{name:"宝塔区"},{name:"安塞区"},{name:"延长县"},{name:"延川县"},{name:"子长县"},{name:"志丹县"},{name:"吴起县"},{name:"甘泉县"},{name:"富县"},{name:"洛川县"},{name:"宜川县"},{name:"黄龙县"},{name:"黄陵县"}]},{name:"汉中市",list:[{name:"汉台区"},{name:"南郑县"},{name:"城固县"},{name:"洋县"},{name:"西乡县"},{name:"勉县"},{name:"宁强县"},{name:"略阳县"},{name:"镇巴县"},{name:"留坝县"},{name:"佛坪县"}]},{name:"榆林市",list:[{name:"榆阳区"},{name:"横山区"},{name:"神木县"},{name:"府谷县"},{name:"靖边县"},{name:"定边县"},{name:"绥德县"},{name:"米脂县"},{name:"佳县"},{name:"吴堡县"},{name:"清涧县"},{name:"子洲县"}]},{name:"安康市",list:[{name:"汉滨区"},{name:"汉阴县"},{name:"石泉县"},{name:"宁陕县"},{name:"紫阳县"},{name:"岚皋县"},{name:"平利县"},{name:"镇坪县"},{name:"旬阳县"},{name:"白河县"}]},{name:"商洛市",list:[{name:"商州区"},{name:"洛南县"},{name:"丹凤县"},{name:"商南县"},{name:"山阳县"},{name:"镇安县"},{name:"柞水县"}]}]},{name:"广西壮族自治区",list:[{name:"南宁市",list:[{name:"兴宁区"},{name:"青秀区"},{name:"江南区"},{name:"西乡塘区"},{name:"良庆区"},{name:"邕宁区"},{name:"武鸣区"},{name:"隆安县"},{name:"马山县"},{name:"上林县"},{name:"宾阳县"},{name:"横县"}]},{name:"柳州市",list:[{name:"城中区"},{name:"鱼峰区"},{name:"柳南区"},{name:"柳北区"},{name:"柳江区"},{name:"柳城县"},{name:"鹿寨县"},{name:"融安县"},{name:"融水苗族自治县"},{name:"三江侗族自治县"}]},{name:"桂林市",list:[{name:"秀峰区"},{name:"叠彩区"},{name:"象山区"},{name:"七星区"},{name:"雁山区"},{name:"临桂区"},{name:"阳朔县"},{name:"灵川县"},{name:"全州县"},{name:"兴安县"},{name:"永福县"},{name:"灌阳县"},{name:"龙胜各族自治县"},{name:"资源县"},{name:"平乐县"},{name:"荔浦县"},{name:"恭城瑶族自治县"}]},{name:"梧州市",list:[{name:"万秀区"},{name:"长洲区"},{name:"龙圩区"},{name:"苍梧县"},{name:"藤县"},{name:"蒙山县"},{name:"岑溪市"}]},{name:"北海市",list:[{name:"海城区"},{name:"银海区"},{name:"铁山港区"},{name:"合浦县"}]},{name:"防城港市",list:[{name:"港口区"},{name:"防城区"},{name:"上思县"},{name:"东兴市"}]},{name:"钦州市",list:[{name:"钦南区"},{name:"钦北区"},{name:"灵山县"},{name:"浦北县"}]},{name:"贵港市",list:[{name:"港北区"},{name:"港南区"},{name:"覃塘区"},{name:"平南县"},{name:"桂平市"}]},{name:"玉林市",list:[{name:"玉州区"},{name:"福绵区"},{name:"容县"},{name:"陆川县"},{name:"博白县"},{name:"兴业县"},{name:"北流市"}]},{name:"百色市",list:[{name:"右江区"},{name:"田阳县"},{name:"田东县"},{name:"平果县"},{name:"德保县"},{name:"那坡县"},{name:"凌云县"},{name:"乐业县"},{name:"田林县"},{name:"西林县"},{name:"隆林各族自治县"},{name:"靖西市"}]},{name:"贺州市",list:[{name:"八步区"},{name:"平桂区"},{name:"昭平县"},{name:"钟山县"},{name:"富川瑶族自治县"}]},{name:"河池市",list:[{name:"金城江区"},{name:"南丹县"},{name:"天峨县"},{name:"凤山县"},{name:"东兰县"},{name:"罗城仫佬族自治县"},{name:"环江毛南族自治县"},{name:"巴马瑶族自治县"},{name:"都安瑶族自治县"},{name:"大化瑶族自治县"},{name:"宜州市"}]},{name:"来宾市",list:[{name:"兴宾区"},{name:"忻城县"},{name:"象州县"},{name:"武宣县"},{name:"金秀瑶族自治县"},{name:"合山市"}]},{name:"崇左市",list:[{name:"江州区"},{name:"扶绥县"},{name:"宁明县"},{name:"龙州县"},{name:"大新县"},{name:"天等县"},{name:"凭祥市"}]}]},{name:"西藏自治区",list:[{name:"拉萨市",list:[{name:"城关区"},{name:"堆龙德庆区"},{name:"林周县"},{name:"当雄县"},{name:"尼木县"},{name:"曲水县"},{name:"达孜县"},{name:"墨竹工卡县"}]},{name:"那曲地区",list:[{name:"那曲县"},{name:"嘉黎县"},{name:"比如县"},{name:"聂荣县"},{name:"安多县"},{name:"申扎县"},{name:"索县"},{name:"班戈县"},{name:"巴青县"},{name:"尼玛县"},{name:"双湖县"}]},{name:"昌都市",list:[{name:"卡若区"},{name:"江达县"},{name:"贡觉县"},{name:"类乌齐县"},{name:"丁青县"},{name:"察雅县"},{name:"八宿县"},{name:"左贡县"},{name:"芒康县"},{name:"洛隆县"},{name:"边坝县"}]},{name:"山南市",list:[{name:"乃东区"},{name:"扎囊县"},{name:"贡嘎县"},{name:"桑日县"},{name:"琼结县"},{name:"曲松县"},{name:"措美县"},{name:"洛扎县"},{name:"加查县"},{name:"隆子县"},{name:"错那县"},{name:"浪卡子县"}]},{name:"日客则市",list:[{name:"桑珠孜区"},{name:"南木林县"},{name:"江孜县"},{name:"定日县"},{name:"萨迦县"},{name:"拉孜县"},{name:"昂仁县"},{name:"谢通门县"},{name:"白朗县"},{name:"仁布县"},{name:"康马县"},{name:"定结县"},{name:"仲巴县"},{name:"亚东县"},{name:"吉隆县"},{name:"聂拉木县"},{name:"萨嘎县"},{name:"岗巴县"}]},{name:"阿里地区",list:[{name:"普兰县"},{name:"札达县"},{name:"噶尔县"},{name:"日土县"},{name:"革吉县"},{name:"改则县"},{name:"措勤县"}]},{name:"林芝市",list:[{name:"巴宜区"},{name:"工布江达县"},{name:"米林县"},{name:"墨脱县"},{name:"波密县"},{name:"察隅县"},{name:"朗县"}]}]},{name:"宁夏回族自治区",list:[{name:"银川市",list:[{name:"兴庆区"},{name:"西夏区"},{name:"金凤区"},{name:"永宁县"},{name:"贺兰县"},{name:"灵武市"}]},{name:"石嘴山市",list:[{name:"大武口区"},{name:"惠农区"},{name:"平罗县"}]},{name:"吴忠市",list:[{name:"利通区"},{name:"红寺堡区"},{name:"盐池县"},{name:"同心县"},{name:"青铜峡市"}]},{name:"固原市",list:[{name:"原州区"},{name:"西吉县"},{name:"隆德县"},{name:"泾源县"},{name:"彭阳县"}]},{name:"中卫市",list:[{name:"沙坡头区"},{name:"中宁县"},{name:"海原县"}]}]},{name:"新疆维吾尔自治区",list:[{name:"乌鲁木齐市",list:[{name:"天山区"},{name:"沙依巴克区"},{name:"新市区"},{name:"水磨沟区"},{name:"头屯河区"},{name:"达坂城区"},{name:"米东区"},{name:"乌鲁木齐县"}]},{name:"克拉玛依市",list:[{name:"独山子区"},{name:"克拉玛依区"},{name:"白碱滩区"},{name:"乌尔禾区"}]},{name:"吐鲁番市",list:[{name:"高昌区"},{name:"鄯善县"},{name:"托克逊县"}]},{name:"哈密市",list:[{name:"伊州区"},{name:"巴里坤哈萨克自治县"},{name:"伊吾县"}]},{name:"阿克苏地区",list:[{name:"阿克苏市"},{name:"温宿县"},{name:"库车县"},{name:"沙雅县"},{name:"新和县"},{name:"拜城县"},{name:"乌什县"},{name:"阿瓦提县"},{name:"柯坪县"}]},{name:"喀什地区",list:[{name:"喀什市"},{name:"疏附县"},{name:"疏勒县"},{name:"英吉沙县"},{name:"泽普县"},{name:"莎车县"},{name:"叶城县"},{name:"麦盖提县"},{name:"岳普湖县"},{name:"伽师县"},{name:"巴楚县"},{name:"塔什库尔干塔吉克自治县"}]},{name:"和田地区",list:[{name:"和田市"},{name:"和田县"},{name:"墨玉县"},{name:"皮山县"},{name:"洛浦县"},{name:"策勒县"},{name:"于田县"},{name:"民丰县"}]},{name:"昌吉回族自治州",list:[{name:"昌吉市"},{name:"阜康市"},{name:"呼图壁县"},{name:"玛纳斯县"},{name:"奇台县"},{name:"吉木萨尔县"},{name:"木垒哈萨克自治县"}]},{name:"博尔塔拉蒙古自治州",list:[{name:"博乐市"},{name:"阿拉山口市"},{name:"精河县"},{name:"温泉县"}]},{name:"巴音郭楞蒙古自治州",list:[{name:"库尔勒市"},{name:"轮台县"},{name:"尉犁县"},{name:"若羌县"},{name:"且末县"},{name:"焉耆回族自治县"},{name:"和静县"},{name:"和硕县"},{name:"博湖县"}]},{name:"克孜勒苏柯尔克孜自治州",list:[{name:"阿图什市"},{name:"阿克陶县"},{name:"阿合奇县"},{name:"乌恰县"}]},{name:"伊犁哈萨克自治州",list:[{name:"伊宁市"},{name:"奎屯市"},{name:"霍尔果斯市"},{name:"伊宁县"},{name:"察布查尔锡伯自治县"},{name:"霍城县"},{name:"巩留县"},{name:"新源县"},{name:"昭苏县"},{name:"特克斯县"},{name:"尼勒克县"}]},{name:"塔城地区",list:[{name:"塔城市"},{name:"乌苏市"},{name:"额敏县"},{name:"沙湾县"},{name:"托里县"},{name:"裕民县"},{name:"和布克赛尔蒙古自治县"}]},{name:"阿勒泰地区",list:[{name:"阿勒泰市"},{name:"布尔津县"},{name:"富蕴县"},{name:"福海县"},{name:"哈巴河县"},{name:"青河县"},{name:"吉木乃县"}]},{name:"石河子市",list:[{name:"石河子市"}]},{name:"阿拉尔市",list:[{name:"阿拉尔市"}]},{name:"图木舒克市",list:[{name:"图木舒克市"}]},{name:"五家渠市",list:[{name:"五家渠市"}]},{name:"北屯市",list:[{name:"北屯市"}]},{name:"铁门关市",list:[{name:"铁门关市"}]},{name:"双河市",list:[{name:"铁门关市"}]},{name:"可克达拉市",list:[{name:"可克达拉市"}]},{name:"昆玉市",list:[{name:"昆玉市"}]}]},{name:"内蒙古自治区",list:[{name:"呼和浩特市",list:[{name:"新城区"},{name:"回民区"},{name:"玉泉区"},{name:"赛罕区"},{name:"土默特左旗"},{name:"托克托县"},{name:"和林格尔县"},{name:"清水河县"},{name:"武川县"}]},{name:"包头市",list:[{name:"东河区"},{name:"昆都仑区"},{name:"青山区"},{name:"石拐区"},{name:"白云鄂博矿区"},{name:"九原区"},{name:"土默特右旗"},{name:"固阳县"},{name:"达尔罕茂明安联合旗"}]},{name:"乌海市",list:[{name:"海勃湾区"},{name:"海南区"},{name:"乌达区"}]},{name:"赤峰市",list:[{name:"红山区"},{name:"元宝山区"},{name:"松山区"},{name:"阿鲁科尔沁旗"},{name:"巴林左旗"},{name:"巴林右旗"},{name:"林西县"},{name:"克什克腾旗"},{name:"翁牛特旗"},{name:"喀喇沁旗"},{name:"宁城县"},{name:"敖汉旗"}]},{name:"通辽市",list:[{name:"科尔沁区"},{name:"科尔沁左翼中旗"},{name:"科尔沁左翼后旗"},{name:"开鲁县"},{name:"库伦旗"},{name:"奈曼旗"},{name:"扎鲁特旗"},{name:"霍林郭勒市"}]},{name:"鄂尔多斯市",list:[{name:"东胜区"},{name:"康巴什区"},{name:"达拉特旗"},{name:"准格尔旗"},{name:"鄂托克前旗"},{name:"鄂托克旗"},{name:"杭锦旗"},{name:"乌审旗"},{name:"伊金霍洛旗"}]},{name:"呼伦贝尔市",list:[{name:"海拉尔区"},{name:"扎赉诺尔区"},{name:"阿荣旗"},{name:"莫力达瓦达斡尔族自治旗"},{name:"鄂伦春自治旗"},{name:"鄂温克族自治旗"},{name:"陈巴尔虎旗"},{name:"新巴尔虎左旗"},{name:"新巴尔虎右旗"},{name:"满洲里市"},{name:"牙克石市"},{name:"扎兰屯市"},{name:"额尔古纳市"},{name:"根河市"}]},{name:"巴彦淖尔市",list:[{name:"临河区"},{name:"五原县"},{name:"磴口县"},{name:"乌拉特前旗"},{name:"乌拉特中旗"},{name:"乌拉特后旗"},{name:"杭锦后旗"}]},{name:"乌兰察布市市",list:[{name:"集宁区"},{name:"卓资县"},{name:"化德县"},{name:"商都县"},{name:"兴和县"},{name:"凉城县"},{name:"察哈尔右翼前旗"},{name:"察哈尔右翼中旗"},{name:"察哈尔右翼后旗"},{name:"四子王旗"},{name:"丰镇市"}]},{name:"锡林郭勒盟",list:[{name:"乌兰浩特市"},{name:"阿尔山市"},{name:"科尔沁右翼前旗"},{name:"科尔沁右翼中旗"},{name:"扎赉特旗"},{name:"突泉县"}]},{name:"兴安盟",list:[{name:"二连浩特市"},{name:"锡林浩特市"},{name:"阿巴嘎旗"},{name:"苏尼特左旗"},{name:"苏尼特右旗"},{name:"东乌珠穆沁旗"},{name:"西乌珠穆沁旗"},{name:"太仆寺旗"},{name:"镶黄旗"},{name:"正镶白旗"},{name:"正蓝旗"},{name:"多伦县"}]},{name:"阿拉善盟",list:[{name:"阿拉善左旗"},{name:"阿拉善右旗"},{name:"额济纳旗"}]}]},{name:"澳门特别行政区",list:[{name:"澳门特别行政区",list:[{name:"澳门特别行政区"}]}]},{name:"香港特别行政区",list:[{name:"香港特别行政区",list:[{name:"中西区"},{name:"湾仔区"},{name:"东区"},{name:"南区"},{name:"油尖旺区"},{name:"深水埗区"},{name:"九龙城区"},{name:"黄大仙区"},{name:"观塘区"},{name:"北区"},{name:"大埔区"},{name:"沙田区"},{name:"西贡区"},{name:"荃湾区"},{name:"屯门区"},{name:"元朗区"},{name:"葵青区"},{name:"离岛区"}]}]}]}},props:{showSheetView:{type:Boolean,default:!1},defaultIndexs:{type:Array,default:0},sheetTitle:{type:String,default:"请选择"}},created:function(){this.viewTitle=this.sheetTitle,this.selValue=this.defaultIndexs,this.col1Index=this.selValue[0],this.col2Index=this.selValue[1],this.col3Index=this.selValue[2]},computed:{},watch:{showSheetView:{handler:function(e){this.modalAnimation=e},immediate:!0}},methods:{cancelAction:function(){this.modalAnimation=!1;var e=this;setTimeout((function(){e.$emit("onSelected",{cancel:!0})}),350)},okAction:function(){this.modalAnimation=!1;var e=this.dataList[this.col1Index].name,n=this.dataList[this.col1Index].list[this.col2Index].name,a=this.dataList[this.col1Index].list[this.col2Index].list[this.col3Index].name,m=this;setTimeout((function(){m.$emit("onSelected",{data:{province:e,city:n,area:a,text:e+","+n+","+a},cancel:!1,confirm:!0})}),350)},bindChange:function(e){var n=e.detail.value;this.col1Index=n[0],this.col2Index=n[1],this.col3Index=n[2]}}};n.default=m},1728:function(e,n,a){a.r(n);var m=a(1729),t=a.n(m);for(var i in m)["default"].indexOf(i)<0&&function(e){a.d(n,e,(function(){return m[e]}))}(i);n.default=t.a},1729:function(e,n,a){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/shop/address/zxp-uniRegionSheet-create-component",{"pages/shop/address/zxp-uniRegionSheet-create-component":function(e,n,a){a("2").createComponent(a(1723))}},[["pages/shop/address/zxp-uniRegionSheet-create-component"]]]); 
 			}); 	require("pages/shop/address/zxp-uniRegionSheet.js");
 		__wxRoute = 'pages/shop/shop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/shop/shop.js';	define("pages/shop/shop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/shop/shop"],{863:function(n,e,t){(function(n,e){var o=t(4);t(26),o(t(25));var i=o(t(864));n.__webpack_require_UNI_MP_PLUGIN__=t,e(i.default)}).call(this,t(1).default,t(2).createPage)},864:function(n,e,t){t.r(e);var o=t(865),i=t(867);for(var r in i)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return i[n]}))}(r);t(870),t(872);var s=t(38),u=Object(s.default)(i.default,o.render,o.staticRenderFns,!1,null,"71bf3ec6",null,!1,o.components,void 0);u.options.__file="pages/shop/shop.vue",e.default=u.exports},865:function(n,e,t){t.r(e);var o=t(866);t.d(e,"render",(function(){return o.render})),t.d(e,"staticRenderFns",(function(){return o.staticRenderFns})),t.d(e,"recyclableRender",(function(){return o.recyclableRender})),t.d(e,"components",(function(){return o.components}))},866:function(n,e,t){var o;t.r(e),t.d(e,"render",(function(){return i})),t.d(e,"staticRenderFns",(function(){return s})),t.d(e,"recyclableRender",(function(){return r})),t.d(e,"components",(function(){return o}));try{o={uSwiper:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-swiper/u-swiper")]).then(t.bind(null,1290))},uIcon:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-icon/u-icon")]).then(t.bind(null,1123))},mescrollUni:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni")]).then(t.bind(null,1242))}}}catch(n){if(-1===n.message.indexOf("Cannot find module")||-1===n.message.indexOf(".vue"))throw n;console.error(n.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var i=function(){var n=this,e=(n.$createElement,n._self._c,n.bannerList.length),t=n.recommendList.length,o=t>0?n.__map(n.recommendList,(function(e,t){return{$orig:n.__get_orig(e),g2:n.recommendList.length}})):null;n._isMounted||(n.e0=function(e){return n.currentNum=e.current}),n.$mp.data=Object.assign({},{$root:{g0:e,g1:t,l0:o}})},r=!1,s=[];i._withStripped=!0},867:function(n,e,t){t.r(e);var o=t(868),i=t.n(o);for(var r in o)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(r);e.default=i.a},868:function(n,e,t){(function(n){var o=t(4);Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var i=t(869),r={components:{header1:(o(t(292)),function(){t.e("common/header").then(function(){return resolve(t(980))}.bind(null,t)).catch(t.oe)}),productList1:function(){t.e("common/shop/productList1").then(function(){return resolve(t(1709))}.bind(null,t)).catch(t.oe)}},mixins:["MescrollMixin"],data:function(){return{title:"商城",bannerList:[],recommendList:[],dataList:[],upOption:{page:{size:10,num:0},noMoreSize:5,textNoMore:"没有更多了",empty:{tip:"~暂无数据~",icon:"http://cdn.uviewui.com/uview/empty/order.png"}},num:0,num1:2,rank:4}},onLoad:function(){this.getSwiper(),this.getStore()},methods:{getSwiper:function(){var n=this;(0,i.shopSwiper)().then((function(e){console.log(e),n.bannerList=e.rows}))},getStore:function(){var n=this;(0,i.shopStore)().then((function(e){console.log(e),n.recommendList=e.rows}))},moreStore:function(){this.R.goto("./allStore")},mescrollInit:function(n){this.mescroll=n},downCallback:function(){this.mescroll.resetUpScroll()},sales:function(n){this.num=n,console.log(this.num),0==this.num&&2==this.num1&&(this.rank=4),0==this.num&&3==this.num1&&(this.rank=3),1==this.num&&2==this.num1&&(this.rank=2),1==this.num&&4==this.num1&&(this.rank=1),this.mescroll.resetUpScroll()},changePrice:function(n){this.num1=n,2==this.num1&&0==this.num&&(this.rank=4),2==this.num1&&1==this.num&&(this.rank=2),3==this.num1&&0==this.num&&(this.rank=3),3==this.num1&&1==this.num&&(this.rank=1),this.mescroll.resetUpScroll()},upCallback:function(n){var e=this,t={pageNum:n.num,pageSize:n.size,appid:this.appid,rank:this.rank};"wx3b589f66a89dc1b9"==t.appid?t.appid="":t.appid=this.appid,(0,i.shopList)(t).then((function(t){var o=t.rows,i=o.length,r=t.total;1==n.num&&(e.dataList=[]),e.dataList=e.dataList.concat(o),e.mescroll.endBySize(i,r)})).catch((function(n){console.log(n),e.mescroll.endErr()}))},goInfo:function(e){this.appid==e.appid?this.R.goto("./shopInfo",{id:e.id}):n.navigateToMiniProgram({appId:e.appid,path:"/pages/shop/shopInfo?id="+e.id,envVersion:"trial",success:function(n){console.log("跳转小程序成功！",n)}})},storeInfo:function(n){this.R.goto("./storeSort",{id:n})},bannerClick:function(n){console.log(n),this.bannerList[n].url&&this.R.goto("../webView",{url:this.bannerList[n].url})}}};e.default=r}).call(this,t(1).default)},870:function(n,e,t){t.r(e);var o=t(871),i=t.n(o);for(var r in o)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(r);e.default=i.a},871:function(n,e,t){},872:function(n,e,t){t.r(e);var o=t(873),i=t.n(o);for(var r in o)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(r);e.default=i.a},873:function(n,e,t){}},[[863,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/shop/shop.js");
 		__wxRoute = 'pages/shop/allStore';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/shop/allStore.js';	define("pages/shop/allStore.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/shop/allStore"],{874:function(n,e,t){(function(n,e){var o=t(4);t(26),o(t(25));var r=o(t(875));n.__webpack_require_UNI_MP_PLUGIN__=t,e(r.default)}).call(this,t(1).default,t(2).createPage)},875:function(n,e,t){t.r(e);var o=t(876),r=t(878);for(var c in r)["default"].indexOf(c)<0&&function(n){t.d(e,n,(function(){return r[n]}))}(c);t(880),t(882);var i=t(38),u=Object(i.default)(r.default,o.render,o.staticRenderFns,!1,null,"00e502e0",null,!1,o.components,void 0);u.options.__file="pages/shop/allStore.vue",e.default=u.exports},876:function(n,e,t){t.r(e);var o=t(877);t.d(e,"render",(function(){return o.render})),t.d(e,"staticRenderFns",(function(){return o.staticRenderFns})),t.d(e,"recyclableRender",(function(){return o.recyclableRender})),t.d(e,"components",(function(){return o.components}))},877:function(n,e,t){var o;t.r(e),t.d(e,"render",(function(){return r})),t.d(e,"staticRenderFns",(function(){return i})),t.d(e,"recyclableRender",(function(){return c})),t.d(e,"components",(function(){return o}));try{o={uSearch:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-search/u-search")]).then(t.bind(null,1314))},mescrollUni:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni")]).then(t.bind(null,1242))}}}catch(n){if(-1===n.message.indexOf("Cannot find module")||-1===n.message.indexOf(".vue"))throw n;console.error(n.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var r=function(){this.$createElement;this._self._c},c=!1,i=[];r._withStripped=!0},878:function(n,e,t){t.r(e);var o=t(879),r=t.n(o);for(var c in o)["default"].indexOf(c)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(c);e.default=r.a},879:function(n,e,t){var o=t(4);Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0,o(t(292));var r=t(869),c={mixins:["MescrollMixin"],components:{storeList:function(){t.e("common/shop/storeList").then(function(){return resolve(t(1716))}.bind(null,t)).catch(t.oe)}},data:function(){return{title:"店铺列表",keyword:"",dataList:[],upOption:{page:{size:10,num:0},noMoreSize:5,textNoMore:"没有更多了",empty:{tip:"~暂无数据~",icon:"http://cdn.uviewui.com/uview/empty/order.png"}}}},methods:{search:function(){this.mescroll.resetUpScroll()},mescrollInit:function(n){this.mescroll=n},downCallback:function(){this.mescroll.resetUpScroll()},storeInfo:function(n){this.R.goto("./storeSort",{id:n})},upCallback:function(n){var e=this,t={pageNum:n.num,pageSize:n.size,storeName:this.keyword};(0,r.shopStore)(t).then((function(t){var o=t.rows,r=o.length,c=t.total;1==n.num&&(e.dataList=[]),e.dataList=e.dataList.concat(o),e.mescroll.endBySize(r,c),console.log(e.dataList)})).catch((function(n){console.log(n),e.mescroll.endErr()}))}}};e.default=c},880:function(n,e,t){t.r(e);var o=t(881),r=t.n(o);for(var c in o)["default"].indexOf(c)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(c);e.default=r.a},881:function(n,e,t){},882:function(n,e,t){t.r(e);var o=t(883),r=t.n(o);for(var c in o)["default"].indexOf(c)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(c);e.default=r.a},883:function(n,e,t){}},[[874,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/shop/allStore.js");
 		__wxRoute = 'pages/shop/storeSort';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/shop/storeSort.js';	define("pages/shop/storeSort.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/shop/storeSort"],{884:function(n,e,t){(function(n,e){var o=t(4);t(26),o(t(25));var r=o(t(885));n.__webpack_require_UNI_MP_PLUGIN__=t,e(r.default)}).call(this,t(1).default,t(2).createPage)},885:function(n,e,t){t.r(e);var o=t(886),r=t(888);for(var i in r)["default"].indexOf(i)<0&&function(n){t.d(e,n,(function(){return r[n]}))}(i);t(890),t(892);var c=t(38),s=Object(c.default)(r.default,o.render,o.staticRenderFns,!1,null,"91e94802",null,!1,o.components,void 0);s.options.__file="pages/shop/storeSort.vue",e.default=s.exports},886:function(n,e,t){t.r(e);var o=t(887);t.d(e,"render",(function(){return o.render})),t.d(e,"staticRenderFns",(function(){return o.staticRenderFns})),t.d(e,"recyclableRender",(function(){return o.recyclableRender})),t.d(e,"components",(function(){return o.components}))},887:function(n,e,t){var o;t.r(e),t.d(e,"render",(function(){return r})),t.d(e,"staticRenderFns",(function(){return c})),t.d(e,"recyclableRender",(function(){return i})),t.d(e,"components",(function(){return o}));try{o={uIcon:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-icon/u-icon")]).then(t.bind(null,1123))},mescrollUni:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni")]).then(t.bind(null,1242))}}}catch(n){if(-1===n.message.indexOf("Cannot find module")||-1===n.message.indexOf(".vue"))throw n;console.error(n.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var r=function(){this.$createElement;this._self._c},i=!1,c=[];r._withStripped=!0},888:function(n,e,t){t.r(e);var o=t(889),r=t.n(o);for(var i in o)["default"].indexOf(i)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(i);e.default=r.a},889:function(n,e,t){var o=t(4);Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0,o(t(292));var r=t(869),i={mixins:["MescrollMixin"],components:{storeList:function(){t.e("common/shop/storeList").then(function(){return resolve(t(1716))}.bind(null,t)).catch(t.oe)}},data:function(){return{title:"店铺",keyword:"",dataList:[],id:"",upOption:{page:{size:10,num:0},noMoreSize:5,textNoMore:"没有更多了",empty:{tip:"~暂无数据~",icon:"http://cdn.uviewui.com/uview/empty/order.png"}},info:{},scrollTop:0,type1Height:"90rpx",type1LineHeight:"90rpx",type1Size:"28rpx",index1:0,listLeft:[],cateId:""}},onLoad:function(n){console.log(n),this.id=n.id,this.getInfo()},methods:{getInfo:function(){var n=this;(0,r.shopStoreInfo)(this.id).then((function(e){console.log(e),n.info=e.data,n.getProductCate(),n.mescroll.resetUpScroll()}))},mescrollInit:function(n){this.mescroll=n},downCallback:function(){this.mescroll.resetUpScroll()},getProductCate:function(){var n=this;(0,r.listStoreProductCate)({pageSize:999,storeId:this.info.id}).then((function(e){console.log(e),n.listLeft=e.rows,e.rows.length>0&&(n.cateId=e.rows[0].id)}))},changeType1:function(n,e){console.log(n),this.cateId=n.id,this.index1=e,this.mescroll.resetUpScroll()},upCallback:function(n){var e=this,t={pageNum:n.num,pageSize:n.size,storeId:this.info.id,cateId:this.cateId};(0,r.shopList)(t).then((function(t){var o=t.rows,r=o.length,i=t.total;1==n.num&&(e.dataList=[]),e.dataList=e.dataList.concat(o),e.mescroll.endBySize(r,i),console.log(e.dataList)})).catch((function(n){console.log(n),e.mescroll.endErr()}))},goInfo:function(n){this.R.goto("./shopInfo",{id:n})}}};e.default=i},890:function(n,e,t){t.r(e);var o=t(891),r=t.n(o);for(var i in o)["default"].indexOf(i)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(i);e.default=r.a},891:function(n,e,t){},892:function(n,e,t){t.r(e);var o=t(893),r=t.n(o);for(var i in o)["default"].indexOf(i)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(i);e.default=r.a},893:function(n,e,t){}},[[884,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/shop/storeSort.js");
 		__wxRoute = 'pages/shop/shopInfo';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/shop/shopInfo.js';	define("pages/shop/shopInfo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../@babel/runtime/helpers/Objectvalues"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/shop/shopInfo"],{894:function(n,t,e){(function(n,t){var o=e(4);e(26),o(e(25));var i=o(e(895));n.__webpack_require_UNI_MP_PLUGIN__=e,t(i.default)}).call(this,e(1).default,e(2).createPage)},895:function(n,t,e){e.r(t);var o=e(896),i=e(898);for(var r in i)["default"].indexOf(r)<0&&function(n){e.d(t,n,(function(){return i[n]}))}(r);e(900),e(902);var u=e(38),c=Object(u.default)(i.default,o.render,o.staticRenderFns,!1,null,"236f3994",null,!1,o.components,void 0);c.options.__file="pages/shop/shopInfo.vue",t.default=c.exports},896:function(n,t,e){e.r(t);var o=e(897);e.d(t,"render",(function(){return o.render})),e.d(t,"staticRenderFns",(function(){return o.staticRenderFns})),e.d(t,"recyclableRender",(function(){return o.recyclableRender})),e.d(t,"components",(function(){return o.components}))},897:function(n,t,e){var o;e.r(t),e.d(t,"render",(function(){return i})),e.d(t,"staticRenderFns",(function(){return u})),e.d(t,"recyclableRender",(function(){return r})),e.d(t,"components",(function(){return o}));try{o={uSwiper:function(){return Promise.all([e.e("common/vendor"),e.e("uni_modules/uview-ui/components/u-swiper/u-swiper")]).then(e.bind(null,1290))},uNumberBox:function(){return Promise.all([e.e("common/vendor"),e.e("uni_modules/uview-ui/components/u-number-box/u-number-box")]).then(e.bind(null,1201))},uIcon:function(){return Promise.all([e.e("common/vendor"),e.e("uni_modules/uview-ui/components/u-icon/u-icon")]).then(e.bind(null,1123))}}}catch(n){if(-1===n.message.indexOf("Cannot find module")||-1===n.message.indexOf(".vue"))throw n;console.error(n.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var i=function(){var n=this,t=(n.$createElement,n._self._c,n.__map(n.info.newArr,(function(t,e){return{$orig:n.__get_orig(t),l0:n.__map(t.children,(function(t,e){return{$orig:n.__get_orig(t),g0:n.info.attrId.includes(t.id)}}))}})));n._isMounted||(n.e0=function(t){return n.currentNum=t.current}),n.$mp.data=Object.assign({},{$root:{l1:t}})},r=!1,u=[];i._withStripped=!0},898:function(n,t,e){e.r(t);var o=e(899),i=e.n(o);for(var r in o)["default"].indexOf(r)<0&&function(n){e.d(t,n,(function(){return o[n]}))}(r);t.default=i.a},899:function(n,t,e){(function(n,o){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=e(869),r={components:{},data:function(){return{title:"商品详情",id:"",info:{},indx1:0,indx2:0,num:"1",bannerList:[]}},onLoad:function(n){this.id=n.id,this.getInfo()},methods:{getInfo:function(){var n=this;(0,i.shopInfo)(this.id).then((function(t){console.log(t),n.bannerList=t.data.sliderImage.split(","),n.info=t.data;var e={};n.info.attrId=[],n.info.attrValues=[],n.info.storeProductAttrList.forEach((function(t,e){""==t.attrName&&n.info.storeProductAttrList.splice(e,1)})),n.info.storeProductAttrList.forEach((function(t,o){""==t.attrName&&n.info.storeProductAttrList.splice(o,1);var i=t.attrName;e[i]||(e[i]={attrName:i,children:[]}),e[i].children.push(t)})),n.info.newArr=Object.values(e),n.info.newArr.forEach((function(t){n.info.attrId.push(t.children[0].id),n.info.attrValues.push(t.children[0].attrValues)})),console.log(Object.values(e)),console.log(n.info),n.getShopSpec()}))},speciTyle2:function(n,t,e){this.info.attrId.splice(n,1,e.id),this.info.attrValues.splice(n,1,e.attrValues),this.$forceUpdate(),this.getShopSpec()},getShopSpec:function(){var n=this;console.log(this.info.attrId.join(","));var t={productId:this.id,sku:this.info.attrValues.join(",")};(0,i.shopSpec)(t).then((function(t){console.log(t),n.info.price=t.rows[0].price}))},addShopCar:function(){console.log(this.info);var t={storeProductId:this.info.id,storeId:this.info.storeId,amount:this.num,oneSpecification:this.info.attrId[0],twoSpecification:this.info.attrId[1]};(0,i.addShopCar)(t).then((function(t){n.$u.toast("添加成功")}))},goShopCar:function(){this.R.goto("./shopCar")},pay:function(){this.info.amount=this.num,delete this.info.description,delete this.info.sliderImage,console.log(this.info),o.navigateTo({url:"./orderInfo?data="+JSON.stringify(this.info)})}}};t.default=r}).call(this,e(2).default,e(1).default)},900:function(n,t,e){e.r(t);var o=e(901),i=e.n(o);for(var r in o)["default"].indexOf(r)<0&&function(n){e.d(t,n,(function(){return o[n]}))}(r);t.default=i.a},901:function(n,t,e){},902:function(n,t,e){e.r(t);var o=e(903),i=e.n(o);for(var r in o)["default"].indexOf(r)<0&&function(n){e.d(t,n,(function(){return o[n]}))}(r);t.default=i.a},903:function(n,t,e){}},[[894,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/shop/shopInfo.js");
 		__wxRoute = 'pages/shop/orderInfo';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/shop/orderInfo.js';	define("pages/shop/orderInfo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/shop/orderInfo"],{904:function(t,e,o){(function(t,e){var i=o(4);o(26),i(o(25));var n=i(o(905));t.__webpack_require_UNI_MP_PLUGIN__=o,e(n.default)}).call(this,o(1).default,o(2).createPage)},905:function(t,e,o){o.r(e);var i=o(906),n=o(908);for(var a in n)["default"].indexOf(a)<0&&function(t){o.d(e,t,(function(){return n[t]}))}(a);o(910),o(912);var r=o(38),s=Object(r.default)(n.default,i.render,i.staticRenderFns,!1,null,"4f14947c",null,!1,i.components,void 0);s.options.__file="pages/shop/orderInfo.vue",e.default=s.exports},906:function(t,e,o){o.r(e);var i=o(907);o.d(e,"render",(function(){return i.render})),o.d(e,"staticRenderFns",(function(){return i.staticRenderFns})),o.d(e,"recyclableRender",(function(){return i.recyclableRender})),o.d(e,"components",(function(){return i.components}))},907:function(t,e,o){var i;o.r(e),o.d(e,"render",(function(){return n})),o.d(e,"staticRenderFns",(function(){return r})),o.d(e,"recyclableRender",(function(){return a})),o.d(e,"components",(function(){return i}));try{i={uNumberBox:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-number-box/u-number-box")]).then(o.bind(null,1201))},uPicker:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-picker/u-picker")]).then(o.bind(null,1209))}}}catch(t){if(-1===t.message.indexOf("Cannot find module")||-1===t.message.indexOf(".vue"))throw t;console.error(t.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var n=function(){var t=this,e=(t.$createElement,t._self._c,parseFloat(t.price).toFixed(2)),o=parseFloat(t.price).toFixed(2);t.$mp.data=Object.assign({},{$root:{g0:e,g1:o}})},a=!1,r=[];n._withStripped=!0},908:function(t,e,o){o.r(e);var i=o(909),n=o.n(i);for(var a in i)["default"].indexOf(a)<0&&function(t){o.d(e,t,(function(){return i[t]}))}(a);e.default=n.a},909:function(t,e,o){(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var i=o(869),n=o(196),a={components:{},data:function(){return{title:"确认订单",data:null,item:null,addressData:null,freightData:0,price:0,oldPrice:0,show:!1,columns:[],discount:null,couponsId:null,disValue:1}},onLoad:function(t){var e=this;t.address&&(this.addressData=JSON.parse(t.address),this.shopFreight()),t.item&&(console.log(t.item),console.log(JSON.parse(t.item)),this.item=JSON.parse(t.item),this.item.forEach((function(t){e.oldPrice+=t.price*t.amount})),console.log(this.oldPrice)),t.data&&(console.log("2222"),console.log(t.data),console.log(JSON.parse(t.data)),this.data=JSON.parse(t.data),this.data.attrArr=[],this.data.attrId.forEach((function(t){e.data.storeProductAttrList.forEach((function(o){t==o.id&&e.data.attrArr.push(o.attrValues)}))})),this.oldPrice=this.data.price*this.data.amount,console.log(this.data)),this.getAddress(),this.getDiscount()},onShow:function(){var e=this;t.$on("refreshPreviousPage",(function(t){e.refreshPage(t.data)}))},methods:{refreshPage:function(t){console.log(t),this.addressData=t,this.shopFreight()},addAddress:function(){this.R.goto("./addressList")},getAddress:function(){var t=this,e={pageNum:1,pageSize:9999,userId:this.S.get("userInfo2").userid};(0,i.addressList)(e).then((function(e){e.rows.forEach((function(e){1==e.isDefault&&(t.addressData=e,t.shopFreight())}))})).catch((function(e){console.log(e),t.mescroll.endErr()}))},shopFreight:function(){var t=this,e={pageNum:1,pageSize:9999,storeId:this.data.storeId||this.item[0].storeId};(0,i.shopFreight)(e).then((function(e){console.log(e),e.rows.forEach((function(e){e.province==t.addressData.provinceDistrict.split(",")[0]&&(t.freightData=e.price)})),console.log(t.freightData),console.log(t.oldPrice),t.price=parseFloat(t.oldPrice+t.freightData),console.log(t.price)}))},getDiscount:function(){var t=this,e={pageNum:1,pageSize:9999,appid:this.appid};(0,i.shopDiscount)(e).then((function(e){console.log(e),e.rows.forEach((function(t){t.label=t.discount+"折优惠卷"})),t.columns.push(e.rows),console.log(t.columns)}))},showDis:function(){this.show=!0},confirm:function(t){console.log(t),this.discount=t.value[0].label,this.couponsId=t.value[0].id,this.disValue=t.value[0].discount/10,this.price=this.oldPrice*(t.value[0].discount/10)+this.freightData,this.show=!1},cancel:function(){this.show=!1},changeNum:function(t,e){var o=this;this.data&&(this.oldPrice=0,this.oldPrice=this.data.price*t.value,this.price=parseFloat(this.oldPrice*this.disValue+this.freightData).toFixed(2)),this.item&&(this.item[e].amount=t.value,console.log(this.item[e].amount),this.oldPrice=0,this.item.forEach((function(t){o.oldPrice+=t.price*t.amount})),this.oldPrice=this.oldPrice.toFixed(2),this.price=parseFloat(this.oldPrice*this.disValue+this.freightData).toFixed(2))},creatOrder:function(){var e=this,o={orderAmount:this.price,paymentAmount:this.price,appid:this.appid,orderStore:{storeId:this.data?this.data.storeId:this.item[0].storeId,realName:this.addressData.realName,phone:this.addressData.phone,provinceDistrict:this.addressData.provinceDistrict,detail:this.addressData.detail,orderSource:"小程序",payWay:"1",postage:this.freightData,couponsId:this.couponsId},oederModule:"商场",storeProductList:[]};if(this.data){if(console.log(this.data),this.data.stock<this.data.amount)return t.$u.toast("购买数量大于库存!");o.storeProductList=[],o.storeProductList.push({id:this.data.id,amount:this.data.amount,oneSpecification:this.data.attrId[0],twoSpecification:this.data.attrId[1]})}if(this.item){for(var a=0;a<=this.item.length-1;a++)if(this.item[0].stock<this.item[0].amount)return t.$u.toast("购买数量大于库存!");o.storeProductList=[],this.item.forEach((function(t){o.storeProductList.push({id:t.storeProductId,amount:t.amount,oneSpecification:t.oneSpecificationId,twoSpecificationId:t.twoSpecificationId})}))}console.log(o),t.showLoading({title:"正在加载..."}),(0,i.shopCreateOrder)(o).then((function(o){if(200==o.code){t.hideLoading(),console.log(o);var i={id:o.data.id,number:o.data.orderNum,openId:t.getStorageSync("openId"),money:o.data.paymentAmount,appid:e.appid,body:o.data.oederModule};(0,n.wxPayNumber)(i).then((function(o){console.log(o),t.requestPayment({timeStamp:o.data.timeStamp,nonceStr:o.data.nonceStr,package:o.data.package,signType:o.data.signType,paySign:o.data.paySign,success:function(e){t.showToast({title:"支付成功"}),t.redirectTo({url:"/pages/venueBook/myOrder"})},fail:function(o){console.log(o),t.showModal({content:"支付失败,用户取消",showCancel:!1}),e.info.orderState="0"},complete:function(){e.loading=!1,e.disable=!1}})}))}})).catch((function(e){t.hideLoading()}))}}};e.default=a}).call(this,o(2).default)},910:function(t,e,o){o.r(e);var i=o(911),n=o.n(i);for(var a in i)["default"].indexOf(a)<0&&function(t){o.d(e,t,(function(){return i[t]}))}(a);e.default=n.a},911:function(t,e,o){},912:function(t,e,o){o.r(e);var i=o(913),n=o.n(i);for(var a in i)["default"].indexOf(a)<0&&function(t){o.d(e,t,(function(){return i[t]}))}(a);e.default=n.a},913:function(t,e,o){}},[[904,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/shop/orderInfo.js");
 		__wxRoute = 'pages/shop/addressList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/shop/addressList.js';	define("pages/shop/addressList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/shop/addressList"],{914:function(n,e,t){(function(n,e){var o=t(4);t(26),o(t(25));var r=o(t(915));n.__webpack_require_UNI_MP_PLUGIN__=t,e(r.default)}).call(this,t(1).default,t(2).createPage)},915:function(n,e,t){t.r(e);var o=t(916),r=t(918);for(var i in r)["default"].indexOf(i)<0&&function(n){t.d(e,n,(function(){return r[n]}))}(i);t(920),t(922);var c=t(38),u=Object(c.default)(r.default,o.render,o.staticRenderFns,!1,null,"1129e512",null,!1,o.components,void 0);u.options.__file="pages/shop/addressList.vue",e.default=u.exports},916:function(n,e,t){t.r(e);var o=t(917);t.d(e,"render",(function(){return o.render})),t.d(e,"staticRenderFns",(function(){return o.staticRenderFns})),t.d(e,"recyclableRender",(function(){return o.recyclableRender})),t.d(e,"components",(function(){return o.components}))},917:function(n,e,t){var o;t.r(e),t.d(e,"render",(function(){return r})),t.d(e,"staticRenderFns",(function(){return c})),t.d(e,"recyclableRender",(function(){return i})),t.d(e,"components",(function(){return o}));try{o={mescrollUni:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni")]).then(t.bind(null,1242))},uIcon:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-icon/u-icon")]).then(t.bind(null,1123))}}}catch(n){if(-1===n.message.indexOf("Cannot find module")||-1===n.message.indexOf(".vue"))throw n;console.error(n.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var r=function(){this.$createElement;this._self._c},i=!1,c=[];r._withStripped=!0},918:function(n,e,t){t.r(e);var o=t(919),r=t.n(o);for(var i in o)["default"].indexOf(i)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(i);e.default=r.a},919:function(n,e,t){(function(n){var o=t(4);Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var r=t(869),i=(o(t(292)),{mixins:["MescrollMixin"],components:{},data:function(){return{title:"修改地址",dataList:[],upOption:{page:{size:10,num:0},noMoreSize:5,textNoMore:"没有更多了",empty:{tip:"~暂无数据~",icon:"http://cdn.uviewui.com/uview/empty/order.png"}}}},onShow:function(){this.mescroll.resetUpScroll()},methods:{mescrollInit:function(n){this.mescroll=n},downCallback:function(){this.mescroll.resetUpScroll()},upCallback:function(n){var e=this,t={pageNum:n.num,pageSize:n.size,userId:this.S.get("userInfo2").userid};(0,r.addressList)(t).then((function(t){var o=t.rows,r=o.length,i=t.total;1==n.num&&(e.dataList=[]),e.dataList=e.dataList.concat(o),e.mescroll.endBySize(r,i),console.log(e.dataList)})).catch((function(n){console.log(n),e.mescroll.endErr()}))},saveAddress:function(e){n.$emit("refreshPreviousPage",{data:e}),n.navigateBack({delta:1})},add:function(){this.R.goto("./addAddress")},edit:function(n){this.R.goto("./addAddress",{id:n})}}});e.default=i}).call(this,t(2).default)},920:function(n,e,t){t.r(e);var o=t(921),r=t.n(o);for(var i in o)["default"].indexOf(i)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(i);e.default=r.a},921:function(n,e,t){},922:function(n,e,t){t.r(e);var o=t(923),r=t.n(o);for(var i in o)["default"].indexOf(i)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(i);e.default=r.a},923:function(n,e,t){}},[[914,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/shop/addressList.js");
 		__wxRoute = 'pages/shop/addAddress';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/shop/addAddress.js';	define("pages/shop/addAddress.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/shop/addAddress"],{924:function(e,n,t){(function(e,n){var o=t(4);t(26),o(t(25));var r=o(t(925));e.__webpack_require_UNI_MP_PLUGIN__=t,n(r.default)}).call(this,t(1).default,t(2).createPage)},925:function(e,n,t){t.r(n);var o=t(926),r=t(928);for(var i in r)["default"].indexOf(i)<0&&function(e){t.d(n,e,(function(){return r[e]}))}(i);t(930),t(932);var u=t(38),s=Object(u.default)(r.default,o.render,o.staticRenderFns,!1,null,"0b4b113a",null,!1,o.components,void 0);s.options.__file="pages/shop/addAddress.vue",n.default=s.exports},926:function(e,n,t){t.r(n);var o=t(927);t.d(n,"render",(function(){return o.render})),t.d(n,"staticRenderFns",(function(){return o.staticRenderFns})),t.d(n,"recyclableRender",(function(){return o.recyclableRender})),t.d(n,"components",(function(){return o.components}))},927:function(e,n,t){var o;t.r(n),t.d(n,"render",(function(){return r})),t.d(n,"staticRenderFns",(function(){return u})),t.d(n,"recyclableRender",(function(){return i})),t.d(n,"components",(function(){return o}));try{o={"u-Form":function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u--form/u--form")]).then(t.bind(null,1165))},uFormItem:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-form-item/u-form-item")]).then(t.bind(null,1171))},"u-Input":function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u--input/u--input")]).then(t.bind(null,1179))},uSwitch:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-switch/u-switch")]).then(t.bind(null,1234))},uModal:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-modal/u-modal")]).then(t.bind(null,1423))}}}catch(e){if(-1===e.message.indexOf("Cannot find module")||-1===e.message.indexOf(".vue"))throw e;console.error(e.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var r=function(){this.$createElement;this._self._c},i=!1,u=[];r._withStripped=!0},928:function(e,n,t){t.r(n);var o=t(929),r=t.n(o);for(var i in o)["default"].indexOf(i)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(i);n.default=r.a},929:function(e,n,t){(function(e){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var o=t(869),r={components:{uniRegionSheet:function(){t.e("pages/shop/address/zxp-uniRegionSheet").then(function(){return resolve(t(1723))}.bind(null,t)).catch(t.oe)}},data:function(){return{title:"收货地址",showSheetView:!1,form:{realName:"",phone:"",provinceDistrict:"",detail:"",isDefault:"0"},rules:{realName:{type:"string",required:!0,message:"请填写姓名",trigger:["blur","change"]},phone:{type:"string",required:!0,message:"请填写收货人电话",trigger:["blur","change"]},provinceDistrict:{type:"string",required:!0,message:"请填写收货人所在省收货人所在区",trigger:["blur","change"]},detail:{type:"string",required:!0,message:"请填写收货人详细地址",trigger:["blur","change"]}},id:"",showDel:!1,addressData:{name:"",phone:"",details:""}}},onLoad:function(e){this.id=e.id,this.id&&this.getInfo()},methods:{cityShow:function(){this.showSheetView=!0},onSelected:function(e){console.log(e),this.showSheetView=!1,this.form.provinceDistrict=e.data.text},getInfo:function(){var e=this;(0,o.addressInfo)(this.id).then((function(n){console.log(n),e.form=n.data}))},saveAddress:function(){var n=this;this.$refs.uForm.validate().then((function(t){console.log(n.form),e.showLoading({title:"正在加载..."}),(0,o.addAddress)(n.form).then((function(t){e.showToast({title:"新增成功!"}),e.hideLoading(),n.R.back()}))}))},edit:function(){var n=this;e.showLoading({title:"正在加载..."}),this.$refs.uForm.validate().then((function(t){console.log(n.form),(0,o.editAddress)(n.form).then((function(t){e.showToast({title:"修改成功!"}),e.hideLoading(),n.R.back()}))}))},del:function(){this.showDel=!0},confirmDel:function(){var n=this;e.showLoading({title:"正在加载..."}),(0,o.delAddress)(this.id).then((function(t){200==t.code&&(e.showToast({title:"删除成功!"}),e.hideLoading(),n.R.back())}))},cancelDel:function(){this.showDel=!1},pasteContent:function(){var n=this,t=this;e.getClipboardData({success:function(e){console.log(e);var o=e.data,r=n.extractPhoneNumber(o),i=n.extractName(o,r),u=n.extractAddress(o,r),s=n.cleanText(i),a=n.cleanText(r),c=n.cleanText(u);console.log("姓名:",s),console.log("手机号:",a),console.log("收货地址:",c),""!=s&&(t.form.realName=s),""!=a&&(t.form.phone=a),""!=c&&(t.form.detail=c)},fail:function(e){console.log(e)}})},extractPhoneNumber:function(e){var n=e.match(/\d{11}/);return n?n[0]:""},extractName:function(e,n){var t=e.indexOf(n);return t>0?e.substring(0,t).trim():""},extractAddress:function(e,n){var t=e.indexOf(n);return t>0?e.substring(t+n.length).trim():""},cleanText:function(e){return e.replace(/\/|姓名：|手机号：|收货地址：|地址：/g,"")}}};n.default=r}).call(this,t(2).default)},930:function(e,n,t){t.r(n);var o=t(931),r=t.n(o);for(var i in o)["default"].indexOf(i)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(i);n.default=r.a},931:function(e,n,t){},932:function(e,n,t){t.r(n);var o=t(933),r=t.n(o);for(var i in o)["default"].indexOf(i)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(i);n.default=r.a},933:function(e,n,t){}},[[924,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/shop/addAddress.js");
 		__wxRoute = 'pages/shop/shopCar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/shop/shopCar.js';	define("pages/shop/shopCar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../@babel/runtime/helpers/Objectvalues"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/shop/shopCar"],{934:function(n,e,t){(function(n,e){var o=t(4);t(26),o(t(25));var r=o(t(935));n.__webpack_require_UNI_MP_PLUGIN__=t,e(r.default)}).call(this,t(1).default,t(2).createPage)},935:function(n,e,t){t.r(e);var o=t(936),r=t(938);for(var i in r)["default"].indexOf(i)<0&&function(n){t.d(e,n,(function(){return r[n]}))}(i);t(940),t(942);var c=t(38),a=Object(c.default)(r.default,o.render,o.staticRenderFns,!1,null,"11359d5e",null,!1,o.components,void 0);a.options.__file="pages/shop/shopCar.vue",e.default=a.exports},936:function(n,e,t){t.r(e);var o=t(937);t.d(e,"render",(function(){return o.render})),t.d(e,"staticRenderFns",(function(){return o.staticRenderFns})),t.d(e,"recyclableRender",(function(){return o.recyclableRender})),t.d(e,"components",(function(){return o.components}))},937:function(n,e,t){var o;t.r(e),t.d(e,"render",(function(){return r})),t.d(e,"staticRenderFns",(function(){return c})),t.d(e,"recyclableRender",(function(){return i})),t.d(e,"components",(function(){return o}));try{o={uModal:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-modal/u-modal")]).then(t.bind(null,1423))}}}catch(n){if(-1===n.message.indexOf("Cannot find module")||-1===n.message.indexOf(".vue"))throw n;console.error(n.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var r=function(){this.$createElement;this._self._c},i=!1,c=[];r._withStripped=!0},938:function(n,e,t){t.r(e);var o=t(939),r=t.n(o);for(var i in o)["default"].indexOf(i)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(i);e.default=r.a},939:function(n,e,t){(function(n){var o=t(4);Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var r=t(869),i={mixins:["MescrollMixin"],components:{shopCar:(o(t(292)),function(){t.e("common/shop/shopCarList").then(function(){return resolve(t(1730))}.bind(null,t)).catch(t.oe)})},data:function(){return{title:"购物车",dataList:[],showDel:!1,upOption:{page:{size:10,num:0},noMoreSize:5,textNoMore:"没有更多了",empty:{tip:"~暂无数据~",icon:"http://cdn.uviewui.com/uview/empty/order.png"}},ids:""}},methods:{getList:function(){var n=this;(0,r.shopCarList)({pageNum:1,pageSize:999999}).then((function(e){console.log(n.dataList),n.dataList=e.rows;var t={};n.dataList.forEach((function(n,e){var o=n.storeId,r=n.storeName;t[o]||(t[o]={storeId:o,storeName:r,children:[]}),t[o].children.push(n)})),n.dataList=Object.values(t)})).catch((function(e){console.log(e),n.mescroll.endErr()}))},del:function(n){console.log(n),this.ids=n,this.showDel=!0},confirmDel:function(){var e=this;n.showLoading({title:"正在加载..."}),(0,r.shopCarDel)(this.ids).then((function(t){200==t.code&&(n.$u.toast("删除成功!"),n.hideLoading(),e.getList(),e.showDel=!1)}))},cancelDel:function(){this.showDel=!1}},onShow:function(){this.getList()},onLoad:function(){}};e.default=i}).call(this,t(2).default)},940:function(n,e,t){t.r(e);var o=t(941),r=t.n(o);for(var i in o)["default"].indexOf(i)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(i);e.default=r.a},941:function(n,e,t){},942:function(n,e,t){t.r(e);var o=t(943),r=t.n(o);for(var i in o)["default"].indexOf(i)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(i);e.default=r.a},943:function(n,e,t){}},[[934,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/shop/shopCar.js");
 		__wxRoute = 'pages/shop/orderDetails';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/shop/orderDetails.js';	define("pages/shop/orderDetails.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/shop/orderDetails"],{944:function(n,e,t){(function(n,e){var o=t(4);t(26),o(t(25));var i=o(t(945));n.__webpack_require_UNI_MP_PLUGIN__=t,e(i.default)}).call(this,t(1).default,t(2).createPage)},945:function(n,e,t){t.r(e);var o=t(946),i=t(948);for(var r in i)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return i[n]}))}(r);t(950),t(952);var a=t(38),u=Object(a.default)(i.default,o.render,o.staticRenderFns,!1,null,"8bcf8838",null,!1,o.components,void 0);u.options.__file="pages/shop/orderDetails.vue",e.default=u.exports},946:function(n,e,t){t.r(e);var o=t(947);t.d(e,"render",(function(){return o.render})),t.d(e,"staticRenderFns",(function(){return o.staticRenderFns})),t.d(e,"recyclableRender",(function(){return o.recyclableRender})),t.d(e,"components",(function(){return o.components}))},947:function(n,e,t){var o;t.r(e),t.d(e,"render",(function(){return i})),t.d(e,"staticRenderFns",(function(){return a})),t.d(e,"recyclableRender",(function(){return r})),t.d(e,"components",(function(){return o}));try{o={uCountDown:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-count-down/u-count-down")]).then(t.bind(null,1591))},uSteps:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-steps/u-steps")]).then(t.bind(null,1737))},uStepsItem:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-steps-item/u-steps-item")]).then(t.bind(null,1745))}}}catch(n){if(-1===n.message.indexOf("Cannot find module")||-1===n.message.indexOf(".vue"))throw n;console.error(n.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var i=function(){this.$createElement;this._self._c},r=!1,a=[];i._withStripped=!0},948:function(n,e,t){t.r(e);var o=t(949),i=t.n(o);for(var r in o)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(r);e.default=i.a},949:function(n,e,t){(function(n,o){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var i=t(196),r=t(869),a={components:{},data:function(){return{title:"订单详细",statusList:["等待支付","待发货","已完成","已退款","交易关闭","待退款"],id:"",info:{},logisticsData:{}}},onLoad:function(n){this.id=n.id,this.getDetail()},onShow:function(){this.getDetail()},methods:{getDetail:function(){var n=this;(0,i.orderDetail)(this.id).then((function(e){console.log(e),n.info=e.data,n.info.orderJson=JSON.parse(n.info.orderJson),n.getLogistics()}))},finish:function(){this.getDetail()},getLogistics:function(){var n=this;(0,r.shopLogistics)("78715907158162").then((function(e){200==e.code&&(n.logisticsData=JSON.parse(e.msg).data,console.log(n.logisticsData))}))},go_phone:function(e){n.makePhoneCall({phoneNumber:e})},goPay:function(n){var e=this;console.log(n);var t={id:n.id,number:n.orderNum,openId:o.getStorageSync("openId"),money:n.paymentAmount,appid:this.appid,body:n.oederModule};(0,i.wxPayNumber)(t).then((function(n){console.log(n),o.requestPayment({timeStamp:n.data.timeStamp,nonceStr:n.data.nonceStr,package:n.data.package,signType:n.data.signType,paySign:n.data.paySign,success:function(n){o.showToast({title:"支付成功"}),e.getDetail()},fail:function(n){console.log(n),o.showModal({content:"支付失败,用户取消",showCancel:!1}),e.info.orderState="0"},complete:function(){e.loading=!1,e.disable=!1}})}))},refund:function(n){this.R.goto("./refund",{id:n})}}};e.default=a}).call(this,t(1).default,t(2).default)},950:function(n,e,t){t.r(e);var o=t(951),i=t.n(o);for(var r in o)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(r);e.default=i.a},951:function(n,e,t){},952:function(n,e,t){t.r(e);var o=t(953),i=t.n(o);for(var r in o)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(r);e.default=i.a},953:function(n,e,t){}},[[944,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/shop/orderDetails.js");
 		__wxRoute = 'pages/shop/refund';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/shop/refund.js';	define("pages/shop/refund.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/shop/refund"],{954:function(n,e,t){(function(n,e){var o=t(4);t(26),o(t(25));var r=o(t(955));n.__webpack_require_UNI_MP_PLUGIN__=t,e(r.default)}).call(this,t(1).default,t(2).createPage)},955:function(n,e,t){t.r(e);var o=t(956),r=t(958);for(var u in r)["default"].indexOf(u)<0&&function(n){t.d(e,n,(function(){return r[n]}))}(u);t(960),t(962);var i=t(38),a=Object(i.default)(r.default,o.render,o.staticRenderFns,!1,null,"1b810448",null,!1,o.components,void 0);a.options.__file="pages/shop/refund.vue",e.default=a.exports},956:function(n,e,t){t.r(e);var o=t(957);t.d(e,"render",(function(){return o.render})),t.d(e,"staticRenderFns",(function(){return o.staticRenderFns})),t.d(e,"recyclableRender",(function(){return o.recyclableRender})),t.d(e,"components",(function(){return o.components}))},957:function(n,e,t){var o;t.r(e),t.d(e,"render",(function(){return r})),t.d(e,"staticRenderFns",(function(){return i})),t.d(e,"recyclableRender",(function(){return u})),t.d(e,"components",(function(){return o}));try{o={uRadioGroup:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-radio-group/u-radio-group")]).then(t.bind(null,1185))},uRadio:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-radio/u-radio")]).then(t.bind(null,1193))},"u-Textarea":function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u--textarea/u--textarea")]).then(t.bind(null,1099))}}}catch(n){if(-1===n.message.indexOf("Cannot find module")||-1===n.message.indexOf(".vue"))throw n;console.error(n.message),console.error("1. 排查组件名称拼写是否正确"),console.error("2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"),console.error("3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件")}var r=function(){this.$createElement;this._self._c},u=!1,i=[];r._withStripped=!0},958:function(n,e,t){t.r(e);var o=t(959),r=t.n(o);for(var u in o)["default"].indexOf(u)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(u);e.default=r.a},959:function(n,e,t){(function(n){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var o=t(196),r={components:{header1:function(){t.e("common/header").then(function(){return resolve(t(980))}.bind(null,t)).catch(t.oe)}},data:function(){return{title:"申请退款",count:5,refundState:"",imgArr:[],grade:"",step:1,radiovalue1:"0",id:""}},onLoad:function(n){this.id=n.id},methods:{sumbit:function(){var e=this;if(""==this.refundState)return this.R.toast("请填写您的退款理由!");var t={id:this.id,orefund:{remark:this.refundState,yuliu1:this.radiovalue1}};n.showLoading({title:"正在提交"}),(0,o.refund)(t).then((function(t){e.R.toast("提交成功!"),n.hideLoading(),setTimeout((function(){e.R.back()}),1500)})).catch((function(t){e.R.toast("退款失败!"),n.hideLoading()}))}}};e.default=r}).call(this,t(2).default)},960:function(n,e,t){t.r(e);var o=t(961),r=t.n(o);for(var u in o)["default"].indexOf(u)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(u);e.default=r.a},961:function(n,e,t){},962:function(n,e,t){t.r(e);var o=t(963),r=t.n(o);for(var u in o)["default"].indexOf(u)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(u);e.default=r.a},963:function(n,e,t){}},[[954,"common/runtime","common/vendor"]]]); 
 			}); 	require("pages/shop/refund.js");
 	
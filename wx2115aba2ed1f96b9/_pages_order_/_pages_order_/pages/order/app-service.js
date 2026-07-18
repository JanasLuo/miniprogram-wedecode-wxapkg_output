/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx6=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx6:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx6 || [];
function gz$gwx6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_1)return __WXML_GLOBAL__.ops_cached.$gwx6_1
__WXML_GLOBAL__.ops_cached.$gwx6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'orderDetail']])
Z([3,'base-page data-v-66e05ae6'])
Z([3,'backPage'])
Z([3,'#FFFFFF'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'#000000'])
Z([3,'订单详情'])
Z([3,'data-v-66e05ae6'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^backPage']],[[4],[[5],[[4],[[5],[1,'backpage']]]]]]]]])
Z([1,true])
Z(z[10])
Z([3,'7096c97e-1'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'orderDetail']],[[6],[[7],[3,'orderDetail']],[3,'showToPay']]],[[2,'!'],[[6],[[6],[[7],[3,'orderDetail']],[3,'showToPay']],[3,'canPay']]]],[[6],[[6],[[7],[3,'orderDetail']],[3,'showToPay']],[3,'notPayTips']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'orderDetail']],[[6],[[7],[3,'orderDetail']],[3,'iosNotPay']]],[[2,'!'],[[6],[[6],[[7],[3,'orderDetail']],[3,'iosNotPay']],[3,'canPay']]]],[[6],[[6],[[7],[3,'orderDetail']],[3,'iosNotPay']],[3,'tips']]])
Z([3,'content data-v-66e05ae6'])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[6],[[6],[[7],[3,'orderDetail']],[3,'showToPay']],[3,'canPay']],[[7],[3,'isShowOrderPay']]],[[2,'=='],[[6],[[7],[3,'orderDetail']],[3,'hasExpressInfo']],[1,1]]],[1,'padding-bottom:280rpx;'],[1,'padding-bottom:32rpx;']])
Z([[2,'&&'],[[7],[3,'contactInfo']],[[6],[[7],[3,'contactInfo']],[3,'contactName']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'orderDetail']],[[6],[[7],[3,'orderDetail']],[3,'childOrder']]],[[2,'>'],[[6],[[6],[[7],[3,'orderDetail']],[3,'childOrder']],[3,'length']],[1,0]]])
Z([3,'key'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l2']])
Z(z[19])
Z([3,'ch'])
Z([3,'info'])
Z([[6],[[7],[3,'item']],[3,'l1']])
Z(z[23])
Z([3,'goods data-v-66e05ae6'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'info']],[3,'$orig']],[3,'packageGoods']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'info']],[3,'$orig']],[3,'packageGoods']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'info']],[3,'$orig']],[3,'giftGoodsInfo']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'info']],[3,'$orig']],[3,'giftGoodsInfo']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'info']],[3,'$orig']],[3,'giftStatus']],[1,1]],[[2,'<'],[[6],[[6],[[7],[3,'info']],[3,'$orig']],[3,'giftStatus']],[1,4]]])
Z(z[5])
Z([3,'jump data-v-66e05ae6'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'showChooseGiftModal']],[[4],[[5],[[5],[1,'$0']],[1,'$1']]]],[[4],[[5],[[5],[[4],[[5],[[5],[[4],[[5],[[5],[[5],[1,'orderDetail.childOrder']],[1,'']],[[7],[3,'key']]]]],[[4],[[5],[[5],[[5],[[5],[1,'goodsInfo']],[1,'']],[[7],[3,'ch']]],[1,'realPrice']]]]]],[[4],[[5],[[5],[[4],[[5],[[5],[[5],[1,'orderDetail.childOrder']],[1,'']],[[7],[3,'key']]]]],[[4],[[5],[[5],[[5],[[5],[1,'goodsInfo']],[1,'']],[[7],[3,'ch']]],[1,'goodsId']]]]]]]]]]]]]]])
Z([[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'$orig']],[3,'giftStatus']],[1,2]])
Z([[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'$orig']],[3,'giftStatus']],[1,3]])
Z([[2,'<'],[[7],[3,'keyIndex']],[[2,'-'],[[6],[[6],[[7],[3,'orderDetail']],[3,'goodsInfo']],[3,'length']],[1,1]]])
Z([3,'keyIndex'])
Z(z[20])
Z([[6],[[7],[3,'$root']],[3,'l4']])
Z(z[37])
Z(z[27])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'packageGoods']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'packageGoods']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'giftGoodsInfo']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'giftGoodsInfo']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'giftStatus']],[1,1]],[[2,'<'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'giftStatus']],[1,4]]])
Z(z[5])
Z(z[32])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'showChooseGiftModal']],[[4],[[5],[[5],[1,'$0']],[1,'$1']]]],[[4],[[5],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'orderDetail.goodsInfo']],[1,'']],[[7],[3,'keyIndex']]],[1,'realPrice']]]]]],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'orderDetail.goodsInfo']],[1,'']],[[7],[3,'keyIndex']]],[1,'goodsId']]]]]]]]]]]]]]])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'giftStatus']],[1,2]])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'giftStatus']],[1,3]])
Z(z[36])
Z([[2,'&&'],[[7],[3,'invoiceLogisticInfo']],[[6],[[7],[3,'invoiceLogisticInfo']],[3,'logisticNumber']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isShowOrderPay']],[[6],[[6],[[7],[3,'orderDetail']],[3,'showToPay']],[3,'canPay']]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'orderDetail']],[3,'iosNotPay']]],[[2,'&&'],[[6],[[7],[3,'orderDetail']],[3,'iosNotPay']],[[6],[[6],[[7],[3,'orderDetail']],[3,'iosNotPay']],[3,'canPay']]]]])
Z([3,'#FDF2E2'])
Z(z[4])
Z(z[8])
Z([3,'#FC5531'])
Z([[6],[[7],[3,'orderDetail']],[3,'expireSec']])
Z([1,false])
Z(z[58])
Z(z[56])
Z([3,'7096c97e-3'])
Z([[2,'=='],[[6],[[7],[3,'orderDetail']],[3,'hasExpressInfo']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'orderDetail']],[3,'orderStatus']],[1,4]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'loginSuccess']],[[7],[3,'showChooseGift']]],[[7],[3,'orderNumber']]])
Z([[7],[3,'addressId']])
Z(z[4])
Z(z[5])
Z(z[5])
Z(z[8])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^closeModal']],[[4],[[5],[[4],[[5],[1,'closeChooseGiftModal']]]]]]]],[[4],[[5],[[5],[1,'^loadAddressInfo']],[[4],[[5],[[4],[[5],[1,'loadAddressInfo']]]]]]]]])
Z([[7],[3,'orderHaveAddress']])
Z([[7],[3,'orderNumber']])
Z([3,'7096c97e-4'])
Z([[7],[3,'privacyConfirmModalShow']])
Z(z[4])
Z(z[8])
Z([3,'7096c97e-5'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_1);return __WXML_GLOBAL__.ops_cached.$gwx6_1
}
function gz$gwx6_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_2)return __WXML_GLOBAL__.ops_cached.$gwx6_2
__WXML_GLOBAL__.ops_cached.$gwx6_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'base-page'])
Z([3,'backPage'])
Z([3,'#FFFFFF'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'#000000'])
Z([3,'我的订单'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^backPage']],[[4],[[5],[[4],[[5],[1,'backPage']]]]]]]]])
Z([1,true])
Z(z[8])
Z([3,'439118e4-2'])
Z([[2,'>'],[[6],[[7],[3,'orderList']],[3,'length']],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'orderList']])
Z([3,'id'])
Z(z[4])
Z([3,'info'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goToInfo']],[[4],[[5],[[5],[1,'$0']],[1,'$1']]]],[[4],[[5],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'orderList']],[1,'id']],[[6],[[7],[3,'item']],[3,'id']]],[1,'id']]]]]],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'orderList']],[1,'id']],[[6],[[7],[3,'item']],[3,'id']]],[1,'orderNumber']]]]]]]]]]]]]]])
Z([3,'top'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'orderStatus']],[1,1]],[[2,'>'],[[6],[[7],[3,'item']],[3,'expireSec']],[1,0]]])
Z(z[3])
Z([3,'#FC5531'])
Z([[6],[[7],[3,'item']],[3,'expireSec']])
Z([1,false])
Z(z[24])
Z(z[22])
Z([[2,'+'],[1,'439118e4-3-'],[[7],[3,'index']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'goodsInfo']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'totalPrice']]],[[2,'!='],[[6],[[7],[3,'item']],[3,'totalPrice']],[[6],[[7],[3,'item']],[3,'realPrice']]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'childOrder']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'item']],[3,'showToPay']],[3,'notPayTips']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'iosNotPay']],[[6],[[6],[[7],[3,'item']],[3,'iosNotPay']],[3,'tips']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'item']],[3,'iosNotPay']],[3,'tips']],[3,'length']],[1,0]]])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'orderStatus']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'hasExpressInfo']],[1,1]]],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'item']],[3,'giftStatus']],[1,1]],[[2,'<'],[[6],[[7],[3,'item']],[3,'giftStatus']],[1,4]]]])
Z([3,'bottom'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'item']],[3,'giftStatus']],[1,1]],[[2,'<'],[[6],[[7],[3,'item']],[3,'giftStatus']],[1,4]]])
Z(z[4])
Z([3,'submit-order submit-order-other'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'selectGift']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'$1']],[1,'$2']],[1,'$3']]]],[[4],[[5],[[5],[[5],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'orderList']],[1,'id']],[[6],[[7],[3,'item']],[3,'id']]],[1,'id']]]]]],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'orderList']],[1,'id']],[[6],[[7],[3,'item']],[3,'id']]],[1,'orderNumber']]]]]],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'orderList']],[1,'id']],[[6],[[7],[3,'item']],[3,'id']]],[1,'goodsInfo.__$n0.realPrice']]]]]],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'orderList']],[1,'id']],[[6],[[7],[3,'item']],[3,'id']]],[1,'goodsInfo.__$n0.goodsId']]]]]]]]]]]]]]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'giftStatus']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'giftStatus']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'hasExpressInfo']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'orderStatus']],[1,1]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isShowOrderPay']],[[6],[[6],[[7],[3,'item']],[3,'showToPay']],[3,'canPay']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'orderStatus']],[1,1]]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'iosNotPay']]],[[2,'&&'],[[6],[[7],[3,'item']],[3,'iosNotPay']],[[6],[[6],[[7],[3,'item']],[3,'iosNotPay']],[3,'canPay']]]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'orderStatus']],[1,4]])
Z([[2,'==='],[[6],[[7],[3,'orderList']],[3,'length']],[1,0]])
Z([[7],[3,'privacyConfirmModalShow']])
Z(z[3])
Z([3,'439118e4-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_2);return __WXML_GLOBAL__.ops_cached.$gwx6_2
}
function gz$gwx6_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_3)return __WXML_GLOBAL__.ops_cached.$gwx6_3
__WXML_GLOBAL__.ops_cached.$gwx6_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'base-page'])
Z([3,'backPage'])
Z([3,'#FFFFFF'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'#000000'])
Z([3,'物流信息'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^backPage']],[[4],[[5],[[4],[[5],[1,'backPage']]]]]]]]])
Z([1,true])
Z(z[8])
Z([3,'733399fd-1'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'logisticsDetailList']])
Z(z[11])
Z([[6],[[7],[3,'item']],[3,'number']])
Z([3,'logistics-detail'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'unfoldOption']],[1,true]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'issign']],[1,1]])
Z([[7],[3,'privacyConfirmModalShow']])
Z(z[3])
Z([3,'733399fd-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_3);return __WXML_GLOBAL__.ops_cached.$gwx6_3
}
__WXML_GLOBAL__.ops_set.$gwx6=z;
__WXML_GLOBAL__.ops_init.$gwx6=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/order/info.wxml','./pages/order/list.wxml','./pages/order/logistics.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var oJ=_mz(z,'header-bar',['backName',2,'backgroundColor',1,'bind:__l',2,'bind:backPage',3,'centerColor',4,'centerText',5,'class',6,'data-event-opts',7,'isSearchBox',8,'isShowBack',9,'vueId',10],[],e,s,gg)
_(xC,oJ)
var oD=_v()
_(xC,oD)
if(_oz(z,13,e,s,gg)){oD.wxVkey=1
}
else{oD.wxVkey=2
var lK=_v()
_(oD,lK)
if(_oz(z,14,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
}
var aL=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,17,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,18,e,s,gg)){eN.wxVkey=1
var oP=_v()
_(eN,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_v()
_(cT,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_n('view')
_rz(z,e2,'class',27,lY,oX,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,28,lY,oX,gg)){b3.wxVkey=1
}
var o4=_v()
_(e2,o4)
if(_oz(z,29,lY,oX,gg)){o4.wxVkey=1
var o6=_v()
_(o4,o6)
if(_oz(z,30,lY,oX,gg)){o6.wxVkey=1
var f7=_mz(z,'view',['catchtap',31,'class',1,'data-event-opts',2],[],lY,oX,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,34,lY,oX,gg)){c8.wxVkey=1
}
var h9=_v()
_(f7,h9)
if(_oz(z,35,lY,oX,gg)){h9.wxVkey=1
}
c8.wxXCkey=1
h9.wxXCkey=1
_(o6,f7)
}
o6.wxXCkey=1
}
var x5=_v()
_(e2,x5)
if(_oz(z,36,lY,oX,gg)){x5.wxVkey=1
}
b3.wxXCkey=1
o4.wxXCkey=1
x5.wxXCkey=1
_(aZ,e2)
return aZ
}
oV.wxXCkey=2
_2z(z,25,cW,fS,oR,gg,oV,'info','ch','ch')
return cT
}
oP.wxXCkey=2
_2z(z,21,xQ,e,s,gg,oP,'item','key','key')
}
else{eN.wxVkey=2
var o0=_v()
_(eN,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_n('view')
_rz(z,eFB,'class',41,lCB,oBB,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,42,lCB,oBB,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,43,lCB,oBB,gg)){oHB.wxVkey=1
var oJB=_v()
_(oHB,oJB)
if(_oz(z,44,lCB,oBB,gg)){oJB.wxVkey=1
var fKB=_mz(z,'view',['catchtap',45,'class',1,'data-event-opts',2],[],lCB,oBB,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,48,lCB,oBB,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,49,lCB,oBB,gg)){hMB.wxVkey=1
}
cLB.wxXCkey=1
hMB.wxXCkey=1
_(oJB,fKB)
}
oJB.wxXCkey=1
}
var xIB=_v()
_(eFB,xIB)
if(_oz(z,50,lCB,oBB,gg)){xIB.wxVkey=1
}
bGB.wxXCkey=1
oHB.wxXCkey=1
xIB.wxXCkey=1
_(aDB,eFB)
return aDB
}
o0.wxXCkey=2
_2z(z,39,cAB,e,s,gg,o0,'item','keyIndex','keyIndex')
}
var bO=_v()
_(aL,bO)
if(_oz(z,51,e,s,gg)){bO.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
_(xC,aL)
var fE=_v()
_(xC,fE)
if(_oz(z,52,e,s,gg)){fE.wxVkey=1
var oNB=_mz(z,'uni-countdown',['backgroundColor',53,'bind:__l',1,'class',2,'color',3,'second',4,'showDay',5,'showColon',6,'splitorColor',7,'vueId',8],[],e,s,gg)
_(fE,oNB)
}
var cF=_v()
_(xC,cF)
if(_oz(z,62,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(xC,hG)
if(_oz(z,63,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(xC,oH)
if(_oz(z,64,e,s,gg)){oH.wxVkey=1
var cOB=_mz(z,'choose-gift',['addressId',65,'bind:__l',1,'bind:closeModal',2,'bind:loadAddressInfo',3,'class',4,'data-event-opts',5,'orderHaveAddress',6,'orderNo',7,'vueId',8],[],e,s,gg)
_(oH,cOB)
}
var cI=_v()
_(xC,cI)
if(_oz(z,74,e,s,gg)){cI.wxVkey=1
var oPB=_mz(z,'privacy-confirm',['bind:__l',75,'class',1,'vueId',2],[],e,s,gg)
_(cI,oPB)
}
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
cI.wxXCkey=3
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx6_2()
var aRB=_n('view')
_rz(z,aRB,'class',0,e,s,gg)
var oVB=_mz(z,'header-bar',['backName',1,'backgroundColor',1,'bind:__l',2,'bind:backPage',3,'centerColor',4,'centerText',5,'data-event-opts',6,'isSearchBox',7,'isShowBack',8,'vueId',9],[],e,s,gg)
_(aRB,oVB)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,11,e,s,gg)){tSB.wxVkey=1
var xWB=_v()
_(tSB,xWB)
var oXB=function(cZB,fYB,h1B,gg){
var c3B=_mz(z,'view',['catchtap',16,'class',1,'data-event-opts',2],[],cZB,fYB,gg)
var e8B=_n('view')
_rz(z,e8B,'class',19,cZB,fYB,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,20,cZB,fYB,gg)){b9B.wxVkey=1
var o0B=_mz(z,'uni-countdown',['bind:__l',21,'color',1,'second',2,'showDay',3,'showColon',4,'splitorColor',5,'vueId',6],[],cZB,fYB,gg)
_(b9B,o0B)
}
else{b9B.wxVkey=2
}
b9B.wxXCkey=1
b9B.wxXCkey=3
_(c3B,e8B)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,28,cZB,fYB,gg)){o4B.wxVkey=1
var xAC=_v()
_(o4B,xAC)
if(_oz(z,29,cZB,fYB,gg)){xAC.wxVkey=1
}
xAC.wxXCkey=1
}
var l5B=_v()
_(c3B,l5B)
if(_oz(z,30,cZB,fYB,gg)){l5B.wxVkey=1
}
var a6B=_v()
_(c3B,a6B)
if(_oz(z,31,cZB,fYB,gg)){a6B.wxVkey=1
}
else{a6B.wxVkey=2
var oBC=_v()
_(a6B,oBC)
if(_oz(z,32,cZB,fYB,gg)){oBC.wxVkey=1
}
oBC.wxXCkey=1
}
var t7B=_v()
_(c3B,t7B)
if(_oz(z,33,cZB,fYB,gg)){t7B.wxVkey=1
var fCC=_n('view')
_rz(z,fCC,'class',34,cZB,fYB,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,35,cZB,fYB,gg)){cDC.wxVkey=1
var lIC=_mz(z,'view',['catchtap',36,'class',1,'data-event-opts',2],[],cZB,fYB,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,39,cZB,fYB,gg)){aJC.wxVkey=1
}
var tKC=_v()
_(lIC,tKC)
if(_oz(z,40,cZB,fYB,gg)){tKC.wxVkey=1
}
aJC.wxXCkey=1
tKC.wxXCkey=1
_(cDC,lIC)
}
var hEC=_v()
_(fCC,hEC)
if(_oz(z,41,cZB,fYB,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(fCC,oFC)
if(_oz(z,42,cZB,fYB,gg)){oFC.wxVkey=1
}
var cGC=_v()
_(fCC,cGC)
if(_oz(z,43,cZB,fYB,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(fCC,oHC)
if(_oz(z,44,cZB,fYB,gg)){oHC.wxVkey=1
}
cDC.wxXCkey=1
hEC.wxXCkey=1
oFC.wxXCkey=1
cGC.wxXCkey=1
oHC.wxXCkey=1
_(t7B,fCC)
}
o4B.wxXCkey=1
l5B.wxXCkey=1
a6B.wxXCkey=1
t7B.wxXCkey=1
_(h1B,c3B)
return h1B
}
xWB.wxXCkey=4
_2z(z,14,oXB,e,s,gg,xWB,'item','index','id')
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,45,e,s,gg)){eTB.wxVkey=1
}
var bUB=_v()
_(aRB,bUB)
if(_oz(z,46,e,s,gg)){bUB.wxVkey=1
var eLC=_mz(z,'privacy-confirm',['bind:__l',47,'vueId',1],[],e,s,gg)
_(bUB,eLC)
}
tSB.wxXCkey=1
tSB.wxXCkey=3
eTB.wxXCkey=1
bUB.wxXCkey=1
bUB.wxXCkey=3
_(r,aRB)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx6_3()
var oNC=_n('view')
_rz(z,oNC,'class',0,e,s,gg)
var oPC=_mz(z,'header-bar',['backName',1,'backgroundColor',1,'bind:__l',2,'bind:backPage',3,'centerColor',4,'centerText',5,'data-event-opts',6,'isSearchBox',7,'isShowBack',8,'vueId',9],[],e,s,gg)
_(oNC,oPC)
var fQC=_v()
_(oNC,fQC)
var cRC=function(oTC,hSC,cUC,gg){
var lWC=_v()
_(cUC,lWC)
if(_oz(z,15,oTC,hSC,gg)){lWC.wxVkey=1
var aXC=_n('view')
_rz(z,aXC,'class',16,oTC,hSC,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,17,oTC,hSC,gg)){tYC.wxVkey=1
var eZC=_v()
_(tYC,eZC)
if(_oz(z,18,oTC,hSC,gg)){eZC.wxVkey=1
}
eZC.wxXCkey=1
}
else{tYC.wxVkey=2
}
tYC.wxXCkey=1
_(lWC,aXC)
}
lWC.wxXCkey=1
return cUC
}
fQC.wxXCkey=2
_2z(z,13,cRC,e,s,gg,fQC,'item','index','index')
var xOC=_v()
_(oNC,xOC)
if(_oz(z,19,e,s,gg)){xOC.wxVkey=1
var b1C=_mz(z,'privacy-confirm',['bind:__l',20,'vueId',1],[],e,s,gg)
_(xOC,b1C)
}
xOC.wxXCkey=1
xOC.wxXCkey=3
_(r,oNC)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/order/info.json'] = {"usingComponents":{"uni-countdown":"/uni_modules/uni-countdown/components/uni-countdown/uni-countdown","header-bar":"/components/common/header/header-bar","choose-gift":"/components/mall/modal/choose-gift","login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/info.wxml'] = [$gwx6, './pages/order/info.wxml'];else __wxAppCode__['pages/order/info.wxml'] = $gwx6( './pages/order/info.wxml' );
		__wxAppCode__['pages/order/list.json'] = {"usingComponents":{"uni-countdown":"/uni_modules/uni-countdown/components/uni-countdown/uni-countdown","header-bar":"/components/common/header/header-bar","login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/list.wxml'] = [$gwx6, './pages/order/list.wxml'];else __wxAppCode__['pages/order/list.wxml'] = $gwx6( './pages/order/list.wxml' );
		__wxAppCode__['pages/order/logistics.json'] = {"usingComponents":{"header-bar":"/components/common/header/header-bar","login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/logistics.wxml'] = [$gwx6, './pages/order/logistics.wxml'];else __wxAppCode__['pages/order/logistics.wxml'] = $gwx6( './pages/order/logistics.wxml' );
	
	__wxRoute = 'pages/order/list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/order/list.js';	define("pages/order/list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/order/list"],{"0ade":function(e,o,r){(function(e){Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var t=i(r("a6cf")),n=r("e4cc"),a=i(r("11ca"));function i(e){return e&&e.__esModule?e:{default:e}}function s(e,o){var r;if("undefined"==typeof Symbol||null==e[Symbol.iterator]){if(Array.isArray(e)||(r=function(e,o){if(e){if("string"==typeof e)return l(e,o);var r=Object.prototype.toString.call(e).slice(8,-1);return"Object"===r&&e.constructor&&(r=e.constructor.name),"Map"===r||"Set"===r?Array.from(e):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?l(e,o):void 0}}(e))||o&&e&&"number"==typeof e.length){r&&(e=r);var t=0,n=function(){};return{s:n,n:function(){return t>=e.length?{done:!0}:{done:!1,value:e[t++]}},e:function(e){throw e},f:n}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var a,i=!0,s=!1;return{s:function(){r=e[Symbol.iterator]()},n:function(){var e=r.next();return i=e.done,e},e:function(e){s=!0,a=e},f:function(){try{i||null==r.return||r.return()}finally{if(s)throw a}}}}function l(e,o){(null==o||o>e.length)&&(o=e.length);for(var r=0,t=new Array(o);r<o;r++)t[r]=e[r];return t}var d={data:function(){return{defaultGoodsImg:"https://csdn-market.oss-cn-beijing.aliyuncs.com/app/vip/vip-goods-default-img.png",orderList:null,params:{type:"",pageSize:10,page:1},isShowOrderPay:!1,submitOrderRunTag:!1,isIos:!1,iosPayFlag:[]}},components:{headerBar:function(){Promise.all([r.e("common/vendor"),r.e("components/common/header/header-bar")]).then(function(){return resolve(r("8bfc"))}.bind(null,r)).catch(r.oe)}},onLoad:function(){this.enterReport(),getApp().globalData.username&&(this.params.page=1,this.getOrderList()),this.isIos=!getApp().globalData.systemInfo||"android"!==getApp().globalData.systemInfo.platform},onShow:function(){if(this.getConfig(),this.submitOrderRunTag=!1,getApp().globalData.orderInfo){console.log("getApp().globalData.orderInfo",getApp().globalData.orderInfo);var e=getApp().globalData.orderInfo.orderNumber,o=getApp().globalData.orderInfo.orderId;this.getOrderDetail(o,e)}},onReachBottom:function(){this.getOrderList()},methods:{getConfig:function(){var e=this;a.default.getConfig({data:{bizNo:"miniappvip",mapping:"iosPayFlag"},header:{}}).then((function(o){if(console.log("signService.getConfig : res: ",o),o&&(!o||200===o.code&&o.data))e.iosPayFlag=o.data.iosPayFlag?o.data.iosPayFlag.split(","):[],getApp().globalData.iosPayFlag=e.iosPayFlag;else{var r=!o||o&&!o.msg?"网络波动，请重试":o.msg;e.$csdn.showToast(r)}})).catch((function(e){console.log("signService.getConfig: err :",e)}))},autoLoginSuccess:function(){this.params.page=1,this.getOrderList()},autoLoginFail:function(){(0,n.isLoggedIn)()},selectGift:function(e,o,r,t){this.clickReport(2,r,o,t),this.goToInfo(e,o)},jumpToLogisticsDetail:function(o,r,t){this.clickReport(3,r,o,t),e.navigateTo({url:"/pages/order/logistics?orderNumber="+o})},getOrderDetail:function(e,o){var r=this;getApp().globalData.orderInfo=null,console.log("getOrderDetail",{orderId:e,orderNumber:o}),t.default.orderDetail({data:{orderId:e,orderNumber:o},header:{}}).then((function(o){if(null!=o&&200===o.code){for(var t=0;t<r.orderList.length;t++)if(e==r.orderList[t].id){if(!(o.data.childOrder&&o.data.childOrder.length>0)){r.orderList.splice(t,1,r.dealIosPay(o.data));break}r.orderList.splice(t,1);for(var n=o.data.childOrder.length-1;n>=0;n--)r.orderList.splice(t,0,r.dealIosPay(o.data.childOrder[n]))}}else{var a=null==o||void 0===o.message||null===o.message||""===o.message?"网络波动，请重试":o.message;r.$csdn.showToast(a)}})).catch((function(e){console.log(e)}))},loadVipConfigInfoSuccess:function(){console.log("order list loadVipConfigInfoSuccess config :",e," isShowOrderPay ",this.isShowOrderPay);var e=getApp().globalData.communityConfigInfo;this.isShowOrderPay=!(!e.isShowOrderPay||!0!==e.isShowOrderPay),console.log("order list loadVipConfigInfoSuccess config :",e," isShowOrderPay ",this.isShowOrderPay)},goToInfo:function(o,r){e.navigateTo({url:"/pages/order/info?orderId="+o+"&orderNumber="+r})},enterReport:function(){this.$csdn.report(this.$reportEventList.mVipOrderListEnter,{},this)},clickReport:function(e,o,r,t){var n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,a={a_vip_region:e,a_vip_order_price:""+o,a_vip_order_num:""+r,a_vip_goods:parseInt(t),a_vip_order_is_contract:n>=0?n:-1};this.$csdn.report(this.$reportEventList.mVipOrderListClick,a,this)},clickOrderPopupCancelReport:function(e){var o={a_vip_region:e};this.$csdn.report(this.$reportEventList.mVipOrderListCancel,o,this)},getOrderList:function(){var e=this;t.default.orderList({data:this.params,header:{}}).then((function(o){if(null!=o)null!==o.data&&function(){for(var r=o.data.dataList.ext,t=[],n=0;n<r.length;n++)r[n].childOrder&&r[n].childOrder.length>0?r[n].childOrder.forEach((function(e){t.push(e)})):t.push(r[n]);if(t.length>0)for(var a=0;a<t.length;a++)t[a]=e.dealIosPay(t[a]);1===e.params.page?e.orderList=t||[]:t.length>0&&(e.orderList=e.orderList.concat(t)),e.params.page++}();else{var r=null==o||void 0===o.message||null===o.message||""===o.message?"网络波动，请重试":o.message;e.$csdn.showToast(r)}}))},dealIosPay:function(e){if(!e)return e;if(e.iosNotPay={},e.iosNotPay.canPay=!0,e.iosNotPay.tips="",1!=e.orderStatus)return e;if(this.iosPayFlag.includes(e.flag.toString()))return console.log("this.iosPayFlag",this.iosPayFlag,e.flag),e;if(this.isIos){var o,r=!1,t=s(e.goodsInfo);try{for(t.s();!(o=t.n()).done;){1==o.value.deliveryWay&&(r=!0)}}catch(e){t.e(e)}finally{t.f()}r&&(e.iosNotPay.canPay=!1,e.iosNotPay.tips=getApp().globalData.iosWarnText||"")}return e},confirmReceipt:function(o){var r={orderNumber:o.orderNumber},n=this;e.showModal({content:"是否确认收货",confirmColor:"#FC5531",success:function(e){e.confirm?t.default.confirmReceipt({data:r,header:{}}).then((function(e){if(null!=e&&200===e.code)n.$csdn.showToast("确认收货成功"),o.orderStatus=5,o.orderStatusStr="订单完成";else{var r=null==e||void 0===e.message||null===e.message||""===e.message?"网络波动，请重试":e.message;n.$csdn.showToast(r)}})).catch((function(e){console.log(e)})):e.cancel&&console.log("用户点击取消")}})},orderCancel:function(o,r,n,a,i){this.clickReport(0,a,n,i);var s={orderId:r,orderNumber:n},l=this;e.showModal({content:"确定取消订单",confirmColor:"#FC5531",success:function(e){e.confirm?t.default.orderCancel({data:s,header:{}}).then((function(e){if(l.clickOrderPopupCancelReport(1),null!=e&&200===e.code)l.$csdn.showToast("订单取消成功"),o.orderStatus=2,o.orderStatusStr="取消订单",o.giftStatus=4;else{var r=null==e||void 0===e.message||null===e.message||""===e.message?"网络波动，请重试":e.message;l.$csdn.showToast(r)}})).catch((function(e){console.log(e)})):e.cancel&&(l.clickOrderPopupCancelReport(0),console.log("用户点击取消"))}})},submitOrder:function(o){if(!this.submitOrderRunTag){this.submitOrderRunTag=!0,console.log("submitOrder run => ",o);var r="",t=null;if(o.goodsInfo&&o.goodsInfo.length>0){var n,a=s(o.goodsInfo);try{for(a.s();!(n=a.n()).done;){var i=n.value;r+=","+i.goodsId,!t&&i.flag&&(t=i.flag)}}catch(e){a.e(e)}finally{a.f()}r=r.substr(1)}var l="/pages/order/info?orderId="+o.id+"&orderNumber="+o.orderNumber,d="/pages/order/info?orderId="+o.id+"&orderNumber="+o.orderNumber,c=null;c=1==o.isContract?"/pages/pay/signing?orderNum="+o.orderNumber+"&skuPrice="+o.realPrice+"&skuId="+r:"/pages/pay/payOrder?orderNum="+o.orderNumber+"&skuPrice="+o.realPrice+"&skuId="+r,t&&(c+="&flag="+t),getApp().globalData.paySuccessUrl=l,getApp().globalData.payFailUrl=d,this.clickReport(1,o.realPrice,o.orderNumber,o.goodsInfo[0].goodsId,o.isContract),getApp().globalData.aVipOrderSite=4,1==o.isContract?e.redirectTo({url:c}):e.navigateTo({url:c})}},backPage:function(){this.$csdn.back()}}};o.default=d}).call(this,r("543d").default)},"0d99":function(e,o,r){r.r(o);var t=r("0ade"),n=r.n(t);for(var a in t)"default"!==a&&function(e){r.d(o,e,(function(){return t[e]}))}(a);o.default=n.a},"29c3":function(e,o,r){(function(e){r("b7d0"),t(r("66fd"));var o=t(r("8925"));function t(e){return e&&e.__esModule?e:{default:e}}wx.__webpack_require_UNI_MP_PLUGIN__=r,e(o.default)}).call(this,r("543d").createPage)},"2e54":function(e,o,r){},5572:function(e,o,r){},7885:function(e,o,r){var t=r("5572");r.n(t).a},8925:function(e,o,r){r.r(o);var t=r("d6b1"),n=r("0d99");for(var a in n)"default"!==a&&function(e){r.d(o,e,(function(){return n[e]}))}(a);r("7885"),r("f85f");var i=r("f0c5"),s=Object(i.a)(n.default,t.b,t.c,!1,null,null,null,!1,t.a,void 0);o.default=s.exports},d6b1:function(e,o,r){r.d(o,"b",(function(){return n})),r.d(o,"c",(function(){return a})),r.d(o,"a",(function(){return t}));var t={uniCountdown:function(){return Promise.all([r.e("common/vendor"),r.e("uni_modules/uni-countdown/components/uni-countdown/uni-countdown")]).then(r.bind(null,"5796"))}},n=function(){this.$createElement;this._self._c},a=[]},f85f:function(e,o,r){var t=r("2e54");r.n(t).a}},[["29c3","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/order/list.js");
 		__wxRoute = 'pages/order/info';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/order/info.js';	define("pages/order/info.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/order/info"],{2861:function(e,o,t){(function(e){t("b7d0"),r(t("66fd"));var o=r(t("2a73"));function r(e){return e&&e.__esModule?e:{default:e}}wx.__webpack_require_UNI_MP_PLUGIN__=t,e(o.default)}).call(this,t("543d").createPage)},"2a73":function(e,o,t){t.r(o);var r=t("ec46"),n=t("d7db");for(var i in n)"default"!==i&&function(e){t.d(o,e,(function(){return n[e]}))}(i);t("fdb2"),t("e7ea");var a=t("f0c5"),s=Object(a.a)(n.default,r.b,r.c,!1,null,"66e05ae6",null,!1,r.a,void 0);o.default=s.exports},"3e9a":function(e,o,t){},"6dec":function(e,o,t){},c288:function(e,o,t){(function(e){Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var r=a(t("a6cf")),n=t("e4cc"),i=a(t("11ca"));function a(e){return e&&e.__esModule?e:{default:e}}function s(e,o){var t;if("undefined"==typeof Symbol||null==e[Symbol.iterator]){if(Array.isArray(e)||(t=function(e,o){if(e){if("string"==typeof e)return d(e,o);var t=Object.prototype.toString.call(e).slice(8,-1);return"Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t?Array.from(e):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?d(e,o):void 0}}(e))||o&&e&&"number"==typeof e.length){t&&(e=t);var r=0,n=function(){};return{s:n,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(e){throw e},f:n}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var i,a=!0,s=!1;return{s:function(){t=e[Symbol.iterator]()},n:function(){var e=t.next();return a=e.done,e},e:function(e){s=!0,i=e},f:function(){try{a||null==t.return||t.return()}finally{if(s)throw i}}}}function d(e,o){(null==o||o>e.length)&&(o=e.length);for(var t=0,r=new Array(o);t<o;t++)r[t]=e[t];return r}var l={data:function(){return{defaultGoodsImg:"https://csdn-market.oss-cn-beijing.aliyuncs.com/app/vip/vip-goods-default-img.png",orderDetail:null,orderNumber:"",orderId:"",contactInfo:null,goodsInfo:[],invoiceLogisticInfo:null,createTime:"",submitOrderRunTag:!1,isShowOrderPay:!1,loginSuccess:null,showChooseGift:!1,addressId:null,orderHaveAddress:null,isIos:!1}},components:{headerBar:function(){Promise.all([t.e("common/vendor"),t.e("components/common/header/header-bar")]).then(function(){return resolve(t("8bfc"))}.bind(null,t)).catch(t.oe)},chooseGift:function(){Promise.all([t.e("common/vendor"),t.e("components/mall/modal/choose-gift")]).then(function(){return resolve(t("71e7"))}.bind(null,t)).catch(t.oe)}},onLoad:function(o){e.showLoading({title:""}),this.$csdn.report(this.$reportEventList.mVipOrderDetailEnter,{},this),this.orderId=o.orderId,this.orderNumber=o.orderNumber,this.isIos=!getApp().globalData.systemInfo||"android"!==getApp().globalData.systemInfo.platform,this.orderId&&this.orderNumber||e.showModal({title:"当前订单不存在",content:""}),getApp().globalData.orderInfo={orderNumber:this.orderNumber,orderId:this.orderId},getApp().globalData.username&&(this.loginSuccess=!0)},onShow:function(){this.getConfig(),this.getCommunityConfig(),this.loadVipConfigInfoSuccess(),this.submitOrderRunTag=!1,getApp().globalData.username&&this.getOrderDetail()},methods:{getConfig:function(){var e=this;i.default.getConfig({data:{bizNo:"miniappvip",mapping:"iosPayFlag"},header:{}}).then((function(o){if(console.log("signService.getConfig : res: ",o),o&&(!o||200===o.code&&o.data)){var t=o.data.iosPayFlag?o.data.iosPayFlag.split(","):[];getApp().globalData.iosPayFlag=t}else{var r=!o||o&&!o.msg?"网络波动，请重试":o.msg;e.$csdn.showToast(r)}})).catch((function(e){console.log("signService.getConfig: err :",e)}))},selectImg:function(e){return e?-1==e.indexOf("|")?e:e.split("|")[0]:this.defaultGoodsImg},autoLoginSuccess:function(){this.loginSuccess=!0,this.getOrderDetail()},autoLoginFail:function(){(0,n.isLoggedIn)()},showChooseGiftModal:function(e,o){this.orderDetailClickReport(1,e,this.orderNumber,o),this.showChooseGift=!0},closeChooseGiftModal:function(e){this.showChooseGift=!1,e&&this.getOrderDetail()},loadAddressInfo:function(e){console.log("order info loadAddressInfo run addressId:",e),e&&(this.addressId=e,getApp().globalData.optAddressSource=null)},jumpToLogisticsDetail:function(o){this.orderDetailClickReport(2,this.orderDetail.realPrice,this.orderNumber,this.orderDetail.goodsInfo[0].goodsId),e.navigateTo({url:"/pages/order/logistics?orderNumber="+o})},orderDetailClickReport:function(e,o,t,r){var n={a_vip_region:e,a_vip_order_price:""+o,a_vip_order_num:""+t,a_vip_goods:parseInt(r),a_vip_order_is_contract:this.orderDetail.isContract>=0?this.orderDetail.isContract:-1};this.$csdn.report(this.$reportEventList.mVipOrderDetailClick,n,this)},loadVipConfigInfoSuccess:function(){var e=getApp().globalData.communityConfigInfo;console.log(e),this.isShowOrderPay=!(!e.isShowOrderPay||!0!==e.isShowOrderPay)},copyOrderNumber:function(o){var t=this;e.setClipboardData({data:o,success:function(){t.$csdn.showToast("复制成功")}})},copyNumber:function(o){e.setClipboardData({data:o,success:function(){e.navigateToMiniProgram({appId:"wx6885acbedba59c14",path:"",success:function(e){}})}})},confirmReceipt:function(o){var t={orderNumber:o},n=this;e.showModal({content:"是否确认收货",confirmColor:"#FC5531",success:function(e){e.confirm?r.default.confirmReceipt({data:t,header:{}}).then((function(e){if(null!=e&&200===e.code)n.$csdn.showToast("确认收货成功"),n.orderDetail.orderStatus=5,n.orderDetail.orderStatusStr="订单完成";else{var o=null==e||void 0===e.message||null===e.message||""===e.message?"网络波动，请重试":e.message;n.$csdn.showToast(o)}})).catch((function(e){console.log(e)})):e.cancel&&console.log("用户点击取消")}})},submitOrder:function(){if(!this.submitOrderRunTag){this.submitOrderRunTag=!0;var o="",t=null;if(this.orderDetail.goodsInfo&&this.orderDetail.goodsInfo.length>0){var r,n=s(this.orderDetail.goodsInfo);try{for(n.s();!(r=n.n()).done;){var i=r.value;o+=","+i.goodsId,!t&&i.flag&&(t=i.flag)}}catch(e){n.e(e)}finally{n.f()}o=o.substr(1)}var a=null,d="/pages/order/info?orderId="+this.orderDetail.id+"&orderNumber="+this.orderDetail.orderNumber,l="/pages/order/info?orderId="+this.orderDetail.id+"&orderNumber="+this.orderDetail.orderNumber;a=1==this.orderDetail.isContract?"/pages/pay/signing?orderNum="+this.orderNumber+"&skuPrice="+this.orderDetail.realPrice+"&skuId="+o:"/pages/pay/payOrder?orderNum="+this.orderNumber+"&skuPrice="+this.orderDetail.realPrice+"&skuId="+o,t&&(a+="&flag="+t),this.orderDetailClickReport(0,this.orderDetail.realPrice,this.orderNumber,this.orderDetail.goodsInfo[0].goodsId),getApp().globalData.paySuccessUrl=d,getApp().globalData.payFailUrl=l,getApp().globalData.aVipOrderSite=3,e.redirectTo({url:a})}},backpage:function(){this.$csdn.back()},getOrderDetail:function(){var o=this;getApp().globalData.username&&r.default.orderDetail({data:{orderId:this.orderId?this.orderId:0,orderNumber:this.orderNumber},header:{}}).then((function(t){if(null!=t&&200===t.code)o.contactInfo=t.data.contactInfo,console.log(o.contactInfo,Object.keys(o.contactInfo).length),o.contactInfo&&Object.keys(o.contactInfo).length>0?o.orderHaveAddress=!0:o.orderHaveAddress=!1,o.goodsInfo=t.data.goodsInfo,o.invoiceLogisticInfo=t.data.invoiceLogisticInfo,o.orderNumber=t.data.orderNumber,o.orderId=t.id,o.createTime=t.data.createTime,o.orderDetail=o.dealIosPay(t.data),console.log("this.orderDetail",o.orderDetail),e.hideLoading();else{var r=null==t||void 0===t.message||null===t.message||""===t.message?"网络波动，请重试":t.message;if(o.$csdn.showToast(r),t&&400108e3==t.code){var n=o;setTimeout((function(){n.backpage()}),1500)}}})).catch((function(e){console.log(e)}))},dealIosPay:function(e){if(!e)return e;if(e.iosNotPay={},e.iosNotPay.canPay=!0,e.iosNotPay.tips="",1!=e.orderStatus)return e;if(getApp().globalData.iosPayFlag.includes(e.flag.toString()))return e;if(this.isIos){var o,t=!1,r=s(e.goodsInfo);try{for(r.s();!(o=r.n()).done;){1==o.value.deliveryWay&&(t=!0)}}catch(e){r.e(e)}finally{r.f()}t&&(e.iosNotPay.canPay=!1,e.iosNotPay.tips=getApp().globalData.iosWarnText||"")}return e}}};o.default=l}).call(this,t("543d").default)},d7db:function(e,o,t){t.r(o);var r=t("c288"),n=t.n(r);for(var i in r)"default"!==i&&function(e){t.d(o,e,(function(){return r[e]}))}(i);o.default=n.a},e7ea:function(e,o,t){var r=t("3e9a");t.n(r).a},ec46:function(e,o,t){t.d(o,"b",(function(){return n})),t.d(o,"c",(function(){return i})),t.d(o,"a",(function(){return r}));var r={uniCountdown:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uni-countdown/components/uni-countdown/uni-countdown")]).then(t.bind(null,"5796"))}},n=function(){var e=this,o=(e.$createElement,e._self._c,e.orderDetail&&e.orderDetail&&e.orderDetail.childOrder&&e.orderDetail.childOrder.length>0?e.__map(e.orderDetail.childOrder,(function(o,t){return{$orig:e.__get_orig(o),l1:e.__map(o.goodsInfo,(function(o,t){return{$orig:e.__get_orig(o),l0:o.giftGoodsInfo&&o.giftGoodsInfo.length>0?e.__map(o.giftGoodsInfo,(function(o,t){return{$orig:e.__get_orig(o),m0:e.selectImg(o.goodsImg)}})):null}}))}})):null),t=!e.orderDetail||e.orderDetail&&e.orderDetail.childOrder&&e.orderDetail.childOrder.length>0?null:e.__map(e.orderDetail.goodsInfo,(function(o,t){return{$orig:e.__get_orig(o),l3:o.giftGoodsInfo&&o.giftGoodsInfo.length>0?e.__map(o.giftGoodsInfo,(function(o,t){return{$orig:e.__get_orig(o),m1:e.selectImg(o.goodsImg)}})):null}}));e.$mp.data=Object.assign({},{$root:{l2:o,l4:t}})},i=[]},fdb2:function(e,o,t){var r=t("6dec");t.n(r).a}},[["2861","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/order/info.js");
 		__wxRoute = 'pages/order/logistics';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/order/logistics.js';	define("pages/order/logistics.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/order/logistics"],{"0c28":function(t,e,i){i.r(e);var o=i("5479"),n=i("5f88");for(var s in n)"default"!==s&&function(t){i.d(e,t,(function(){return n[t]}))}(s);i("d0e0"),i("99ec");var a=i("f0c5"),c=Object(a.a)(n.default,o.b,o.c,!1,null,null,null,!1,o.a,void 0);e.default=c.exports},"2cc5":function(t,e,i){},5479:function(t,e,i){i.d(e,"b",(function(){return o})),i.d(e,"c",(function(){return n})),i.d(e,"a",(function(){}));var o=function(){this.$createElement;this._self._c},n=[]},"5f88":function(t,e,i){i.r(e);var o=i("a857"),n=i.n(o);for(var s in o)"default"!==s&&function(t){i.d(e,t,(function(){return o[t]}))}(s);e.default=n.a},6417:function(t,e,i){},"99ec":function(t,e,i){var o=i("2cc5");i.n(o).a},a857:function(t,e,i){(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var o=function(t){return t&&t.__esModule?t:{default:t}}(i("a6cf"));var n={components:{headerBar:function(){Promise.all([i.e("common/vendor"),i.e("components/common/header/header-bar")]).then(function(){return resolve(i("8bfc"))}.bind(null,i)).catch(i.oe)}},data:function(){return{showLogisticsDetail:!0,dealGoods:0,orderNumber:"",logisticsDetailList:[],viewId:"",scrollHeight:null}},onLoad:function(e){var i=t.getSystemInfoSync(),o=i.screenHeight-i.statusBarHeight-t.upx2px(88)-t.upx2px(32)-(getApp().globalData.iPhoneBottomArea?getApp().globalData.iPhoneBottomArea:0);this.scrollHeight="height:"+o+"px !important;",this.orderNumber=e.orderNumber,this.logisticsDetail()},methods:{logisticsDetail:function(){var t=this;o.default.expressDetail({data:{orderNumber:this.orderNumber},header:{}}).then((function(e){if(null!=e&&200===e.code){t.logisticsDetailList=e.data.logisticInfos;for(var i=0,o=t.logisticsDetailList.length;i<o;i++)t.logisticsDetailList[i].unfoldOption=!1}else{var n=null==e||void 0===e.message||null===e.message||""===e.message?"网络波动，请重试":e.message;t.$csdn.showToast(n)}})).catch((function(t){console.log(t)}))},copy:function(e){var i=this;t.setClipboardData({data:e,success:function(){i.$csdn.showToast("复制成功")}})},backPage:function(){this.$csdn.back()},putAway:function(t){this.dealGoods=t,this.showLogisticsDetail=!1;var e=this.logisticsDetailList[t];e.unfoldOption=!1,this.logisticsDetailList.splice(t,1,e)},unfold:function(t){this.viewId="view"+t,this.dealGoods=t,this.showLogisticsDetail=!0;var e=this.logisticsDetailList[t];e.unfoldOption=!0,this.logisticsDetailList.splice(t,1,e)}}};e.default=n}).call(this,i("543d").default)},c732:function(t,e,i){(function(t){i("b7d0"),o(i("66fd"));var e=o(i("0c28"));function o(t){return t&&t.__esModule?t:{default:t}}wx.__webpack_require_UNI_MP_PLUGIN__=i,t(e.default)}).call(this,i("543d").createPage)},d0e0:function(t,e,i){var o=i("6417");i.n(o).a}},[["c732","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/order/logistics.js");
 	
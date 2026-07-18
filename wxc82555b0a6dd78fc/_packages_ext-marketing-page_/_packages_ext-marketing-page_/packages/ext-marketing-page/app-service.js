/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx56=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx56:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx56 || [];
function gz$gwx56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_1)return __WXML_GLOBAL__.ops_cached.$gwx56_1
__WXML_GLOBAL__.ops_cached.$gwx56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b6-0']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b6-0'])
Z(z[4])
Z([3,'van-toast'])
Z([1,true])
Z(z[4])
Z([3,'van-dialog'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx56_1);return __WXML_GLOBAL__.ops_cached.$gwx56_1
}
function gz$gwx56_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_2)return __WXML_GLOBAL__.ops_cached.$gwx56_2
__WXML_GLOBAL__.ops_cached.$gwx56_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'component'])
Z([[7],[3,'curComponents']])
Z(z[0])
Z([[6],[[7],[3,'component']],[3,'uuidClass']])
Z([[6],[[7],[3,'component']],[3,'uuidId']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'component']],[3,'component']],[1,'dc-goods']],[[2,'==='],[[6],[[7],[3,'component']],[3,'type']],[1,'ump_limitdiscount']]],[[2,'==='],[[6],[[7],[3,'component']],[3,'type']],[1,'member_goods']]],[[2,'==='],[[6],[[7],[3,'component']],[3,'type']],[1,'ump_seckill']]],[[2,'==='],[[6],[[7],[3,'component']],[3,'type']],[1,'period_buy']]],[[2,'==='],[[6],[[7],[3,'component']],[3,'type']],[1,'groupon']]],[[2,'==='],[[6],[[7],[3,'component']],[3,'type']],[1,'point_goods']]])
Z([[7],[3,'index']])
Z([[7],[3,'component']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[10])
Z([[9],[[8],'buttonClick',[[8],'en',[1,'handleBuyClick']]],[[8],'itemClick',[[9],[[8],'en',[1,'handleItemClick']],[[8],'args',[[4],[[5],[[7],[3,'component']]]]]]]])
Z([[7],[3,'kdtId']])
Z([[7],[3,'uuid']])
Z([[2,'==='],[[6],[[7],[3,'component']],[3,'component']],[1,'dc-coupon']])
Z(z[8])
Z(z[9])
Z(z[13])
Z([[2,'==='],[[6],[[7],[3,'component']],[3,'component']],[1,'dc-search']])
Z(z[8])
Z(z[9])
Z(z[10])
Z([[8],'tap',[[9],[[8],'en',[1,'loggerComponentClick']],[[8],'args',[[4],[[5],[[7],[3,'component']]]]]]])
Z(z[13])
Z([[2,'==='],[[6],[[7],[3,'component']],[3,'type']],[1,'goods_recommend']])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[10])
Z([[7],[3,'buyerId']])
Z([[9],[[8],'itemClick',[[9],[[8],'en',[1,'handleItemClick']],[[8],'args',[[4],[[5],[[7],[3,'component']]]]]]],[[8],'buttonClick',[[8],'en',[1,'handleBuyClick']]]])
Z(z[13])
Z([[7],[3,'offlineId']])
Z([[2,'==='],[[6],[[7],[3,'component']],[3,'type']],[1,'venue_banner']])
Z(z[8])
Z(z[9])
Z([[2,'==='],[[6],[[7],[3,'component']],[3,'type']],[1,'ump_reward']])
Z(z[8])
Z(z[9])
Z(z[10])
Z([[8],'itemClick',[[9],[[8],'en',[1,'handleItemClick']],[[8],'args',[[4],[[5],[[7],[3,'component']]]]]]])
Z(z[14])
Z([[2,'==='],[[6],[[7],[3,'component']],[3,'type']],[1,'empty_module']])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx56_2);return __WXML_GLOBAL__.ops_cached.$gwx56_2
}
function gz$gwx56_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_3)return __WXML_GLOBAL__.ops_cached.$gwx56_3
__WXML_GLOBAL__.ops_cached.$gwx56_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'marketing-page-container'])
Z([a,[3,'background:'],[[7],[3,'color']]])
Z([3,'marketing-min-height'])
Z([[7],[3,'themeCSS']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b6-0']])
Z([3,'_tic'])
Z([3,'b6-3'])
Z(z[4])
Z(z[5])
Z([3,'b6-1'])
Z(z[4])
Z(z[5])
Z([3,'b6-2'])
Z(z[4])
Z(z[5])
Z([3,'b6-6'])
Z([1,false])
Z([1,25])
Z(z[4])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx56_3);return __WXML_GLOBAL__.ops_cached.$gwx56_3
}
__WXML_GLOBAL__.ops_set.$gwx56=z;
__WXML_GLOBAL__.ops_init.$gwx56=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/ext-marketing-page/index.wxml','./packages/ext-marketing-page/rt/ext-tee-wsc-ump-marketing-page-showcase-container-local/rt/ShowcaseContainer.wxml','./packages/ext-marketing-page/rt/wsc-tee-dc-marketing-page-container-local/rt/Widget.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_1()
var oB=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'style',2,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'a',['bind:_init',4,'nr',1,'rmId',2],[],e,s,gg)
_(oD,fE)
}
var cF=_mz(z,'b',['bind:_init',7,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(xC,cF)
var hG=_mz(z,'c',['bind:_init',10,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(xC,hG)
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx56_2()
var cI=_v()
_(r,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_mz(z,'view',['class',4,'id',1],[],aL,lK,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,6,aL,lK,gg)){oP.wxVkey=1
var xQ=_mz(z,'a',['_index',7,'_opt',1,'bind:_init',2,'bind:button-click',3,'bind:item-click',4,'data-t',5,'kdtId',6,'uuid',7],[],aL,lK,gg)
_(oP,xQ)
}
else if(_oz(z,15,aL,lK,gg)){oP.wxVkey=2
var oR=_mz(z,'g',['_opt',16,'bind:_init',1,'kdtId',2],[],aL,lK,gg)
_(oP,oR)
}
else if(_oz(z,19,aL,lK,gg)){oP.wxVkey=3
var fS=_mz(z,'b',['_opt',20,'bind:_init',1,'bind:tap',2,'data-t',3,'kdtId',4],[],aL,lK,gg)
_(oP,fS)
}
else if(_oz(z,25,aL,lK,gg)){oP.wxVkey=4
var cT=_mz(z,'c',['_opt',26,'bind:_init',1,'bind:button-click',2,'bind:item-click',3,'buyerId',4,'data-t',5,'kdtId',6,'offlineId',7],[],aL,lK,gg)
_(oP,cT)
}
else if(_oz(z,34,aL,lK,gg)){oP.wxVkey=5
var hU=_mz(z,'d',['_opt',35,'bind:_init',1],[],aL,lK,gg)
_(oP,hU)
}
else if(_oz(z,37,aL,lK,gg)){oP.wxVkey=6
var oV=_mz(z,'e',['_opt',38,'bind:_init',1,'bind:item-click',2,'data-t',3,'uuid',4],[],aL,lK,gg)
_(oP,oV)
}
else if(_oz(z,43,aL,lK,gg)){oP.wxVkey=7
var cW=_n('f')
_rz(z,cW,'bind:_init',44,aL,lK,gg)
_(oP,cW)
}
oP.wxXCkey=1
oP.wxXCkey=3
oP.wxXCkey=3
oP.wxXCkey=3
oP.wxXCkey=3
oP.wxXCkey=3
oP.wxXCkey=3
oP.wxXCkey=3
_(tM,bO)
return tM
}
cI.wxXCkey=4
_2z(z,2,oJ,e,s,gg,cI,'component','index','index')
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx56_3()
var lY=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var t1=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,4,e,s,gg)){e2.wxVkey=1
var o6=_mz(z,'b',['bind:_init',5,'rmId',1],[],e,s,gg)
_(e2,o6)
}
var b3=_v()
_(t1,b3)
if(_oz(z,7,e,s,gg)){b3.wxVkey=1
var f7=_mz(z,'c',['bind:_init',8,'rmId',1],[],e,s,gg)
_(b3,f7)
}
var o4=_v()
_(t1,o4)
if(_oz(z,10,e,s,gg)){o4.wxVkey=1
var c8=_mz(z,'d',['bind:_init',11,'rmId',1],[],e,s,gg)
_(o4,c8)
}
var x5=_v()
_(t1,x5)
if(_oz(z,13,e,s,gg)){x5.wxVkey=1
var h9=_mz(z,'e',['bind:_init',14,'rmId',1,'showGoodsDetail',2,'sourceType',3],[],e,s,gg)
_(x5,h9)
}
e2.wxXCkey=1
e2.wxXCkey=3
b3.wxXCkey=1
b3.wxXCkey=3
o4.wxXCkey=1
o4.wxXCkey=3
x5.wxXCkey=1
x5.wxXCkey=3
_(lY,t1)
var aZ=_v()
_(lY,aZ)
if(_oz(z,18,e,s,gg)){aZ.wxVkey=1
var o0=_n('a')
_rz(z,o0,'bind:_init',19,e,s,gg)
_(aZ,o0)
}
aZ.wxXCkey=1
aZ.wxXCkey=3
_(r,lY)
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
	__wxAppCode__['packages/ext-marketing-page/index.json'] = {"navigationBarTitleText":"活动会场","navigationBarBackgroundColor":"#FFFFFF","enablePullDownRefresh":true,"usingComponents":{"a":"./rt/wsc-tee-dc-marketing-page-container-local/rt/Widget","b":"./../async-tee/@y-open/vt/dist/toast/index","c":"./../async-tee/@y-open/vt/dist/dialog/index","_":"../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ext-marketing-page/index.wxml'] = [$gwx56, './packages/ext-marketing-page/index.wxml'];else __wxAppCode__['packages/ext-marketing-page/index.wxml'] = $gwx56( './packages/ext-marketing-page/index.wxml' );
		__wxAppCode__['packages/ext-marketing-page/rt/ext-tee-wsc-ump-marketing-page-showcase-container-local/rt/ShowcaseContainer.json'] = {"component":true,"usingComponents":{"a":"/@y/dt/src/dc/goods/index","b":"/@y/dt/src/dc/search/index","c":"/packages/async-core/@y/dt/src/dc/recommend/index","d":"/packages/async-core/@y/dt/src/dc/venue-banner/index","e":"/packages/async-core/@y/dt/src/dc/ump-reward/index","f":"/packages/async-core/@y/dt/src/dc/empty-module/index","g":"/packages/async-core/@y/dt/src/dc/coupon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_","e":"_","f":"_","g":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ext-marketing-page/rt/ext-tee-wsc-ump-marketing-page-showcase-container-local/rt/ShowcaseContainer.wxml'] = [$gwx56, './packages/ext-marketing-page/rt/ext-tee-wsc-ump-marketing-page-showcase-container-local/rt/ShowcaseContainer.wxml'];else __wxAppCode__['packages/ext-marketing-page/rt/ext-tee-wsc-ump-marketing-page-showcase-container-local/rt/ShowcaseContainer.wxml'] = $gwx56( './packages/ext-marketing-page/rt/ext-tee-wsc-ump-marketing-page-showcase-container-local/rt/ShowcaseContainer.wxml' );
		__wxAppCode__['packages/ext-marketing-page/rt/wsc-tee-dc-marketing-page-container-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"/ext-tee-passport/extensions/user-authorize/components/UserAuthorizePopup","b":"./../../ext-tee-wsc-ump-marketing-page-showcase-container-local/rt/ShowcaseContainer","c":"/packages/async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main","d":"/packages/goods-main/rt/wsc-tee-shop-shop-rest-local/rt/Main","e":"/packages/async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_","e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ext-marketing-page/rt/wsc-tee-dc-marketing-page-container-local/rt/Widget.wxml'] = [$gwx56, './packages/ext-marketing-page/rt/wsc-tee-dc-marketing-page-container-local/rt/Widget.wxml'];else __wxAppCode__['packages/ext-marketing-page/rt/wsc-tee-dc-marketing-page-container-local/rt/Widget.wxml'] = $gwx56( './packages/ext-marketing-page/rt/wsc-tee-dc-marketing-page-container-local/rt/Widget.wxml' );
	
	define("packages/ext-marketing-page/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[44],exports.modules={"9XcT":function(e,t,a){a.d(t,"a",function(){return r});var o={image_text_nav:"image",image_ad:"image",goods:"goods",goods_list_weapp:"goods",goods_weapp:"goods",goods_list:"goods",groupon_weapp:"groupon",tags:"tag_list_top",tag_list:"tag_list_left",tag_list_weapp:"tag_list_top",nav_weapp:"nav",search:"search",shop_banner_weapp:"storeinfo",rich_text_weapp:"rich_text",text_weapp:"texts",text:"texts",line_weapp:"line",white_weapp:"white",notice_weapp:"notice",coupon_weapp:"coupon",store:"store",cube_v3:"cube",paid_content:"content",paid_column:"column",paid_member:"member",paid_live:"live"};function r(e){return(o||{})[e]||""}},CHi8:function(e,t,a){var o=a("Fcif"),r=a("esrA"),i="@wsc-tee-decorate/marketing-page-container",n="@ext-tee-wsc-ump/marketing-page-showcase-container",s="@wsc-tee-decorate/marketing-page-setup",c="@wsc-tee-salesman/salesman-cube-block",u=Object(r.a)({a:{p:[{routes:["/packages/ext-marketing-page/index"],containers:[{contentType:"module",contents:["b6-0"]}],modules:["b6-1","b6-2","b6-3","b6-4","b6-5","b6-6","b6-7"]}]},m:[["b6-0",i,{w:{FooterBlock:["b6-1","Main"],ShopRestBlock:["b6-2","Main"],SalesmanCubeBlock:["b6-6","Widget"]}}],["b6-1","@wsc-tee-shop/footer",{d:{miniprogram:null}}],["b6-2","@wsc-tee-shop/shop-rest",null],["b6-3",n,{d:{alias:null,themeColors:null},l:{getUserInfo:null}}],["b6-4",s,null],["b6-5","@ext-tee-wsc-decorate/theme-color",null],["b6-6",c,{d:{offlineId:null},l:{getUserInfo:null},w:{CubeTabContainer:null,CubeTabPoster:null,CubeTabPromote:null}},{properties:{sourceType:25,showGoodsDetail:!1}}],["b6-7","@wsc-tee-decorate/jump-link",null]],e:[[i,{d:"shopBaseInfo;0;featureComponents;6;themeCSS;6;kdtId;4",wc:"ShowcaseContainer;FooterBlock;ShopRestBlock;SalesmanCubeBlock",cc:"UserAuthorizePopup",li:"onShareAppMessage"}],["@wsc-tee-shop/footer",{d:"kdtId;4;buyerId;4;isShowStoreInfo;4;pageBgColor;4;miniprogram;4;pageStyleConfig;4",e:"fullguide:show",w:"Main"}],["@wsc-tee-shop/shop-rest",{d:"kdtId;4;offlineId;4",w:"Main"}],[n,{d:"containerStyle;2;kdtId;6;featureComponents;6;extraData;4;imSourceDetail;6;alias;6;shopInfo;6;buyerId;6;shopConfig;6;themeColors;6;isTabPage;6;isHomePage;6;appId;6",e:"sku:show",w:"ShowcaseContainer",lc:"getUserInfo;jumpToLink",cc:"MessageContactButton",li:"onPullDownRefresh;onReachBottom;onPageShow;onPageHide;onPageScroll"}],[s,{d:"featureComponents;2;extraData;2;alias;2;kdtId;4;offlineId;4;isMultiStore;4",el:"share:query",li:"onPullDownRefresh;onPageShow;onShareAppMessage"}],["@ext-tee-wsc-decorate/theme-color",{d:"themeCSS;2;themeColors;2;themeType;2;themeTag;2;themeIcon;2;themeRadius;2;shopStyleSettings;2;kdtId;4",l:"hexToRgb",p:"updateAppStyle"}],[c,{d:"salesmanShareData;0;shareInfo;6;goodsPriceInfo;6;currentActivity;4;goodsBaseInfo;4;goodsSkuData;4;shopBaseInfo;4;themeVars;4;customOptionListConfig;4;offlineId;4;isGuideNeedPkgShareUrl;4",e:"share:query;share:optionMenu;salesman:popup:close;salesman:popup:show",el:"floating:nav:update:position",w:"Widget;CubeHeader;CubeTabContainer;CubeTabPoster;CubeTabPromote;AssistantPop;CubeFooter;MainFrame;NewBeginPop;PosterPop;PromoteTip;ShareMask;TaxSignPop",wc:"CubeHeader;CubeTabContainer;CubeTabPoster;CubeTabPromote;UserAuthorize",lc:"checkIsHalfScreen;getUserInfo",p:"setShareInfo",pi:"createOrUpdateIndependentIcon;beforeGenerateSalesmanGoodsPosterEvent;getFeatureAlias;getCurrentPageType;getSharePath",li:"beforePageMount"}],["@wsc-tee-decorate/jump-link",{l:"jumpToLink",p:"jumpToLink"}]]}),d=a("9ZMt"),h=a("uXUg"),p=a.n(h);var l=a("qnge"),g=a("iIKO"),m=a("Tewj"),f=a("R0tI"),b=a.n(f),_=a("p7f5");class v{constructor(e){this.ctx=e.ctx,this.widget=b.a;var t="currentPageKey"+Math.round(1e3*Math.random());this.ctx.currentPageKey=t}onPullDownRefresh(){m.default.trigger(_.d)}onReachBottom(){m.default.trigger(_.e)}onPageShow(){m.default.trigger(""+_.c+this.ctx.currentPageKey)}onPageHide(){m.default.trigger(""+_.a+this.ctx.currentPageKey)}onPageScroll(e){m.default.trigger(_.b,e)}}v.widgets={ShowcaseContainer:b.a};var y=a("AGZf"),w=a("JQZX"),k=a("2wjL"),S=a("KrsW"),C=a("US/N");class I{ajax(e){var{url:t,data:a,errorMsg:r="",query:i}=e,{header:n={}}=e;return n=Object(o.a)({"content-type":"application/json"},n),new Promise((s,c)=>Object(C.default)(Object(o.a)({},e,{origin:"h5",path:t,header:n,data:a,query:i,withCredentials:!0})).then(e=>s(e)).catch(function(e){return void 0===e&&(e={}),/request:/.test(e.msg||"")&&(e=Object(o.a)({},e,{msg:"网络错误"})),302===e.code?c(e):c(e.msg||"string"==typeof e?e:r)}))}jsonp(e){return this.ajax(Object(o.a)({dataType:"jsonp"},e))}}["get","post"].forEach(e=>{I.prototype[e]=function(t){return this.ajax(Object(o.a)({method:e},t))}});var x=new I,T={weapp:2,ant:5,qq:6},P=a("w2Y9"),j=a.n(P),M=getApp(),O=(M.logger.getGlobal()||{}).user||{};var A=a("MLLI"),D=a("50K0"),R=a("F6OL"),U=a("3tyi"),B={general:"#f44","main-bg":"#f44","main-text":"#fff","vice-bg":"#f85","vice-text":"#fff","start-bg":"#ff6060","end-bg":"#f44"};function L(e){return"object"!=typeof e||null==e?"":Object.keys(e).map(t=>"--"+t+": "+e[t]).join(";").concat(";")}var E={themeCSS:L(B),themeColors:B,shopStyleSettings:{}};var q={};class z{constructor(e){var{ctx:t}=e;this.ctx=t,this.isSupportCssVar=function(){var{platform:e}=Object(A.b)();if("ios"!==e)return!0;var{system:t}=d.default.$native.getSystemInfoSync();return Object(R.compareVersions)(t.split(" ")[1],"9.3")>-1}(),this.unwatch=null;var{kdtId:a}=t.data;null!=a&&0!=+a&&this.isSupportCssVar?this.prefetchThemeCSS(a):this.setCtxData(E),this.unwatch=t.watch("kdtId",e=>{!this.isSupportCssVar||"number"!=typeof e&&"string"!=typeof e||0==+e||this.update(e)}),this.ctx.process.define("updateAppStyle",()=>{})}prefetchThemeCSS(e){return D.a.getMiniappPrefetchData("shopStyle").then(t=>{if(!t)return this.fetchThemeCSS(e);this.handleThemeCSS(t)}).catch(()=>this.fetchThemeCSS(e))}pageDestroyed(){this.unwatch()}update(e){if(function(e){return("number"==typeof e||"string"==typeof e)&&null!=q[e]}(e))return this.setCtxData(q[e]);this.isUpdating||(this.isUpdating=!0,this.fetchThemeCSS(e).then(t=>{this.isUpdating=!1,q[e]=t,this.setCtxData(t)}).catch(()=>{this.setCtxData(E),this.isUpdating=!1}))}fetchThemeCSS(e){return function(e){var t=null==e?{}:{kdt_id:e};return Object(C.default)({path:"/wscshop/shop/shop_wide_style.json",query:t})}(e).then(e=>this.handleThemeCSS(e))}handleThemeCSS(e){return e?{themeCSS:e.global_theme_vars||e.globalThemeVars||L(e.colors),themeColors:e.colors,themeType:e.type,themeIcon:e.icon,themeTag:e.tag,themeRadius:e.radius,themeButton:e.button,shopStyleSettings:Object(U.a)(e,["colors","radius","tag","icon","button"])}:{}}setCtxData(e){Object.keys(e).forEach(t=>{this.ctx.data[t]=e[t]})}}z.lambdas={hexToRgb:function(e){var t=0,a=0,o=0,r=e=>parseInt(e,16);if(3===(e=e.slice(1)).length||6===e.length)return 3===e.length?(t=17*r(e[0]),a=17*r(e[1]),o=17*r(e[2])):(t=r(e[1])+16*r(e[0]),a=r(e[3])+16*r(e[2]),o=r(e[5])+16*r(e[4])),[t,a,o]}};var N=a("NV8i"),H=a("/pw/"),F={config:u,builtinBundle:{"@wsc-tee-decorate/marketing-page-container":class{constructor(e){this.ctx=e.ctx,this.widget=p.a,this.ctx.data.queryData={}}},"@wsc-tee-shop/footer":l.a,"@wsc-tee-shop/shop-rest":g.a,"@ext-tee-wsc-ump/marketing-page-showcase-container":v,"@wsc-tee-decorate/marketing-page-setup":class{constructor(e){var t=this;this.ctx=e.ctx,this.initEvents(),this.ctx.env.getQueryAsync().then(function(e){void 0===e&&(e={}),t.options=e,t.ctx.data.bizName="marketing",t.fetchMarketingDetail()}),this.ctx.event.listen("share:query",e=>{this.ctx.data.queryData=e})}onPullDownRefresh(){this.fetchMarketingDetail()}initEvents(){this.ctx.watch("offlineId",e=>{this.fetchMarketingDetail()})}fetchMarketingDetail(){var e=this.ctx.env.getQuery(),{id:t}=e||{},a={stage:15,tee_route:this.ctx.env.route,check_multi_store:1,uuid:O.uuid||"",is_marketing_page:!0};t&&(a.id=t);return(e=>x.get({url:"/wscdeco/decorate/marketing-detail.json",query:e}))(Object(o.a)({platform:T[d.default.getEnv()]},a)).then(e=>{y.a.clear(),this.resolveMarketingData(e),this.enterPageLogger(t),d.default.$native.stopPullDownRefresh&&d.default.$native.stopPullDownRefresh()}).catch(e=>{if(e&&302===e.code){var{data:t={}}=e,{location:a=""}=t;if(a&&/^(\/?)pages|packages/.test(a))return"/"!==a.slice(0,1)&&(a="/"+a),a=k.a.add(a,this.options),d.default.navigate({url:a,type:"redirectTo"})}})}resolveMarketingData(e){var{components:t,themeAndColors:{colors:a={}},kdtId:r,title:i,templateId:n}=e||{},s=this.ctx.env.getQuery(),{id:c}=s||{};this.ctx.data.extraData=Object(o.a)({},this.ctx.data.extraData||{},{templateId:n}),this.fetchShareSetting("ump_conference",c||1,r);var u=t.map(e=>(e.risk_type=4,e.risk_alias=c,e));this.ctx.data.featureComponents=u}onShareAppMessage(e){var{from:t,target:a={}}=e||{},{dataset:o={}}=a,{shareTag:r}=o,{title:i,imageUrl:n}=this.shareData||{},s=this.ctx.env.route,c=[],u=this.options||{};Object(w.a)(u,(e,t)=>{c.push(t+"="+e)});var d={title:i||this.pageTitle,imageUrl:n};return"button"===t&&r&&c.push("shareTag="+r),d.path=c.length>0?s+"?"+c.join("&"):s,d.path=j.a.add(d.path,this.ctx.data.queryData),d}fetchShareSetting(e,t,a){var o=this;x.get({url:"/wscshop/showcase/share/setting.json",query:{kdtId:a,pageType:e,pageId:t}}).then(function(e){void 0===e&&(e={});var{shareTitle:t="",bannerImageUrl:a=""}=e,r=d.default.$native.getSystemInfoSync()||{},i=/android/i.test(r.system)?S.a.cdnImage(a,"!730x0.jpg").replace(/gif$/,"jpg"):a;t&&(o.shareData={title:t,imageUrl:i})}).catch(e=>{})}enterPageLogger(e){M.logger&&M.logger.log({et:"display",ei:"enterpage",en:"浏览页面",pt:"umpCollection",pi:"1",params:{spm:"umpCollection."+(e||1)}})}},"@ext-tee-wsc-decorate/theme-color":z,"@wsc-tee-salesman/salesman-cube-block":N.a,"@wsc-tee-decorate/jump-link":H.a}},W=d.default.getGlobal("ranta-app-runtime"),G=W.getPageOptions({rantaOptions:Object(o.a)({page:"/packages/ext-marketing-page/index"},F),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:W,tee:d.default,usedLifecycles:["onShareAppMessage","onPullDownRefresh","onPageShow","onReachBottom","onPageHide","onPageScroll","beforePageMount"]});d.default.page({mixins:[G,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},R454:function(e,t,a){a.d(t,"a",function(){return i}),a.d(t,"b",function(){return n});var o=a("taYb"),r=["offlinepage","weapplink","goods","tag","weappfeature","feature","homepage","usercenter","cart","allgoods","chat","pointsstore","coupon","platform_coupon","seckill","zodiac","paidcolumn","paidcontent","mypaidcontent","paidlive","shopnote","calendar_checkin","shopnote_detail","allcourse","course","educourse","allofflinecourse","eduappointment","course_group","course_category","edumoments","hotellist","recharge_center","red-package","member_code","vipcenter","mp_article","marketing_page","video_number"],i={SCAN_GO:"scan_order_way",FREE_GO:"free_order_way",SELF:"self_order_way",TAKEOUT:"takeout_order_way"},n=function(e,t){void 0===e&&(e={}),void 0===t&&(t=[]);var a=r.concat([void 0,"",...t]);e=o.a.toCamelCase(e);var{linkType:i,linkUrl:n}=e;return a.indexOf(i)>=0||"link"===i&&/mp.weixin.qq.com\/s/.test(n)}},"Y/ic":function(e,t,a){var o=a("Fcif"),r=a("Tewj"),i=a("9ZMt"),n=0,s=1,c=2;t.a={mounted(){this.durationMap={},this.currentTimeMap={},this.indexList=[]},destroy(){this.clearAudios()},methods:{audioSrcChange(e){var{index:t,src:a}=e;this.curComponents[t].src=a},clearAudios(){this.backgroundAudio&&(this.backgroundAudio.stop(),this.backgroundAudio=void 0),this.indexList=[],this.currentId="",this.currentTimeMap={},this.durationMap={}},audioUpdateProgress(e){var{index:t,percentage:a}=e;if(t===this.currentId){var o=this.backgroundAudio;if(!o)return;o.seek(parseInt(o.duration*a/100,10))}},resetProgress(e){this.curComponents[e].status=n,r.default.trigger("reset",e)},initBackgroundAudio(){this.backgroundAudio=i.default.$native.getBackgroundAudioManager();var e=this.backgroundAudio;return e.onPlay(()=>{""!==this.currentId&&(this.curComponents[this.currentId].status=s,this.isAudioEnded=!1)}),e.onPause(()=>{""!==this.currentId&&(this.curComponents[this.currentId].status=c)}),e.onStop(()=>{""!==this.currentId&&(this.curComponents[this.currentId].status=n)}),e.onEnded(()=>{""!==this.currentId&&(this.resetProgress(this.currentId),this.isAudioEnded=!0,+e.loop&&this.replay(e))}),e.onTimeUpdate(()=>{if(""!==this.currentId){if(this.currentTimeMap&&this.currentTimeMap[this.currentId])return e.seek(this.currentTimeMap[this.currentId]),void(this.currentTimeMap[this.currentId]=0);var t=e.currentTime,a=e.duration;if(this.durationMap&&!this.durationMap[this.currentId]){this.durationMap[this.currentId]=a;var i=[...this.curComponents],n=i[this.currentId];i.splice(this.currentId,1,Object(o.a)({},n,{canPlay:!0,duration:a})),this.curComponents=i}r.default.trigger("timeupdate",{currentTime:t,audioIndex:this.currentId})}}),e.onCanplay(()=>{""!==this.currentId&&(this.curComponents[this.currentId].canPlay=!0,this.curComponents[this.currentId].isLoading=!1)}),e.onPrev(()=>{var e=this.currentId;this.triggerPrev(),this.resetProgress(e)}),e.onNext(()=>{var e=this.currentId;this.triggerNext(),this.resetProgress(e)}),e.onWaiting(()=>{""!==this.currentId&&(this.curComponents[this.currentId].isLoading=!0)}),e},setBackgroundAudioInfo(e){if(this.backgroundAudio){var t=this.curComponents[e]||{},a=this.backgroundAudio;a.title=t.title||" ",a.coverImgUrl=t.avatar,a.loop=t.loop,a.epname=" ",a.singer=" ",a.src=t.src}},triggerNext(){var e=this.indexList.length;if(!(e<=1)){var t=this.indexList.indexOf(this.currentId);this.triggerWithIndex((t+1)%e)}},triggerPrev(){var e=this.indexList.length;if(!(e<=1)){var t=this.indexList.indexOf(this.currentId);this.triggerWithIndex((t+e-1)%e)}},triggerWithIndex(e){var t=this.indexList[e];this.currentTimeMap[t]=0,this.currentId=t,this.setBackgroundAudioInfo(t)},replay(e){var t=this.currentId,a=this.curComponents[t]||{};e.title=a.title||" ",e.src=a.src},audioTrigger(e){var{src:t,index:a,reload:o}=e;if(t){var r=(this.curComponents[a]||{}).status,i=!1,n=this.backgroundAudio;if(n&&!this.backgroundChanged||(i=!0,this.backgroundChanged=!1,this.currentId=a,n=this.initBackgroundAudio()),a!==this.currentId&&(""!==this.currentId&&(this.currentTimeMap&&(this.currentTimeMap[this.currentId]=this.backgroundAudio.currentTime),this.backgroundAudio.pause(),this.curComponents[this.currentId].status=c),i=!0),r!==s){if(i)this.setBackgroundAudioInfo(a),this.currentId=a;else{var u=this.curComponents[a]||{};(this.isAudioEnded||n.currentTime<1)&&(n.title=u.title||" ",n.src=t),n.play()}this.ctx.logger.log({et:"click",ei:"play",en:"开始播放",params:{component:"audio"}})}else if(o){n.stop(),this.resetProgress(a),this.backgroundAudio="";var d={et:"custom",ei:"play_time",en:"播放时长",params:{component:"audio",time:e.time}};this.ctx.logger.log(d)}else n.pause()}}}}},e2My:function(e,t,a){a.d(t,"b",function(){return u}),a.d(t,"a",function(){return l});var o=a("Fcif"),r=a("zMoS"),i=a("taYb"),n=a("OK7I"),s=(e,t)=>{e=Object(e);var a={};return Object.keys(e).forEach(o=>{var r=e[o];a[t(r,o,e)]=r}),a},c=(e,t)=>{for(var a=-1,o=t.length,i={};++a<o;){var n=t[a],s=n.split(".").pop(),c=Object(r.a)(e,n);i[s]=c}return i},u=a.n(n)()(8),d={ump_seckill:"seckill",ump_limitdiscount:"limitdiscount",goods_recommend:"recommend",cube_v3:"cube",image_text_nav:"image_nav",coupon:"promocard","knowledge-goods":"knowledge_goods",ump_reward:"meetReduce"},h={goods:"size",tag_list_top:["size"],tag_list_left:["size"],recommend:["goods_components.size"],seckill:["size"],groupon:["size","groupon_type"],limitdiscount:["layout"],shop_banner_weapp:["store_info_style"],image_ad:e=>{var t={},a=Object(r.a)(e,"show_method",0);if(t.components_style_show_method=a,t.components_style_size=Object(r.a)(e,"size",0),7==+a){var o=Object(r.a)(e,"sub_entry[0].hot_areas",!1);t.components_style_is_hotarea=o?1:0}return t},image_nav:["show_method","slide_setting"],audio:["style"],points_goods:["size"],period_buy:["size"],knowledge_goods:["knowledge_goods_data.list_mode"],goods_new:["layout"],rishiji_ump:e=>{var t={};return t.components_style_left_type=Object(r.a)(e,"ump_data[0].type",0),t.components_style_right_type=Object(r.a)(e,"ump_data[1].type",0),t},bargain:["size"]},p=e=>d[e]||e,l=(e,t,a,r)=>{var n=i.a.toSnakeCase(e),u=p(n.type||n.item_type),d=r+"~"+u+"."+(t+1)+"~0~"+a,l=(e=>{var t=p(e.type),a=h[t],o={};switch(Object.prototype.toString.call(a)){case"[object String]":o=s(c(e,[a]),(e,t)=>"components_style_"+t);break;case"[object Array]":o=s(c(e,a),(e,t)=>"components_style_"+t);break;case"[object Function]":o=a(e);break;default:o={};}return o})(n);return Object(o.a)({item_type:"component",component:u,banner_id:d},l)}},fUuP:function(e,t,a){},p7f5:function(e,t,a){a.d(t,"d",function(){return o}),a.d(t,"e",function(){return r}),a.d(t,"c",function(){return i}),a.d(t,"a",function(){return n}),a.d(t,"b",function(){return s});var o="showcase-container:pulldown-refresh",r="showcase-container:reach-bottom",i="showcase-container:page-show",n="showcase-container:page-hide",s="showcase-container:page-scroll"},x77U:function(e,t,a){var o=a("Fcif"),r=a("pXyP"),i=a("MLLI"),n=a("fChk"),s=a("Tewj"),{windowHeight:c}=Object(i.b)();t.a={methods:{handleElevatorNavigationClick(e){this.elevatorNavigationTabClick=!0;var t=this.createSelectorQuery();t.selectViewport().scrollOffset(),t.select(".position_component_"+e.position_component).boundingClientRect().exec(e=>{if(e&&!(e.length<2)){var[t,a]=e;if(t&&a){var o=r.a.getHasTop(),i=a.top>t.scrollTop,s=r.a.getWillStickyComponent(),u=r.a.__map,d=t.scrollHeight;i?s.forEach(e=>{if("canChange"!==e.type&&!u[e.name])try{d-e.positionTop>=c&&a.top+t.scrollTop>e.positionTop&&(o+="elevatorNavigationTop"===e.name?2*e.elementHeight:e.elementHeight)}catch(e){}}):s.forEach(e=>{if("canChange"!==e.type&&u[e.name])try{a.top+t.scrollTop<=e.positionTop&&(o-=e.elementHeight)}catch(e){}});var h=a.top-o+t.scrollTop;try{Object(n.a)({scrollTop:h,duration:300}).then(()=>{setTimeout(()=>{this.elevatorNavigationTabClick=!1},1e3)})}catch(e){}}}})},onPageScrollSetElevatorNavigationPosition(){if(!this.elevatorNavigationTabClick){var e=(this.curComponents||[]).find(e=>"elevator_navigation"===e.type),t=this.createSelectorQuery();(this.curComponents||[]).map(e=>{e.uuid&&e.uuid.startsWith("custom_end_")&&t.select("."+e.uuid).boundingClientRect()}),(e.tabs||[]).forEach(a=>{!a.position_component||a.use_link&&2==e.showMethod||t.select(".position_component_"+a.position_component).boundingClientRect()}),t.exec(function(t){var a=t.filter(e=>e&&e.id.startsWith("custom_end_")).reduce((e,t)=>Object(o.a)({},e,{[t.id.replace("custom_end_","")]:t.bottom}),{}),i=t.filter(e=>e&&!e.id.startsWith("custom_end_")).map(e=>(e&&a[e.id]&&(e.bottom=a[e.id]),e)).filter(e=>e&&e.bottom>r.a.getHasTop()).sort((e,t)=>e.top-t.top);if(i.length){var n=i[0].id.replace("position_component_",""),c=e.tabs.findIndex(e=>e.position_component===n);if(-1===c)return;s.default.trigger("showcase-container:elevator-navigation-active-index",c,n)}})}}}}},zVZG:function(e,t,a){a.d(t,"a",function(){return n});var o=a("Pz1p");a.d(t,"b",function(){return o.a});var r=a("WKDq"),i=a("9ZMt");"web"!==i.default.getEnv()&&getApp();Object(o.a)();function n(){return Object(r.a)()||0}}}; 
 			}); 
		__wxRoute = 'packages/ext-marketing-page/rt/ext-tee-wsc-ump-marketing-page-showcase-container-local/rt/ShowcaseContainer';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ext-marketing-page/rt/ext-tee-wsc-ump-marketing-page-showcase-container-local/rt/ShowcaseContainer.js';	define("packages/ext-marketing-page/rt/ext-tee-wsc-ump-marketing-page-showcase-container-local/rt/ShowcaseContainer.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("mAPP",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{mAPP:function(e,t,o){o.r(t);var i=o("Fcif"),s=o("9ZMt"),a=o("n6zP"),n=o("US/N"),r=o("Tewj"),h=o("e2My"),c=o("w2Y9"),l=o.n(c),d=o("9XcT"),m=o("MLLI"),p=o("Vnr7"),u=o("Ix7h"),g=o("Y/ic"),_=o("x77U"),f=o("zVZG"),b=o("p7f5"),v=o("YeA1"),C=o("R454"),I=o("pXyP"),y=h.b,{windowHeight:x}=Object(m.b)(),w=x,k={logger:{getGlobal:()=>({})}},S=((k=getApp()).logger.getGlobal()||{}).user||{},P=!0,j={mixins:[g.a,_.a,Object(a.a)(["message-contact-button"])],props:{sourceFrom:""},data(){return{allComponents:[],curComponents:[],pageIndex:0,isFirstScreenCover:!1,skuGoodsInfo:{},shopConfig:{kdtId:this.kdtId},appId:"",offlineId:Object(f.a)(),buyerId:"",featureComponentsAllLoaded:!1,kdtId:"",shopInfo:{},extra:{},uuid:S.uuid||"",alias:"",themeColors:"",userId:"",isTabPage:!1,isHomePage:!1}},computed:{newIphoneCls:()=>Object(f.b)()?"contact-us--in-iphonex":"",showcaseBgStyle(){var e=(this.allComponents||[]).find(e=>"config"===e.type);return e?"background-color: "+e.color:""}},created(){var e;this.pageScrollFn=Object(u.a)(this.onPageScroll,300),r.default.off(b.b,this.pageScrollFn),this.kdtIdUnWatch=this.ctx.watch("kdtId",e=>{Object(n.setRequestDep)({kdtId:+e}),this.kdtId=e}),this.imSourceDetailUnWatch=this.ctx.watch("imSourceDetail",e=>{e&&this.getExtraData()}),this.shopInfoUnWatch=this.ctx.watch("shopInfo",e=>{this.getExtraData(),this.shopInfo={shopName:e.name,shopLogo:e.logo}}),"weapp"===s.default.getEnv()&&(this.buyerId=k.getBuyerId()||0,k.getShopInfo().then(e=>{this.shopInfo={shopName:e.shop_name,shopLogo:e.logo}}),k.getDefaultImData().then(e=>{this.extra={sourceParam:e.sourceParam,businessId:e.businessId||""}})),this.featureComponentsUnWatch=this.ctx.watch("featureComponents",e=>{"web"===s.default.getEnv()&&(e=(e||[]).filter(e=>{var{type:t}=e;return!["unicashier"].includes(t)}));var t=e.findIndex(e=>"contact_us"===e.type);t>-1&&(e=[e[t],...e.slice(0,t),...e.slice(t+1)]);if("weapp"===s.default.getEnv()){var o=Object.values(C.a);(e=e.map(e=>"image_text_nav"===e.type&&Array.isArray(e.imgs)?Object(i.a)({},e,{imgs:e.imgs.filter(e=>Object(C.b)(e,["hotarea"].concat(o)))}):e).filter(e=>"cube"!==e.type||!Array.isArray(e.imgs)||!e.imgs.every(e=>!Object(C.b)(e),o))).find(e=>"elevator_navigation"===e.type)&&r.default.on(b.b,this.pageScrollFn)}this.allComponents=e,this.resetComponents(),this.loadComponents()}),this.initPullDownRefresh(),this.initPageShow(),this.initPageHide(),Object(v.b)(this,["buyerId","shopConfig","alias","themeColors","isTabPage","isHomePage","appId"]),null==(e=this.ctx.lambdas)||null==e.getUserInfo||e.getUserInfo().then(e=>{e&&(this.userId=e.userId)})},mounted(){this.initReachBottom()},destroyed(){this.kdtIdUnWatch&&this.kdtIdUnWatch(),this.featureComponentsUnWatch&&this.featureComponentsUnWatch(),this.shopInfoUnWatch&&this.shopInfoUnWatch(),this.imSourceDetailUnWatch&&this.imSourceDetailUnWatch(),r.default.off(b.b,this.pageScrollFn),r.default.off(""+b.c+this.ctx.currentPageKey,this.onPageShow),r.default.off(""+b.a+this.ctx.currentPageKey,this.onPageHide),r.default.off(b.d,this.onPullDownRefresh),I.a.resetData()},methods:{getExtraData(){var e=s.default.getEnv();if("web"===e&&this.kdtId&&this.shopInfo&&this.ctx.data.imSourceDetail){var{kdtId:t}=this,{shopName:o}=this.shopInfo,i={kdt_id:t,source:this.sourceFrom||"default",endpoint:"h5",detail:this.ctx.data.imSourceDetail,shopName:o};"goods"===this.sourceFrom&&(i.price=this.ctx.data.imSourceDetail.price),"web"===e&&(this.extra={sourceParam:JSON.stringify({kdtId:t,fromSource:i,origin:"",target:"index",pageType:this.sourceFrom||"",alias:this.ctx.data.alias})})}},handleBuyClick(e){var{alias:t,id:o}=e;this.ctx.data.containerStyle="padding-bottom: "+s.default.style.useTpx(40),this.ctx.event.emit("sku:show",{alias:t,goodsId:o})},handleItemClick(e,t){var o={detail:t.detail.link};this.jumpToLink(e,o)},shopClick(e,t){void 0===t&&(t={});var o=t.detail||{},{type:i}=o,s={et:"click",params:{components_style_store_info_style:"",component:"shop_banner_weapp"}};"allgoods"===i?(s.ei="click_all_goods",s.en="点击全部商品"):"newgoods"===i&&(s.ei="click_new_goods",s.en="点击上新商品"),s.ei&&this.ctx.logger.log(s),this.jumpToLink(e,t)},onImageClick(e,t){void 0===t&&(t={});var o=t.detail._index+1;this.imageLogger(e,o,{et:"click",ei:"click_contnet",en:"内容点击"}),this.jumpToLink(e,t)},onImageIndexChange(e,t){void 0===t&&(t={});var o=t.detail._index+1;this.imageLogger(e,o,{et:"view",ei:"view",en:"内容曝光"})},imageLogger(e,t,o){var{loggerItem:s,tpl:a}=e,n=s.banner_id.split("~");n[2]=t;var r=n.join("~"),h=Object(i.a)({},o,{params:Object(i.a)({components_style_is_hotarea:0,components_style_show_method:0,components_style_size:0},{1:{components_style_show_method:7},2:{components_style_show_method:5},3:{components_style_show_method:6,components_style_size:0},4:{components_style_show_method:6,components_style_size:1},5:{components_style_show_method:6,components_style_size:2},6:{components_style_show_method:7,components_style_is_hotarea:1}}[a]||{},{banner_id:r,component:s.component})});this.ctx.logger.log(h)},jumpToLink(e,t){void 0===t&&(t={});var o=t.detail||{},{banner_id:s}=(null==e?void 0:e.loggerItem)||{},a={kdtId:this.kdtId,banner_id:s};t&&null!==t&&"object"==typeof t&&(a=Object(i.a)({},t,a)),this.loggerComponentClick(e),this.ctx.lambdas.jumpToLink(o,a)},contactUsClick(e){P&&(this.loggerComponentClick(e),P=!1,setTimeout(()=>{P=!0},1e3))},loggerComponentClick(e){var{loggerItem:t}=e;if(t){var o=0;this.ctx.data.extraData&&(o=this.ctx.data.extraData.templateId);var i={et:"click",ei:"click_content",en:"组件点击",params:{banner_id:t.banner_id,component:t.component,template_id:o}};this.ctx.logger.log(i)}},handleContact(e){var{detail:t}=e;t&&t.path&&this.ctx.dmc.navigate(l.a.add(t.path,t.query))},initPageShow(){r.default.on(""+b.c+this.ctx.currentPageKey,this.onPageShow)},onPageShow(){if(this.isComponentHide=!1,this.oldStickyControl&&this.oldStickyControl[this.ctx.currentPageKey]){var e=this.oldStickyControl[this.ctx.currentPageKey];I.a.__map=e.map,I.a.__sub=e.sub,I.a.__list=e.list,I.a.__willStickyComponentList=e.willSticky}else I.a.resetData()},initPageHide(){r.default.on(""+b.a+this.ctx.currentPageKey,this.onPageHide)},onPageHide(){this.isComponentHide=!0;var e={map:I.a.__map,sub:I.a.__sub,list:I.a.__list,willSticky:I.a.__willStickyComponentList};this.oldStickyControl={[this.ctx.currentPageKey]:e},r.default.off(b.b,this.pageScrollFn),I.a.resetData()},onPageScroll(){this.hasElevator&&this.onPageScrollSetElevatorNavigationPosition()},resetComponents(){this.curComponents=[],this.pageIndex=0,this.isFirstScreenCover=!1},loadComponents(){new Promise(e=>{var{allComponents:t,curComponents:o,pageIndex:i}=this,s=t.find(e=>"elevator_navigation"===e.type);if(this.hasElevator=s,!(o.length>=t.length)){var a=s?t.slice(8*i,8*(i+1)):[...t];a=this.formatComponents(a),this.pageIndex++,this.curComponents=o.concat(a),this.loggerShowedComponents(a,i*s?8:t.length),this.isFirstScreenCover||setTimeout(()=>{this._checkIsFeatureBottomVisible().then(()=>this.loadComponents()).catch(e=>{})},500),e()}}).catch(e=>{this.ctx.logger.log({et:"custom",ei:"feature_components_parse_error",en:"微页面组件解析报错",params:Object(i.a)({},e,"web"!==s.default.getEnv()?__wxConfig&&__wxConfig.appLaunchInfo:{})})})},_checkIsFeatureBottomVisible(){return new Promise((e,t)=>{this.createSelectorQuery().select("#theme-feature__content-end-hook").boundingClientRect(o=>o?(o.top||0)>x+w+100?t():(this.isFirstScreenCover=!0,void e()):t()).exec()})},formatComponents:e=>e.map(e=>{var t=Object(d.a)(e.type),o="",i="";return e.uuid&&(e.uuid.startsWith("custom_start_")?o="position_component_"+(i=e.uuid.replace("custom_start_",""))+" "+e.uuid:e.uuid.startsWith("custom_end_")?(i=e.uuid,o=""+e.uuid):(i=e.uuid,o="position_component_"+e.uuid)),e.uuidClass=o,e.uuidId=i,e.itemType=t||e.type,e}),initPullDownRefresh(){r.default.on(b.d,this.onPullDownRefresh)},onPullDownRefresh(){this.isComponentHide||this.clearAudios()},initReachBottom(){"web"===s.default.getEnv()?Object(p.a)(this).relativeToViewport().observe("#theme-feature__content-end-hook",()=>{this.onReachBottom()}):this.createIntersectionObserver().relativeToViewport().observe("#theme-feature__content-end-hook",()=>{this.onReachBottom()})},onReachBottom(){this.isComponentHide||this.loadComponents()},loggerShowedComponents(e,t){for(var o=[],i=[],s=this.ctx.logger.getPageSpm(),a=0;a<e.length;a++){var n=a+t,r=Object(h.a)(e[a],n,y,s);s?o.push(r):i.push(r),e[a].loggerItem=r}this._setLoggerComponents(o,i)},_setLoggerComponents(e,t){t.length&&r.default.once("SPM:success",()=>{var e=this.ctx.logger.getPageSpm();t.map(t=>(t.banner_id=e+t.banner_id,t)),this.__ensureComponentsLogger(t)}),e.length&&this.__ensureComponentsLogger(e)},__ensureComponentsLogger(e){var t=0;this.ctx.data.extraData&&(t=this.ctx.data.extraData.templateId),e.forEach(e=>{var o={et:"view",ei:"component_view",en:"组件曝光",params:Object(i.a)({},e,{template_id:t})};"web"!==s.default.getEnv()&&this.ctx.logger.log(o)})}}};t.default=s.default.component(j)}})); 
 			}); 	require("packages/ext-marketing-page/rt/ext-tee-wsc-ump-marketing-page-showcase-container-local/rt/ShowcaseContainer.js");
 		__wxRoute = 'packages/ext-marketing-page/rt/wsc-tee-dc-marketing-page-container-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ext-marketing-page/rt/wsc-tee-dc-marketing-page-container-local/rt/Widget.js';	define("packages/ext-marketing-page/rt/wsc-tee-dc-marketing-page-container-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("d397",Object.assign({},require("~/v.js").modules,{d397:function(t,e,a){a.r(e);var r={data:()=>({color:"#f8f8f8",themeCSS:""}),created(){this.featureComponentsUnWatch=this.ctx.watch("featureComponents",t=>{var e=Array.isArray(t)?t.find(t=>"config"===t.type):null;e&&(this.color=e.color,t.find(t=>"empty_module"===t.type)&&(this.color="#F8F8F8"))}),this.themeCSS=this.ctx.data.themeCSS,this.ctx.watch("themeCSS",t=>{this.themeCSS=t}),this.ctx.watch("kdtId",t=>{this.ctx.data.shopBaseInfo={kdtId:t}})},destroyed(){this.featureComponentsUnWatch&&this.featureComponentsUnWatch()},ud:!0},s=a("9ZMt");e.default=s.default.component(r)}})); 
 			}); 	require("packages/ext-marketing-page/rt/wsc-tee-dc-marketing-page-container-local/rt/Widget.js");
 		__wxRoute = 'packages/ext-marketing-page/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ext-marketing-page/index.js';	define("packages/ext-marketing-page/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("jqqI",Object.assign({},require("./c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"/vm6":function(n,u){},"0guW":function(n,u){},"3v4F":function(n,u){},"87nt":function(n,u){},DLGB:function(n,u){},GZxp:function(n,u){},LniI:function(n,u){},MytQ:function(n,u){},R0tI:function(n,u){},RmQ0:function(n,u){},SlE4:function(n,u){},jS7c:function(n,u){},jqqI:function(n,u,i){i.r(u);i("CHi8"),i("fUuP")},lOCs:function(n,u){},oWIT:function(n,u){},rPml:function(n,u){},uXUg:function(n,u){},ubH4:function(n,u){},wHg8:function(n,u){}})); 
 			}); 	require("packages/ext-marketing-page/index.js");
 	
/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx4=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx4:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx4 || [];
function gz$gwx4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_1)return __WXML_GLOBAL__.ops_cached.$gwx4_1
__WXML_GLOBAL__.ops_cached.$gwx4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'detail-page data-v-43230215'])
Z([3,'backPage'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-43230215'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^backPage']],[[4],[[5],[[4],[[5],[1,'backPage']]]]]]]]])
Z([1,true])
Z([3,'博文详情页'])
Z([3,'380a810b-1'])
Z([3,'content data-v-43230215'])
Z([[2,'!=='],[[6],[[7],[3,'result']],[3,'title']],[1,undefined]])
Z([3,'avatar-info data-v-43230215'])
Z(z[3])
Z([3,'avatar-url data-v-43230215'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'jumpToOtherProfile']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'blogDetail']],[[6],[[7],[3,'blogDetail']],[3,'authorInfo']]],[[6],[[6],[[7],[3,'blogDetail']],[3,'authorInfo']],[3,'moderatorIcon']]])
Z([3,'title-text data-v-43230215'])
Z([[2,'==='],[[6],[[6],[[7],[3,'blogDetail']],[3,'articleInfo']],[3,'type']],[1,1]])
Z([[2,'==='],[[6],[[6],[[7],[3,'blogDetail']],[3,'articleInfo']],[3,'type']],[1,2]])
Z([[2,'==='],[[6],[[6],[[7],[3,'blogDetail']],[3,'articleInfo']],[3,'type']],[1,4]])
Z([[2,'!'],[[7],[3,'isFollow']]])
Z([[7],[3,'isFollow']])
Z([3,'user-bottom-block data-v-43230215'])
Z([[2,'!=='],[[6],[[6],[[7],[3,'blogDetail']],[3,'articleInfo']],[3,'diggCount']],[1,undefined]])
Z([[2,'!=='],[[6],[[6],[[7],[3,'blogDetail']],[3,'articleInfo']],[3,'viewCount']],[1,undefined]])
Z([[7],[3,'touchMoveTag']])
Z([3,'art-con data-v-43230215'])
Z([[7],[3,'contentTextStyle']])
Z(z[2])
Z(z[3])
Z([3,'parser data-v-43230215'])
Z([[6],[[7],[3,'result']],[3,'content']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^ready']],[[4],[[5],[[4],[[5],[1,'ready']]]]]]]]])
Z([[7],[3,'loginStatus']])
Z(z[6])
Z([[7],[3,'tagStyle']])
Z([[2,'-'],[1,100]])
Z([3,'380a810b-2'])
Z([[4],[[5],[1,'default']]])
Z([[2,'=='],[[7],[3,'isShowType']],[1,3]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'isShowType']],[1,2]],[[2,'=='],[[7],[3,'showFansBottomArea']],[1,true]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'isShowType']],[1,1]],[[2,'=='],[[7],[3,'showColumnBottomArea']],[1,true]]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'contentCut']],[1,true]],[[2,'!='],[[7],[3,'isShowType']],[1,3]]],[[2,'!='],[[7],[3,'isShowType']],[1,2]]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'blogDetail']],[3,'articleCommonModule']],[3,'payColumnArticle']],[[6],[[6],[[7],[3,'blogDetail']],[3,'articleCommonModule']],[3,'payColumnCanRead']]])
Z([[2,'||'],[[2,'&&'],[[2,'=='],[[7],[3,'isShowType']],[1,1]],[[2,'=='],[[7],[3,'showColumnBottomArea']],[1,true]]],[[2,'&&'],[[6],[[6],[[7],[3,'blogDetail']],[3,'articleCommonModule']],[3,'payColumnArticle']],[[6],[[6],[[7],[3,'blogDetail']],[3,'articleCommonModule']],[3,'payColumnCanRead']]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'result']],[3,'tags']],[3,'length']],[1,0]])
Z([[2,'&&'],[[7],[3,'showCommentBlock']],[[2,'!='],[[7],[3,'commentAuth']],[1,3]]])
Z([[7],[3,'appName']])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'result']],[[6],[[7],[3,'result']],[3,'title']]],[[6],[[7],[3,'result']],[3,'title']],[1,null]])
Z([3,'data-v-43230215 vue-ref'])
Z([[7],[3,'commentAuth']])
Z([[7],[3,'commentCount']])
Z([[7],[3,'commentList']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^replyComment']],[[4],[[5],[[4],[[5],[1,'replyComment']]]]]]]],[[4],[[5],[[5],[1,'^openRedPack']],[[4],[[5],[[4],[[5],[1,'openRedPack']]]]]]]],[[4],[[5],[[5],[1,'^closeAllCommentListModal']],[[4],[[5],[[4],[[5],[1,'closeAllCommentListModal']]]]]]]],[[4],[[5],[[5],[1,'^commentSuccess']],[[4],[[5],[[4],[[5],[1,'commentSuccess']]]]]]]],[[4],[[5],[[5],[1,'^addNewComment']],[[4],[[5],[[4],[[5],[1,'addNewComment']]]]]]]],[[4],[[5],[[5],[1,'^doLike']],[[4],[[5],[[4],[[5],[1,'commentListDoLike']]]]]]]],[[4],[[5],[[5],[1,'^doUnLike']],[[4],[[5],[[4],[[5],[1,'commentListDoUnLike']]]]]]]],[[4],[[5],[[5],[1,'^blogLike']],[[4],[[5],[[4],[[5],[1,'blogLike']]]]]]]],[[4],[[5],[[5],[1,'^blogCollect']],[[4],[[5],[[4],[[5],[1,'blogFavorites']]]]]]]],[[4],[[5],[[5],[1,'^blogUnCollect']],[[4],[[5],[[4],[[5],[1,'blogUnFavorites']]]]]]]],[[4],[[5],[[5],[1,'^openModel']],[[4],[[5],[[4],[[5],[1,'openModel']]]]]]]]])
Z([3,'commentPart'])
Z([[7],[3,'isBlogFavorites']])
Z([[7],[3,'isBlogLike']])
Z([[7],[3,'blogId']])
Z([3,'380a810b-4'])
Z([[2,'&&'],[[7],[3,'listData']],[[2,'>'],[[6],[[7],[3,'listData']],[3,'length']],[1,0]]])
Z([3,'uni-list data-v-43230215'])
Z([[7],[3,'recommendShowTag']])
Z([3,'index'])
Z([3,'value'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[74])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'value']],[3,'$orig']],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']]],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']]],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'type']]],[[2,'||'],[[2,'==='],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'type']],[1,'blog']],[[2,'==='],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'type']],[1,'download']]]])
Z(z[3])
Z([3,'blog-list-father data-report data-v-43230215'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'showDetail']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'?:'],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'report_data']],[3,'eventClick']],[[6],[[7],[3,'value']],[3,'g1']],[1,'']])
Z([[7],[3,'currentPageId']])
Z([[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'type']])
Z([[2,'?:'],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'report_data']],[3,'urlParams']],[[6],[[7],[3,'value']],[3,'g2']],[1,'']])
Z([3,'1001.2385.3001.6650'])
Z([[2,'?:'],[[2,'==='],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'type']],[1,'blog']],[[2,'+'],[[2,'+'],[[2,'+'],[1,'/pages/blog/detail/detail?blogId\x3d'],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'product_id']]],[1,'\x26username\x3d']],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'user_name']]],[[2,'?:'],[[2,'==='],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'type']],[1,'download']],[[2,'+'],[[2,'+'],[[2,'+'],[1,'/pages/download/index?sourceId\x3d'],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'product_id']]],[1,'\x26sourceAuthor\x3d']],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'user_name']]],[[2,'+'],[1,'/pages/ask/detail/detail?askId\x3d'],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'product_id']]]]])
Z([[2,'?:'],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'report_data']],[3,'eventView']],[[6],[[7],[3,'value']],[3,'g0']],[1,'']])
Z([[2,'=='],[[7],[3,'index']],[1,5]])
Z([[2,'=='],[[7],[3,'index']],[1,11]])
Z(z[2])
Z([3,'blog-title data-v-43230215'])
Z([[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'nTitle']])
Z(z[6])
Z([[7],[3,'parserTagStyle']])
Z([[2,'+'],[1,'380a810b-7-'],[[7],[3,'index']]])
Z([[4],[[5],[[5],[1,'data-v-43230215']],[[2,'?:'],[[2,'&&'],[[2,'>'],[[6],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'pic_list']],[3,'length']],[1,0]],[[2,'<'],[[6],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'pic_list']],[3,'length']],[1,3]]],[1,'item-block'],[1,'']]]])
Z(z[4])
Z([[2,'>='],[[6],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'pic_list']],[3,'length']],[1,3]])
Z([3,'indexPic'])
Z([3,'itemPic'])
Z([[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'pic_list']])
Z(z[100])
Z([[2,'<'],[[7],[3,'indexPic']],[1,3]])
Z(z[2])
Z([3,'blog-parser data-v-43230215'])
Z([[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'desc']])
Z([[2,'+'],[1,'380a810b-8-'],[[7],[3,'index']]])
Z([3,'blog-content data-v-43230215'])
Z([[2,'==='],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'type']],[1,'blog']])
Z([[2,'==='],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'type']],[1,'ask']])
Z([[2,'==='],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'type']],[1,'download']])
Z([[2,'!='],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'type']],[1,'download']])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'pic_list']],[3,'length']],[1,0]],[[2,'<'],[[6],[[6],[[6],[[6],[[6],[[7],[3,'value']],[3,'$orig']],[3,'ext']],[3,'item']],[3,'pic_list']],[3,'length']],[1,3]]])
Z([[7],[3,'showMoreCommentTag']])
Z(z[47])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[60])
Z([3,'true'])
Z(z[61])
Z(z[62])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^hideMoreComment']],[[4],[[5],[[4],[[5],[1,'hideMoreComment']]]]]]]],[[4],[[5],[[5],[1,'^blogLike']],[[4],[[5],[[4],[[5],[1,'blogLike']]]]]]]],[[4],[[5],[[5],[1,'^blogCollect']],[[4],[[5],[[4],[[5],[1,'blogFavorites']]]]]]]],[[4],[[5],[[5],[1,'^blogUnCollect']],[[4],[[5],[[4],[[5],[1,'blogUnFavorites']]]]]]]],[[4],[[5],[[5],[1,'^openModel']],[[4],[[5],[[4],[[5],[1,'openModel']]]]]]]]])
Z([3,'commentList'])
Z(z[67])
Z(z[68])
Z(z[69])
Z([3,'380a810b-9'])
Z([[2,'=='],[[7],[3,'showFloatWindow']],[1,true]])
Z([[2,'==='],[[7],[3,'commentBottomFlag']],[1,false]])
Z([3,'comment-bottom data-v-43230215'])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[4])
Z(z[62])
Z([[7],[3,'commentInfo']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^commentWriting']],[[4],[[5],[[4],[[5],[1,'commentWriting']]]]]]]],[[4],[[5],[[5],[1,'^blogLike']],[[4],[[5],[[4],[[5],[1,'blogLike']]]]]]]],[[4],[[5],[[5],[1,'^blogCollect']],[[4],[[5],[[4],[[5],[1,'blogFavorites']]]]]]]],[[4],[[5],[[5],[1,'^blogUnCollect']],[[4],[[5],[[4],[[5],[1,'blogUnFavorites']]]]]]]],[[4],[[5],[[5],[1,'^blogShowShareModal']],[[4],[[5],[[4],[[5],[1,'showShareModal']]]]]]]]])
Z([[7],[3,'iconUrl']])
Z(z[67])
Z(z[68])
Z([3,'评论一句，前排打call…'])
Z(z[6])
Z([3,'380a810b-10'])
Z([[2,'==='],[[7],[3,'commentWritingTag']],[1,true]])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[124])
Z(z[61])
Z(z[144])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^saveCommentInfo']],[[4],[[5],[[4],[[5],[1,'saveCommentInfo']]]]]]]],[[4],[[5],[[5],[1,'^commentWritingHide']],[[4],[[5],[[4],[[5],[1,'commentWritingHide']]]]]]]],[[4],[[5],[[5],[1,'^submitComment']],[[4],[[5],[[4],[[5],[1,'submitComment']]]]]]]]])
Z([3,'commentEditComp'])
Z([3,'9999'])
Z([3,'1'])
Z([3,'说点什么...'])
Z([[7],[3,'replyInfo']])
Z([3,'380a810b-11'])
Z([[7],[3,'showloginFloat']])
Z(z[2])
Z(z[4])
Z([3,'1001.2385'])
Z([1,2])
Z([3,'380a810b-12'])
Z([[7],[3,'showLoginModal']])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[4])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^loginMarkLoginSuccess']],[[4],[[5],[[4],[[5],[1,'loginSuccessForLoginMark']]]]]]]],[[4],[[5],[[5],[1,'^loginMarkLoginFail']],[[4],[[5],[[4],[[5],[1,'loginMarkForLoginFail']]]]]]]],[[4],[[5],[[5],[1,'^closeLoginMarkModal']],[[4],[[5],[[4],[[5],[1,'closeLoginMarkModal']]]]]]]],[[4],[[5],[[5],[1,'^reserveForm']],[[4],[[5],[[4],[[5],[1,'reserveLive']]]]]]]]])
Z([3,'380a810b-13'])
Z([[7],[3,'showShareModalTag']])
Z([[7],[3,'username']])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[69])
Z(z[4])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^closeModal']],[[4],[[5],[[4],[[5],[1,'closeShareModal']]]]]]]],[[4],[[5],[[5],[1,'^copyUrlSuccess']],[[4],[[5],[[4],[[5],[1,'copyUrlSuccess']]]]]]]]])
Z([3,'380a810b-14'])
Z([[7],[3,'redPackShow']])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[4])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^closeModal']],[[4],[[5],[[4],[[5],[1,'closeRedPackModal']]]]]]]],[[4],[[5],[[5],[1,'^changeRedPackStatus']],[[4],[[5],[[4],[[5],[1,'changeRedPackStatus']]]]]]]],[[4],[[5],[[5],[1,'^followBlogAuthorSuccess']],[[4],[[5],[[4],[[5],[1,'followBlogAuthorSuccess']]]]]]]]])
Z([[7],[3,'redPackDetailItem']])
Z([[7],[3,'redPackSendPerson']])
Z([[7],[3,'blogDetail']])
Z([3,'380a810b-15'])
Z(z[2])
Z(z[61])
Z([3,'cknowsFloat'])
Z([3,'380a810b-16'])
Z([[7],[3,'privacyConfirmModalShow']])
Z(z[2])
Z(z[4])
Z([3,'380a810b-17'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_1);return __WXML_GLOBAL__.ops_cached.$gwx4_1
}
__WXML_GLOBAL__.ops_set.$gwx4=z;
__WXML_GLOBAL__.ops_init.$gwx4=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/blog/detail/detail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oJ=_mz(z,'header-bar',['backName',1,'bind:__l',1,'bind:backPage',2,'class',3,'data-event-opts',4,'isShowBack',5,'sourceName',6,'vueId',7],[],e,s,gg)
_(oB,oJ)
var lK=_n('view')
_rz(z,lK,'class',9,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,10,e,s,gg)){aL.wxVkey=1
}
var cT=_n('view')
_rz(z,cT,'class',11,e,s,gg)
var cW=_mz(z,'view',['catchtap',12,'class',1,'data-event-opts',2],[],e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,15,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
_(cT,cW)
var lY=_n('view')
_rz(z,lY,'class',16,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,17,e,s,gg)){aZ.wxVkey=1
}
var t1=_v()
_(lY,t1)
if(_oz(z,18,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(lY,e2)
if(_oz(z,19,e,s,gg)){e2.wxVkey=1
}
aZ.wxXCkey=1
t1.wxXCkey=1
e2.wxXCkey=1
_(cT,lY)
var hU=_v()
_(cT,hU)
if(_oz(z,20,e,s,gg)){hU.wxVkey=1
}
var oV=_v()
_(cT,oV)
if(_oz(z,21,e,s,gg)){oV.wxVkey=1
}
hU.wxXCkey=1
oV.wxXCkey=1
_(lK,cT)
var b3=_n('view')
_rz(z,b3,'class',22,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,23,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
if(_oz(z,24,e,s,gg)){x5.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
_(lK,b3)
var o6=_mz(z,'view',['catchtouchmove',25,'class',1,'style',2],[],e,s,gg)
var f7=_mz(z,'mp-html',['bind:__l',28,'bind:ready',1,'class',2,'content',3,'data-event-opts',4,'isLoginStatus',5,'scrollTable',6,'tagStyle',7,'useAnchor',8,'vueId',9,'vueSlots',10],[],e,s,gg)
_(o6,f7)
_(lK,o6)
var tM=_v()
_(lK,tM)
if(_oz(z,39,e,s,gg)){tM.wxVkey=1
}
else{tM.wxVkey=2
var c8=_v()
_(tM,c8)
if(_oz(z,40,e,s,gg)){c8.wxVkey=1
}
else{c8.wxVkey=2
var h9=_v()
_(c8,h9)
if(_oz(z,41,e,s,gg)){h9.wxVkey=1
}
else{h9.wxVkey=2
var o0=_v()
_(h9,o0)
if(_oz(z,42,e,s,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
}
h9.wxXCkey=1
}
c8.wxXCkey=1
}
var eN=_v()
_(lK,eN)
if(_oz(z,43,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(lK,bO)
if(_oz(z,44,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(lK,oP)
if(_oz(z,45,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(lK,xQ)
if(_oz(z,46,e,s,gg)){xQ.wxVkey=1
var cAB=_mz(z,'comment-part',['appName',47,'bind:__l',1,'bind:addNewComment',2,'bind:blogCollect',3,'bind:blogLike',4,'bind:blogUnCollect',5,'bind:closeAllCommentListModal',6,'bind:commentSuccess',7,'bind:doLike',8,'bind:doUnLike',9,'bind:openModel',10,'bind:openRedPack',11,'bind:replyComment',12,'blogTitle',13,'class',14,'commentAuth',15,'commentCount',16,'commentList',17,'data-event-opts',18,'data-ref',19,'isBlogFavorites',20,'isBlogLike',21,'sourceId',22,'vueId',23],[],e,s,gg)
_(xQ,cAB)
}
var oR=_v()
_(lK,oR)
if(_oz(z,71,e,s,gg)){oR.wxVkey=1
var oBB=_n('view')
_rz(z,oBB,'class',72,e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,73,e,s,gg)){lCB.wxVkey=1
}
var aDB=_v()
_(oBB,aDB)
var tEB=function(bGB,eFB,oHB,gg){
var oJB=_v()
_(oHB,oJB)
if(_oz(z,78,bGB,eFB,gg)){oJB.wxVkey=1
var fKB=_mz(z,'view',['bindtap',79,'class',1,'data-event-opts',2,'data-report-click',3,'data-report-currentpageid',4,'data-report-item-type',5,'data-report-query',6,'data-report-spm',7,'data-report-url',8,'data-report-view',9],[],bGB,eFB,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,89,bGB,eFB,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,90,bGB,eFB,gg)){hMB.wxVkey=1
}
var oNB=_mz(z,'jyf-parser',['bind:__l',91,'class',1,'html',2,'showWithAnimation',3,'tagStyle',4,'vueId',5],[],bGB,eFB,gg)
_(fKB,oNB)
var cOB=_n('view')
_rz(z,cOB,'class',97,bGB,eFB,gg)
var lQB=_n('view')
_rz(z,lQB,'class',98,bGB,eFB,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,99,bGB,eFB,gg)){aRB.wxVkey=1
var tSB=_v()
_(aRB,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_v()
_(xWB,fYB)
if(_oz(z,104,oVB,bUB,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
return xWB
}
tSB.wxXCkey=2
_2z(z,102,eTB,bGB,eFB,gg,tSB,'itemPic','indexPic','indexPic')
}
else{aRB.wxVkey=2
var cZB=_mz(z,'jyf-parser',['bind:__l',105,'class',1,'html',2,'vueId',3],[],bGB,eFB,gg)
_(aRB,cZB)
}
var h1B=_n('view')
_rz(z,h1B,'class',109,bGB,eFB,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,110,bGB,eFB,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(h1B,c3B)
if(_oz(z,111,bGB,eFB,gg)){c3B.wxVkey=1
}
var o4B=_v()
_(h1B,o4B)
if(_oz(z,112,bGB,eFB,gg)){o4B.wxVkey=1
}
var l5B=_v()
_(h1B,l5B)
if(_oz(z,113,bGB,eFB,gg)){l5B.wxVkey=1
}
o2B.wxXCkey=1
c3B.wxXCkey=1
o4B.wxXCkey=1
l5B.wxXCkey=1
_(lQB,h1B)
aRB.wxXCkey=1
aRB.wxXCkey=3
_(cOB,lQB)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,114,bGB,eFB,gg)){oPB.wxVkey=1
}
oPB.wxXCkey=1
_(fKB,cOB)
cLB.wxXCkey=1
hMB.wxXCkey=1
_(oJB,fKB)
}
oJB.wxXCkey=1
oJB.wxXCkey=3
return oHB
}
aDB.wxXCkey=4
_2z(z,76,tEB,e,s,gg,aDB,'value','index','index')
lCB.wxXCkey=1
_(oR,oBB)
}
var fS=_v()
_(lK,fS)
if(_oz(z,115,e,s,gg)){fS.wxVkey=1
var a6B=_mz(z,'comment-list-modal',['appName',116,'bind:__l',1,'bind:blogCollect',2,'bind:blogLike',3,'bind:blogUnCollect',4,'bind:hideMoreComment',5,'bind:openModel',6,'blogTitle',7,'catchtouchmove',8,'class',9,'commentAuth',10,'data-event-opts',11,'data-ref',12,'isBlogFavorites',13,'isBlogLike',14,'mediaId',15,'vueId',16],[],e,s,gg)
_(fS,a6B)
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
xQ.wxXCkey=3
oR.wxXCkey=1
oR.wxXCkey=3
fS.wxXCkey=1
fS.wxXCkey=3
_(oB,lK)
var xC=_v()
_(oB,xC)
if(_oz(z,133,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,134,e,s,gg)){oD.wxVkey=1
var t7B=_n('view')
_rz(z,t7B,'class',135,e,s,gg)
var b9B=_mz(z,'comment-block',['bind:__l',136,'bind:blogCollect',1,'bind:blogLike',2,'bind:blogShowShareModal',3,'bind:blogUnCollect',4,'bind:commentWriting',5,'class',6,'commentAuth',7,'commentInfo',8,'data-event-opts',9,'iconUrl',10,'isBlogFavorites',11,'isBlogLike',12,'placeHolder',13,'showShare',14,'vueId',15],[],e,s,gg)
_(t7B,b9B)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,152,e,s,gg)){e8B.wxVkey=1
var o0B=_mz(z,'comment-edit',['bind:__l',153,'bind:commentWritingHide',1,'bind:saveCommentInfo',2,'bind:submitComment',3,'catchtouchmove',4,'class',5,'commentInfo',6,'data-event-opts',7,'data-ref',8,'maxlength',9,'minlength',10,'placeHolder',11,'replyInfo',12,'vueId',13],[],e,s,gg)
_(e8B,o0B)
}
e8B.wxXCkey=1
e8B.wxXCkey=3
_(oD,t7B)
}
var fE=_v()
_(oB,fE)
if(_oz(z,167,e,s,gg)){fE.wxVkey=1
var xAC=_mz(z,'login-float',['bind:__l',168,'class',1,'pageSpm',2,'sourceType',3,'vueId',4],[],e,s,gg)
_(fE,xAC)
}
var cF=_v()
_(oB,cF)
if(_oz(z,173,e,s,gg)){cF.wxVkey=1
var oBC=_mz(z,'login-modal',['bind:__l',174,'bind:closeLoginMarkModal',1,'bind:loginMarkLoginFail',2,'bind:loginMarkLoginSuccess',3,'bind:reserveForm',4,'class',5,'data-event-opts',6,'vueId',7],[],e,s,gg)
_(cF,oBC)
}
var hG=_v()
_(oB,hG)
if(_oz(z,182,e,s,gg)){hG.wxVkey=1
var fCC=_mz(z,'share-modal',['author',183,'bind:__l',1,'bind:closeModal',2,'bind:copyUrlSuccess',3,'blogId',4,'class',5,'data-event-opts',6,'vueId',7],[],e,s,gg)
_(hG,fCC)
}
var oH=_v()
_(oB,oH)
if(_oz(z,191,e,s,gg)){oH.wxVkey=1
var cDC=_mz(z,'redpack-modal',['bind:__l',192,'bind:changeRedPackStatus',1,'bind:closeModal',2,'bind:followBlogAuthorSuccess',3,'class',4,'data-event-opts',5,'redPackDetailItem',6,'redPackSendPerson',7,'resourceInfo',8,'vueId',9],[],e,s,gg)
_(oH,cDC)
}
var hEC=_mz(z,'cknows-float',['bind:__l',202,'class',1,'data-ref',2,'vueId',3],[],e,s,gg)
_(oB,hEC)
var cI=_v()
_(oB,cI)
if(_oz(z,206,e,s,gg)){cI.wxVkey=1
var oFC=_mz(z,'privacy-confirm',['bind:__l',207,'class',1,'vueId',2],[],e,s,gg)
_(cI,oFC)
}
xC.wxXCkey=1
oD.wxXCkey=1
oD.wxXCkey=3
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
cI.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/blog/detail/detail.json'] = {"navigationBarBackgroundColor":"#FFFFFF","usingComponents":{"jyf-parser":"/components/jyf-parser/jyf-parser","header-bar":"/components/common/header/header-bar","loading":"/components/common/loading/loading","comment-part":"/components/blog/comment/comment-part","comment-block":"/components/common/comment/comment-block/comment-block","comment-edit":"/components/common/comment/comment-edit/comment-edit","comment-list-modal":"/components/common/comment/comment-list-modal/comment-list-modal","mp-html":"/components/mp-html-bd/mp-html","share-modal":"/components/common/share-modal/share-modal","redpack-modal":"/components/common/redpack/redpack-modal","login-float":"/components/common/login-float/login-float","cknows-float":"/components/cknows-float/cknows-float","login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/blog/detail/detail.wxml'] = [$gwx4, './pages/blog/detail/detail.wxml'];else __wxAppCode__['pages/blog/detail/detail.wxml'] = $gwx4( './pages/blog/detail/detail.wxml' );
	
	__wxRoute = 'pages/blog/detail/detail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/blog/detail/detail.js';	define("pages/blog/detail/detail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/blog/detail/detail"],{"10d9":function(e,t,i){},"1b6f":function(e,t,i){(function(e){i("b7d0"),o(i("66fd"));var t=o(i("4b96"));function o(e){return e&&e.__esModule?e:{default:e}}wx.__webpack_require_UNI_MP_PLUGIN__=i,e(t.default)}).call(this,i("543d").createPage)},"1e63":function(e,t,i){i.d(t,"b",(function(){return o})),i.d(t,"c",(function(){return r})),i.d(t,"a",(function(){}));var o=function(){var e=this,t=(e.$createElement,e._self._c,e.listData&&e.listData.length>0?e.__map(e.listData,(function(t,i){return{$orig:e.__get_orig(t),g0:t&&t.ext&&t.ext.item&&t.ext.item.type&&("blog"===t.ext.item.type||"download"===t.ext.item.type)&&t.report_data.eventView?JSON.stringify(t.report_data.data):null,g1:t&&t.ext&&t.ext.item&&t.ext.item.type&&("blog"===t.ext.item.type||"download"===t.ext.item.type)&&t.report_data.eventClick?JSON.stringify(t.report_data.data):null,g2:t&&t.ext&&t.ext.item&&t.ext.item.type&&("blog"===t.ext.item.type||"download"===t.ext.item.type)&&t.report_data.urlParams?JSON.stringify(t.report_data.urlParams):null}})):null);e.$mp.data=Object.assign({},{$root:{l0:t}})},r=[]},"4b96":function(e,t,i){i.r(t);var o=i("1e63"),r=i("c1ec");for(var s in r)"default"!==s&&function(e){i.d(t,e,(function(){return r[e]}))}(s);i("fcd5"),i("d3f6");var n=i("f0c5"),a=Object(n.a)(r.default,o.b,o.c,!1,null,"43230215",null,!1,o.a,void 0);t.default=a.exports},"5ac7":function(e,t,i){},"61e0":function(t,i,o){(function(t){Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var r=u(o("2946")),s=u(o("19c0")),n=(u(o("1aa7")),o("c821"),u(o("0a9b")),o("e4cc")),a=o("616d"),l=u(o("f06b")),m=u(o("08ef")),d=o("1b10"),c=o("1947"),p=u(o("6fdd")),f=o("32f2"),g=u(o("b885"));function u(e){return e&&e.__esModule?e:{default:e}}function h(e,t){var i=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);t&&(o=o.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),i.push.apply(i,o)}return i}function k(e){for(var t=1;t<arguments.length;t++){var i=null!=arguments[t]?arguments[t]:{};t%2?h(Object(i),!0).forEach((function(t){z(e,t,i[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(i)):h(Object(i)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(i,t))}))}return e}function z(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function w(e,t){var i;if("undefined"==typeof Symbol||null==e[Symbol.iterator]){if(Array.isArray(e)||(i=function(e,t){if(e){if("string"==typeof e)return x(e,t);var i=Object.prototype.toString.call(e).slice(8,-1);return"Object"===i&&e.constructor&&(i=e.constructor.name),"Map"===i||"Set"===i?Array.from(e):"Arguments"===i||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?x(e,t):void 0}}(e))||t&&e&&"number"==typeof e.length){i&&(e=i);var o=0,r=function(){};return{s:r,n:function(){return o>=e.length?{done:!0}:{done:!1,value:e[o++]}},e:function(e){throw e},f:r}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var s,n=!0,a=!1;return{s:function(){i=e[Symbol.iterator]()},n:function(){var e=i.next();return n=e.done,e},e:function(e){a=!0,s=e},f:function(){try{n||null==i.return||i.return()}finally{if(a)throw s}}}}function x(e,t){(null==t||t>e.length)&&(t=e.length);for(var i=0,o=new Array(t);i<t;i++)o[i]=e[i];return o}var b={mixins:[l.default],components:{jyfParser:function(){Promise.all([o.e("common/vendor"),o.e("components/jyf-parser/jyf-parser")]).then(function(){return resolve(o("5178"))}.bind(null,o)).catch(o.oe)},headerBar:function(){Promise.all([o.e("common/vendor"),o.e("components/common/header/header-bar")]).then(function(){return resolve(o("8bfc"))}.bind(null,o)).catch(o.oe)},loading:function(){o.e("components/common/loading/loading").then(function(){return resolve(o("ca96"))}.bind(null,o)).catch(o.oe)},commentPart:function(){o.e("components/blog/comment/comment-part").then(function(){return resolve(o("e596"))}.bind(null,o)).catch(o.oe)},commentBlock:function(){Promise.all([o.e("common/vendor"),o.e("components/common/comment/comment-block/comment-block")]).then(function(){return resolve(o("e03f"))}.bind(null,o)).catch(o.oe)},commentEdit:function(){o.e("components/common/comment/comment-edit/comment-edit").then(function(){return resolve(o("8157"))}.bind(null,o)).catch(o.oe)},commentListModal:function(){Promise.all([o.e("common/vendor"),o.e("components/common/comment/comment-list-modal/comment-list-modal")]).then(function(){return resolve(o("b042"))}.bind(null,o)).catch(o.oe)},mpHtml:function(){Promise.all([o.e("common/vendor"),o.e("components/mp-html-bd/mp-html")]).then(function(){return resolve(o("9f1c3"))}.bind(null,o)).catch(o.oe)},shareModal:function(){o.e("components/common/share-modal/share-modal").then(function(){return resolve(o("2a01"))}.bind(null,o)).catch(o.oe)},redpackModal:function(){o.e("components/common/redpack/redpack-modal").then(function(){return resolve(o("fdb8"))}.bind(null,o)).catch(o.oe)},loginFloat:function(){o.e("components/common/login-float/login-float").then(function(){return resolve(o("a7aa"))}.bind(null,o)).catch(o.oe)},cknowsFloat:function(){o.e("components/cknows-float/cknows-float").then(function(){return resolve(o("fddd"))}.bind(null,o)).catch(o.oe)}},data:function(){return{css:'.prism-atelier-sulphurpool-light .prism .namespace,.prism-atom-one-dark .prism .namespace,.prism-atom-one-light .prism .namespace,.prism-dracula .prism .namespace,.prism-github-gist .prism .namespace,.prism-kimbie-light .prism .namespace,.prism-tomorrow-night .prism .namespace,.prism-tomorrow-night-eighties .prism .namespace,.token.pre.gfm .namespace{opacity:.7}.app--dark .mermaid .loopLine,.app--dark .mermaid .messageLine0,.mermaid .loopLine,.mermaid .messageLine0{marker-end:"url(#arrowhead)"}.markdown_views,.markdown_views blockquote{word-break:break-word!important}@font-face{font-family:KaTeX_AMS;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_AMS-Regular.e78e28b.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_AMS-Regular.7f06b4e.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_AMS-Regular.aaf4eee.ttf) format("truetype");font-weight:400;font-style:normal}@font-face{font-family:KaTeX_Caligraphic;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Caligraphic-Bold.4ec58be.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Caligraphic-Bold.1e802ca.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Caligraphic-Bold.021dd4d.ttf) format("truetype");font-weight:700;font-style:normal}@font-face{font-family:KaTeX_Caligraphic;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Caligraphic-Regular.7edb53b.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Caligraphic-Regular.d3b46c3.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Caligraphic-Regular.d49f2d5.ttf) format("truetype");font-weight:400;font-style:normal}@font-face{font-family:KaTeX_Fraktur;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Fraktur-Bold.d5b59ec.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Fraktur-Bold.c4c8cab.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Fraktur-Bold.a31e7cb.ttf) format("truetype");font-weight:700;font-style:normal}@font-face{font-family:KaTeX_Fraktur;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Fraktur-Regular.32a5339.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Fraktur-Regular.b7d9c46.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Fraktur-Regular.a48dad4.ttf) format("truetype");font-weight:400;font-style:normal}@font-face{font-family:KaTeX_Main;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Main-Bold.8e1e01c.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Main-Bold.22086eb.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Main-Bold.9ceff51.ttf) format("truetype");font-weight:700;font-style:normal}@font-face{font-family:KaTeX_Main;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Main-BoldItalic.284a17f.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Main-BoldItalic.4c57dbc.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Main-BoldItalic.e8b44b9.ttf) format("truetype");font-weight:700;font-style:italic}@font-face{font-family:KaTeX_Main;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Main-Italic.e533d5a.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Main-Italic.99be0e1.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Main-Italic.29c8639.ttf) format("truetype");font-weight:400;font-style:italic}@font-face{font-family:KaTeX_Main;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Main-Regular.5c734d7.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Main-Regular.b741441.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Main-Regular.5c94aef.ttf) format("truetype");font-weight:400;font-style:normal}@font-face{font-family:KaTeX_Math;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Math-BoldItalic.d747bd1.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Math-BoldItalic.b13731e.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Math-BoldItalic.9a2834a.ttf) format("truetype");font-weight:700;font-style:italic}@font-face{font-family:KaTeX_Math;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Math-Italic.4ad08b8.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Math-Italic.f030390.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Math-Italic.291e76b.ttf) format("truetype");font-weight:400;font-style:italic}@font-face{font-family:KaTeX_SansSerif;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_SansSerif-Bold.6e0830b.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_SansSerif-Bold.3fb4195.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_SansSerif-Bold.7dc027c.ttf) format("truetype");font-weight:700;font-style:normal}@font-face{font-family:KaTeX_SansSerif;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_SansSerif-Italic.fba01c9.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_SansSerif-Italic.727a9b0.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_SansSerif-Italic.4059868.ttf) format("truetype");font-weight:400;font-style:italic}@font-face{font-family:KaTeX_SansSerif;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_SansSerif-Regular.d929cd6.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_SansSerif-Regular.2555754.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_SansSerif-Regular.5c58d16.ttf) format("truetype");font-weight:400;font-style:normal}@font-face{font-family:KaTeX_Script;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Script-Regular.755e249.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Script-Regular.d524c9a.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Script-Regular.d12ea9e.ttf) format("truetype");font-weight:400;font-style:normal}@font-face{font-family:KaTeX_Size1;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Size1-Regular.048c39c.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Size1-Regular.08b5f00.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Size1-Regular.7342d45.ttf) format("truetype");font-weight:400;font-style:normal}@font-face{font-family:KaTeX_Size2;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Size2-Regular.81d6b8d.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Size2-Regular.af24b0e.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Size2-Regular.eb130dc.ttf) format("truetype");font-weight:400;font-style:normal}@font-face{font-family:KaTeX_Size3;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Size3-Regular.b311ca0.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Size3-Regular.0d89264.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Size3-Regular.7e02a40.ttf) format("truetype");font-weight:400;font-style:normal}@font-face{font-family:KaTeX_Size4;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Size4-Regular.6a3255d.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Size4-Regular.68895bb.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Size4-Regular.ad76725.ttf) format("truetype");font-weight:400;font-style:normal}@font-face{font-family:KaTeX_Typewriter;src:url(https://csdnimg.cn/release/md/fonts/KaTeX_Typewriter-Regular.6cc31ea.woff2) format("woff2"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Typewriter-Regular.3fe216d.woff) format("woff"),url(https://csdnimg.cn/release/md/fonts/KaTeX_Typewriter-Regular.2570235.ttf) format("truetype");font-weight:400;font-style:normal}.katex{font:400 1.21em KaTeX_Main,Times New Roman,serif;line-height:1.2;text-indent:0;text-rendering:auto}.katex .mathit,.katex .textit{font-style:italic}.katex *{-ms-high-contrast-adjust:none!important}.katex .katex-version:after{content:"0.10.2"}.katex .katex-mathml{position:absolute;clip:rect(1px,1px,1px,1px);padding:0;border:0;height:1px;width:1px;overflow:hidden}.katex .katex-html>.newline{display:block}.katex .base{position:relative;white-space:nowrap;width:min-content}.katex .base,.katex .strut{display:inline-block}.katex .textbf{font-weight:700}.katex .textrm{font-family:KaTeX_Main}.katex .textsf{font-family:KaTeX_SansSerif}.katex .texttt{font-family:KaTeX_Typewriter}.katex .mathdefault{font-family:KaTeX_Math;font-style:italic}.katex .mathit{font-family:KaTeX_Main}.katex .mathrm{font-style:normal}.katex .mathbf{font-family:KaTeX_Main;font-weight:700}.katex .boldsymbol{font-family:KaTeX_Math;font-weight:700;font-style:italic}.katex .amsrm,.katex .mathbb,.katex .textbb{font-family:KaTeX_AMS}.katex .mathcal{font-family:KaTeX_Caligraphic}.katex .mathfrak,.katex .textfrak{font-family:KaTeX_Fraktur}.katex .mathtt{font-family:KaTeX_Typewriter}.katex .mathscr,.katex .textscr{font-family:KaTeX_Script}.katex .mathsf,.katex .textsf{font-family:KaTeX_SansSerif}.katex .mathboldsf,.katex .textboldsf{font-family:KaTeX_SansSerif;font-weight:700}.katex .mathitsf,.katex .textitsf{font-family:KaTeX_SansSerif;font-style:italic}.katex .mainrm{font-family:KaTeX_Main;font-style:normal}.katex .vlist-t{display:inline-table;table-layout:fixed}.katex .vlist-r{display:table-row}.katex .vlist{display:table-cell;vertical-align:bottom;position:relative}.katex .vlist>span{display:block;height:0;position:relative}.katex .vlist>span>span{display:inline-block}.katex .vlist>span>.pstrut{overflow:hidden;width:0}.katex .vlist-t2{margin-right:-2px}.katex .vlist-s{display:table-cell;vertical-align:bottom;font-size:1px;width:2px;min-width:2px}.katex .clap>.fix,.katex .fontsize-ensurer,.katex .hdashline,.katex .llap>.fix,.katex .mfrac .frac-line,.katex .mspace,.katex .nulldelimiter,.katex .rlap>.fix,.katex .rule,.katex .sizing{display:inline-block}progress,sub,sup{vertical-align:baseline}.katex .msupsub{text-align:left}.katex .accent>.vlist-t,.katex .mfrac>span>span,.katex .mtable .col-align-c>.vlist-t,.katex .op-limits>.vlist-t{text-align:center}.katex .mfrac .frac-line{width:100%;border-bottom-style:solid}.katex .hdashline,.katex .hline,.katex .mfrac .frac-line,.katex .overline .overline-line,.katex .rule,.katex .underline .underline-line{min-height:1px}.katex .clap,.katex .llap,.katex .rlap{width:0;position:relative}.katex .clap>.inner,.katex .llap>.inner,.katex .rlap>.inner{position:absolute}.katex .accent .accent-body,.katex .delimcenter,.katex .op-symbol,.katex .rule{position:relative}.katex .llap>.inner{right:0}.katex .clap>.inner,.katex .rlap>.inner{left:0}.katex .clap>.inner>span{margin-left:-50%;margin-right:50%}.katex .rule{border:0 solid}.katex .hline,.katex .overline .overline-line,.katex .underline .underline-line{display:inline-block;width:100%;border-bottom-style:solid}.katex .hdashline{width:100%;border-bottom-style:dashed}.katex .sqrt>.root{margin-left:.27777778em;margin-right:-.55555556em}.katex .fontsize-ensurer.reset-size1.size1,.katex .sizing.reset-size1.size1{font-size:1em}.katex .fontsize-ensurer.reset-size1.size2,.katex .sizing.reset-size1.size2{font-size:1.2em}.katex .fontsize-ensurer.reset-size1.size3,.katex .sizing.reset-size1.size3{font-size:1.4em}.katex .fontsize-ensurer.reset-size1.size4,.katex .sizing.reset-size1.size4{font-size:1.6em}.katex .fontsize-ensurer.reset-size1.size5,.katex .sizing.reset-size1.size5{font-size:1.8em}.katex .fontsize-ensurer.reset-size1.size6,.katex .sizing.reset-size1.size6{font-size:2em}.katex .fontsize-ensurer.reset-size1.size7,.katex .sizing.reset-size1.size7{font-size:2.4em}.katex .fontsize-ensurer.reset-size1.size8,.katex .sizing.reset-size1.size8{font-size:2.88em}.katex .fontsize-ensurer.reset-size1.size9,.katex .sizing.reset-size1.size9{font-size:3.456em}.katex .fontsize-ensurer.reset-size1.size10,.katex .sizing.reset-size1.size10{font-size:4.148em}.katex .fontsize-ensurer.reset-size1.size11,.katex .sizing.reset-size1.size11{font-size:4.976em}.katex .fontsize-ensurer.reset-size2.size1,.katex .sizing.reset-size2.size1{font-size:.83333333em}.katex .fontsize-ensurer.reset-size2.size2,.katex .sizing.reset-size2.size2{font-size:1em}.katex .fontsize-ensurer.reset-size2.size3,.katex .sizing.reset-size2.size3{font-size:1.16666667em}.katex .fontsize-ensurer.reset-size2.size4,.katex .sizing.reset-size2.size4{font-size:1.33333333em}.katex .fontsize-ensurer.reset-size2.size5,.katex .sizing.reset-size2.size5{font-size:1.5em}.katex .fontsize-ensurer.reset-size2.size6,.katex .sizing.reset-size2.size6{font-size:1.66666667em}.katex .fontsize-ensurer.reset-size2.size7,.katex .sizing.reset-size2.size7{font-size:2em}.katex .fontsize-ensurer.reset-size2.size8,.katex .sizing.reset-size2.size8{font-size:2.4em}.katex .fontsize-ensurer.reset-size2.size9,.katex .sizing.reset-size2.size9{font-size:2.88em}.katex .fontsize-ensurer.reset-size2.size10,.katex .sizing.reset-size2.size10{font-size:3.45666667em}.katex .fontsize-ensurer.reset-size2.size11,.katex .sizing.reset-size2.size11{font-size:4.14666667em}.katex .fontsize-ensurer.reset-size3.size1,.katex .sizing.reset-size3.size1{font-size:.71428571em}.katex .fontsize-ensurer.reset-size3.size2,.katex .sizing.reset-size3.size2{font-size:.85714286em}.katex .fontsize-ensurer.reset-size3.size3,.katex .sizing.reset-size3.size3{font-size:1em}.katex .fontsize-ensurer.reset-size3.size4,.katex .sizing.reset-size3.size4{font-size:1.14285714em}.katex .fontsize-ensurer.reset-size3.size5,.katex .sizing.reset-size3.size5{font-size:1.28571429em}.katex .fontsize-ensurer.reset-size3.size6,.katex .sizing.reset-size3.size6{font-size:1.42857143em}.katex .fontsize-ensurer.reset-size3.size7,.katex .sizing.reset-size3.size7{font-size:1.71428571em}.katex .fontsize-ensurer.reset-size3.size8,.katex .sizing.reset-size3.size8{font-size:2.05714286em}.katex .fontsize-ensurer.reset-size3.size9,.katex .sizing.reset-size3.size9{font-size:2.46857143em}.katex .fontsize-ensurer.reset-size3.size10,.katex .sizing.reset-size3.size10{font-size:2.96285714em}.katex .fontsize-ensurer.reset-size3.size11,.katex .sizing.reset-size3.size11{font-size:3.55428571em}.katex .fontsize-ensurer.reset-size4.size1,.katex .sizing.reset-size4.size1{font-size:.625em}.katex .fontsize-ensurer.reset-size4.size2,.katex .sizing.reset-size4.size2{font-size:.75em}.katex .fontsize-ensurer.reset-size4.size3,.katex .sizing.reset-size4.size3{font-size:.875em}.katex .fontsize-ensurer.reset-size4.size4,.katex .sizing.reset-size4.size4{font-size:1em}.katex .fontsize-ensurer.reset-size4.size5,.katex .sizing.reset-size4.size5{font-size:1.125em}.katex .fontsize-ensurer.reset-size4.size6,.katex .sizing.reset-size4.size6{font-size:1.25em}.katex .fontsize-ensurer.reset-size4.size7,.katex .sizing.reset-size4.size7{font-size:1.5em}.katex .fontsize-ensurer.reset-size4.size8,.katex .sizing.reset-size4.size8{font-size:1.8em}.katex .fontsize-ensurer.reset-size4.size9,.katex .sizing.reset-size4.size9{font-size:2.16em}.katex .fontsize-ensurer.reset-size4.size10,.katex .sizing.reset-size4.size10{font-size:2.5925em}.katex .fontsize-ensurer.reset-size4.size11,.katex .sizing.reset-size4.size11{font-size:3.11em}.katex .fontsize-ensurer.reset-size5.size1,.katex .sizing.reset-size5.size1{font-size:.55555556em}.katex .fontsize-ensurer.reset-size5.size2,.katex .sizing.reset-size5.size2{font-size:.66666667em}.katex .fontsize-ensurer.reset-size5.size3,.katex .sizing.reset-size5.size3{font-size:.77777778em}.katex .fontsize-ensurer.reset-size5.size4,.katex .sizing.reset-size5.size4{font-size:.88888889em}.katex .fontsize-ensurer.reset-size5.size5,.katex .sizing.reset-size5.size5{font-size:1em}.katex .fontsize-ensurer.reset-size5.size6,.katex .sizing.reset-size5.size6{font-size:1.11111111em}.katex .fontsize-ensurer.reset-size5.size7,.katex .sizing.reset-size5.size7{font-size:1.33333333em}.katex .fontsize-ensurer.reset-size5.size8,.katex .sizing.reset-size5.size8{font-size:1.6em}.katex .fontsize-ensurer.reset-size5.size9,.katex .sizing.reset-size5.size9{font-size:1.92em}.katex .fontsize-ensurer.reset-size5.size10,.katex .sizing.reset-size5.size10{font-size:2.30444444em}.katex .fontsize-ensurer.reset-size5.size11,.katex .sizing.reset-size5.size11{font-size:2.76444444em}.katex .fontsize-ensurer.reset-size6.size1,.katex .sizing.reset-size6.size1{font-size:.5em}.katex .fontsize-ensurer.reset-size6.size2,.katex .sizing.reset-size6.size2{font-size:.6em}.katex .fontsize-ensurer.reset-size6.size3,.katex .sizing.reset-size6.size3{font-size:.7em}.katex .fontsize-ensurer.reset-size6.size4,.katex .sizing.reset-size6.size4{font-size:.8em}.katex .fontsize-ensurer.reset-size6.size5,.katex .sizing.reset-size6.size5{font-size:.9em}.katex .fontsize-ensurer.reset-size6.size6,.katex .sizing.reset-size6.size6{font-size:1em}.katex .fontsize-ensurer.reset-size6.size7,.katex .sizing.reset-size6.size7{font-size:1.2em}.katex .fontsize-ensurer.reset-size6.size8,.katex .sizing.reset-size6.size8{font-size:1.44em}.katex .fontsize-ensurer.reset-size6.size9,.katex .sizing.reset-size6.size9{font-size:1.728em}.katex .fontsize-ensurer.reset-size6.size10,.katex .sizing.reset-size6.size10{font-size:2.074em}.katex .fontsize-ensurer.reset-size6.size11,.katex .sizing.reset-size6.size11{font-size:2.488em}.katex .fontsize-ensurer.reset-size7.size1,.katex .sizing.reset-size7.size1{font-size:.41666667em}.katex .fontsize-ensurer.reset-size7.size2,.katex .sizing.reset-size7.size2{font-size:.5em}.katex .fontsize-ensurer.reset-size7.size3,.katex .sizing.reset-size7.size3{font-size:.58333333em}.katex .fontsize-ensurer.reset-size7.size4,.katex .sizing.reset-size7.size4{font-size:.66666667em}.katex .fontsize-ensurer.reset-size7.size5,.katex .sizing.reset-size7.size5{font-size:.75em}.katex .fontsize-ensurer.reset-size7.size6,.katex .sizing.reset-size7.size6{font-size:.83333333em}.katex .fontsize-ensurer.reset-size7.size7,.katex .sizing.reset-size7.size7{font-size:1em}.katex .fontsize-ensurer.reset-size7.size8,.katex .sizing.reset-size7.size8{font-size:1.2em}.katex .fontsize-ensurer.reset-size7.size9,.katex .sizing.reset-size7.size9{font-size:1.44em}.katex .fontsize-ensurer.reset-size7.size10,.katex .sizing.reset-size7.size10{font-size:1.72833333em}.katex .fontsize-ensurer.reset-size7.size11,.katex .sizing.reset-size7.size11{font-size:2.07333333em}.katex .fontsize-ensurer.reset-size8.size1,.katex .sizing.reset-size8.size1{font-size:.34722222em}.katex .fontsize-ensurer.reset-size8.size2,.katex .sizing.reset-size8.size2{font-size:.41666667em}.katex .fontsize-ensurer.reset-size8.size3,.katex .sizing.reset-size8.size3{font-size:.48611111em}.katex .fontsize-ensurer.reset-size8.size4,.katex .sizing.reset-size8.size4{font-size:.55555556em}.katex .fontsize-ensurer.reset-size8.size5,.katex .sizing.reset-size8.size5{font-size:.625em}.katex .fontsize-ensurer.reset-size8.size6,.katex .sizing.reset-size8.size6{font-size:.69444444em}.katex .fontsize-ensurer.reset-size8.size7,.katex .sizing.reset-size8.size7{font-size:.83333333em}.katex .fontsize-ensurer.reset-size8.size8,.katex .sizing.reset-size8.size8{font-size:1em}.katex .fontsize-ensurer.reset-size8.size9,.katex .sizing.reset-size8.size9{font-size:1.2em}.katex .fontsize-ensurer.reset-size8.size10,.katex .sizing.reset-size8.size10{font-size:1.44027778em}.katex .fontsize-ensurer.reset-size8.size11,.katex .sizing.reset-size8.size11{font-size:1.72777778em}.katex .fontsize-ensurer.reset-size9.size1,.katex .sizing.reset-size9.size1{font-size:.28935185em}.katex .fontsize-ensurer.reset-size9.size2,.katex .sizing.reset-size9.size2{font-size:.34722222em}.katex .fontsize-ensurer.reset-size9.size3,.katex .sizing.reset-size9.size3{font-size:.40509259em}.katex .fontsize-ensurer.reset-size9.size4,.katex .sizing.reset-size9.size4{font-size:.46296296em}.katex .fontsize-ensurer.reset-size9.size5,.katex .sizing.reset-size9.size5{font-size:.52083333em}.katex .fontsize-ensurer.reset-size9.size6,.katex .sizing.reset-size9.size6{font-size:.5787037em}.katex .fontsize-ensurer.reset-size9.size7,.katex .sizing.reset-size9.size7{font-size:.69444444em}.katex .fontsize-ensurer.reset-size9.size8,.katex .sizing.reset-size9.size8{font-size:.83333333em}.katex .fontsize-ensurer.reset-size9.size9,.katex .sizing.reset-size9.size9{font-size:1em}.katex .fontsize-ensurer.reset-size9.size10,.katex .sizing.reset-size9.size10{font-size:1.20023148em}.katex .fontsize-ensurer.reset-size9.size11,.katex .sizing.reset-size9.size11{font-size:1.43981481em}.katex .fontsize-ensurer.reset-size10.size1,.katex .sizing.reset-size10.size1{font-size:.24108004em}.katex .fontsize-ensurer.reset-size10.size2,.katex .sizing.reset-size10.size2{font-size:.28929605em}.katex .fontsize-ensurer.reset-size10.size3,.katex .sizing.reset-size10.size3{font-size:.33751205em}.katex .fontsize-ensurer.reset-size10.size4,.katex .sizing.reset-size10.size4{font-size:.38572806em}.katex .fontsize-ensurer.reset-size10.size5,.katex .sizing.reset-size10.size5{font-size:.43394407em}.katex .fontsize-ensurer.reset-size10.size6,.katex .sizing.reset-size10.size6{font-size:.48216008em}.katex .fontsize-ensurer.reset-size10.size7,.katex .sizing.reset-size10.size7{font-size:.57859209em}.katex .fontsize-ensurer.reset-size10.size8,.katex .sizing.reset-size10.size8{font-size:.69431051em}.katex .fontsize-ensurer.reset-size10.size9,.katex .sizing.reset-size10.size9{font-size:.83317261em}.katex .fontsize-ensurer.reset-size10.size10,.katex .sizing.reset-size10.size10{font-size:1em}.katex .fontsize-ensurer.reset-size10.size11,.katex .sizing.reset-size10.size11{font-size:1.19961427em}.katex .fontsize-ensurer.reset-size11.size1,.katex .sizing.reset-size11.size1{font-size:.20096463em}.katex .fontsize-ensurer.reset-size11.size2,.katex .sizing.reset-size11.size2{font-size:.24115756em}.katex .fontsize-ensurer.reset-size11.size3,.katex .sizing.reset-size11.size3{font-size:.28135048em}.katex .fontsize-ensurer.reset-size11.size4,.katex .sizing.reset-size11.size4{font-size:.32154341em}.katex .fontsize-ensurer.reset-size11.size5,.katex .sizing.reset-size11.size5{font-size:.36173633em}.katex .fontsize-ensurer.reset-size11.size6,.katex .sizing.reset-size11.size6{font-size:.40192926em}.katex .fontsize-ensurer.reset-size11.size7,.katex .sizing.reset-size11.size7{font-size:.48231511em}.katex .fontsize-ensurer.reset-size11.size8,.katex .sizing.reset-size11.size8{font-size:.57877814em}.katex .fontsize-ensurer.reset-size11.size9,.katex .sizing.reset-size11.size9{font-size:.69453376em}.katex .fontsize-ensurer.reset-size11.size10,.katex .sizing.reset-size11.size10{font-size:.83360129em}.katex .fontsize-ensurer.reset-size11.size11,.katex .sizing.reset-size11.size11{font-size:1em}.katex .delimsizing.size1{font-family:KaTeX_Size1}.katex .delimsizing.size2{font-family:KaTeX_Size2}.katex .delimsizing.size3{font-family:KaTeX_Size3}.katex .delimsizing.size4{font-family:KaTeX_Size4}.katex .delimsizing.mult .delim-size1>span{font-family:KaTeX_Size1}.katex .delimsizing.mult .delim-size4>span{font-family:KaTeX_Size4}.katex .nulldelimiter{width:.12em}.katex .op-symbol.small-op{font-family:KaTeX_Size1}.katex .op-symbol.large-op{font-family:KaTeX_Size2}.katex .accent .accent-body:not(.accent-full){width:0}.katex .overlay{display:block}.katex .mtable .vertical-separator{display:inline-block;margin:0 -.025em;border-right:.05em solid;min-width:1px}.katex .mtable .vs-dashed{border-right:.05em dashed}.katex .mtable .arraycolsep{display:inline-block}.katex .mtable .col-align-l>.vlist-t{text-align:left}.katex .mtable .col-align-r>.vlist-t{text-align:right}.katex .svg-align{text-align:left}.katex .mover,.katex .munder,.katex .x-arrow,.katex-display{text-align:center}.katex svg{display:block;position:absolute;width:100%;height:inherit;fill:currentColor;stroke:currentColor;fill-rule:nonzero;fill-opacity:1;stroke-width:1;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;stroke-opacity:1}.katex svg path{stroke:none}.katex img{border-style:none;min-width:0;min-height:0;max-width:none;max-height:none}.katex .stretchy{width:100%;display:block;position:relative;overflow:hidden}.katex .stretchy:after,.katex .stretchy:before{content:""}.katex .hide-tail{width:100%;position:relative;overflow:hidden}.katex .brace-center,.katex .brace-left,.katex .brace-right,.katex .halfarrow-left,.katex .halfarrow-right{position:absolute;overflow:hidden}.katex .halfarrow-left{left:0;width:50.2%}.katex .halfarrow-right{right:0;width:50.2%}.katex .brace-left{left:0;width:25.1%}.katex .brace-center{left:25%;width:50%}.katex .brace-right{right:0;width:25.1%}.mermaid,textarea{overflow:auto}.katex .x-arrow-pad{padding:0 .5em}.katex .boxpad{padding:0 .3em}.katex .fbox,.katex .fcolorbox{box-sizing:border-box;border:.04em solid}.katex .cancel-pad{padding:0 .2em}.katex .cancel-lap{margin-left:-.2em;margin-right:-.2em}.katex .sout{border-bottom-style:solid;border-bottom-width:.08em}.katex-display{display:block;margin:1em 0}.katex-display>.katex{display:block;text-align:center;white-space:nowrap}.katex-display>.katex>.katex-html{display:block;position:relative}.katex-display>.katex>.katex-html>.tag{position:absolute;right:0}.katex-display.leqno>.katex>.katex-html>.tag{left:0;right:auto}.katex-display.fleqn>.katex{text-align:left}@font-face{font-family:Roboto Mono;font-style:normal;font-weight:400;src:url(https://csdnimg.cn/release/md/fonts/RobotoMono-Regular.0b6a547.woff) format("woff")}@font-face{font-family:Roboto Mono;font-style:normal;font-weight:600;src:url(https://csdnimg.cn/release/md/fonts/RobotoMono-Bold.819f3b2.woff) format("woff")}span.katex,span.katex *{font-family:KaTeX_Main,Times New Roman,serif}.token.pre.gfm *{font-weight:inherit!important;font-family:Source Code Pro,DejaVu Sans Mono,Ubuntu Mono,Anonymous Pro,Droid Sans Mono,Menlo,Monaco,Consolas,Inconsolata,Courier,monospace,PingFang SC,Microsoft YaHei,sans-serif}.token.pre.gfm .token.cdata,.token.pre.gfm .token.comment,.token.pre.gfm .token.doctype,.token.pre.gfm .token.prolog{color:#708090}.token.pre.gfm .token.punctuation{color:#999}.token.pre.gfm .token.boolean,.token.pre.gfm .token.constant,.token.pre.gfm .token.deleted,.token.pre.gfm .token.number,.token.pre.gfm .token.property,.token.pre.gfm .token.symbol,.token.pre.gfm .token.tag{color:#905}.token.pre.gfm .token.attr-name,.token.pre.gfm .token.builtin,.token.pre.gfm .token.char,.token.pre.gfm .token.inserted,.token.pre.gfm .token.selector,.token.pre.gfm .token.string{color:#690}.token.pre.gfm .language-css .token.string,.token.pre.gfm .style .token.string,.token.pre.gfm .token.entity,.token.pre.gfm .token.operator,.token.pre.gfm .token.url{color:#a67f59}.token.pre.gfm .token.atrule,.token.pre.gfm .token.attr-value,.token.pre.gfm .token.keyword{color:#07a}.token.pre.gfm .token.function{color:#dd4a68}.token.pre.gfm .token.important,.token.pre.gfm .token.regex,.token.pre.gfm .token.variable{color:#e90}.token.pre.gfm .token.bold,.token.pre.gfm .token.important{font-weight:500}.token.pre.gfm .token.italic{font-style:italic}.prism-atom-one-light .prism *{font:400 14px Source Code Pro,DejaVu Sans Mono,Ubuntu Mono,Anonymous Pro,Droid Sans Mono,Menlo,Monaco,Consolas,Inconsolata,Courier,monospace,PingFang SC,Microsoft YaHei,sans-serif!important}.prism-atom-one-light .prism .token.cdata,.prism-atom-one-light .prism .token.comment,.prism-atom-one-light .prism .token.prolog{color:#708090}.prism-atom-one-light .prism .token.doctype{color:#4078f2}.prism-atom-one-light .prism .token.comment{font-style:italic!important}.prism-atom-one-light .prism .token.punctuation{color:#999}.prism-atom-one-light .prism .token.constant,.prism-atom-one-light .prism .token.deleted,.prism-atom-one-light .prism .token.number,.prism-atom-one-light .prism .token.property,.prism-atom-one-light .prism .token.regex,.prism-atom-one-light .prism .token.symbol{color:#986801}.prism-atom-one-light .prism .token.boolean{color:#0184bb}.prism-atom-one-light .prism .token.tag{color:#e45649}.prism-atom-one-light .prism .token.attr-value,.prism-atom-one-light .prism .token.builtin,.prism-atom-one-light .prism .token.char,.prism-atom-one-light .prism .token.inserted,.prism-atom-one-light .prism .token.selector,.prism-atom-one-light .prism .token.string{color:#50a14f}.prism-atom-one-light .prism .token.attr-name{color:#986801}.prism-atom-one-light .prism .language-css .token.string,.prism-atom-one-light .prism .style .token.string,.prism-atom-one-light .prism .token.entity,.prism-atom-one-light .prism .token.operator,.prism-atom-one-light .prism .token.url{color:#a67f59}.prism-atom-one-light .prism .token.atrule,.prism-atom-one-light .prism .token.keyword{color:#07a}.prism-atom-one-light .prism .token.function{color:#dd4a68}.prism-atom-one-light .prism .token.important,.prism-atom-one-light .prism .token.variable{color:#e90}.prism-atom-one-light .prism .token.bold,.prism-atom-one-light .prism .token.important{font-weight:500}.prism-atom-one-light .prism .token.italic{font-style:italic}.prism-atom-one-dark .prism{color:#abb2bf;background:#282c34}.prism-atom-one-dark .prism *{font:400 14px Source Code Pro,DejaVu Sans Mono,Ubuntu Mono,Anonymous Pro,Droid Sans Mono,Menlo,Monaco,Consolas,Inconsolata,Courier,monospace,PingFang SC,Microsoft YaHei,sans-serif!important}.prism-atom-one-dark .prism .token.cdata,.prism-atom-one-dark .prism .token.comment,.prism-atom-one-dark .prism .token.prolog{color:#5c6370}.prism-atom-one-dark .prism .token.doctype{color:#61aeee}.prism-atom-one-dark .prism .token.comment{font-style:italic!important}.prism-atom-one-dark .prism .token.punctuation{color:#999}.prism-atom-one-dark .prism .token.constant,.prism-atom-one-dark .prism .token.deleted,.prism-atom-one-dark .prism .token.number,.prism-atom-one-dark .prism .token.property,.prism-atom-one-dark .prism .token.regex,.prism-atom-one-dark .prism .token.symbol{color:#98c379}.prism-atom-one-dark .prism .token.boolean{color:#56b6c2}.prism-atom-one-dark .prism .token.tag{color:#e06c75}.prism-atom-one-dark .prism .token.attr-value,.prism-atom-one-dark .prism .token.builtin,.prism-atom-one-dark .prism .token.char,.prism-atom-one-dark .prism .token.inserted,.prism-atom-one-dark .prism .token.selector,.prism-atom-one-dark .prism .token.string{color:#690}.prism-atom-one-dark .prism .token.attr-name{color:#d19a66}.prism-atom-one-dark .prism .language-css .token.string,.prism-atom-one-dark .prism .style .token.string,.prism-atom-one-dark .prism .token.entity,.prism-atom-one-dark .prism .token.operator,.prism-atom-one-dark .prism .token.url{color:#690}.prism-atom-one-dark .prism .token.atrule,.prism-atom-one-dark .prism .token.keyword{color:#c678dd}.prism-atom-one-dark .prism .token.function{color:#61aeee}.prism-atom-one-dark .prism .token.important,.prism-atom-one-dark .prism .token.variable{color:#e90}.prism-atom-one-dark .prism .token.bold,.prism-atom-one-dark .prism .token.important{font-weight:500}.prism-atom-one-dark .prism .token.italic{font-style:italic}.prism-atom-one-dark .prism .tocken.class-name{color:#e6c07b}.prism-tomorrow-night .prism{background:#1d1f21;color:#c5c8c6}.prism-tomorrow-night .prism *{font:400 14px Source Code Pro,DejaVu Sans Mono,Ubuntu Mono,Anonymous Pro,Droid Sans Mono,Menlo,Monaco,Consolas,Inconsolata,Courier,monospace,PingFang SC,Microsoft YaHei,sans-serif!important}.prism-tomorrow-night .prism .token.cdata,.prism-tomorrow-night .prism .token.comment,.prism-tomorrow-night .prism .token.prolog{color:#969896}.prism-tomorrow-night .prism .token.doctype{color:#de935f}.prism-tomorrow-night .prism .token.comment{font-style:italic!important}.prism-tomorrow-night .prism .token.punctuation{color:#999}.prism-tomorrow-night .prism .token.constant,.prism-tomorrow-night .prism .token.deleted,.prism-tomorrow-night .prism .token.number,.prism-tomorrow-night .prism .token.property,.prism-tomorrow-night .prism .token.regex,.prism-tomorrow-night .prism .token.symbol{color:#b5bd68}.prism-tomorrow-night .prism .token.boolean{color:#de935f}.prism-tomorrow-night .prism .token.tag{color:#c66}.prism-tomorrow-night .prism .token.attr-value,.prism-tomorrow-night .prism .token.builtin,.prism-tomorrow-night .prism .token.char,.prism-tomorrow-night .prism .token.inserted,.prism-tomorrow-night .prism .token.selector,.prism-tomorrow-night .prism .token.string{color:#b5bd68}.prism-tomorrow-night .prism .token.attr-name{color:#c66}.prism-tomorrow-night .prism .language-css .token.string,.prism-tomorrow-night .prism .style .token.string,.prism-tomorrow-night .prism .token.entity,.prism-tomorrow-night .prism .token.operator,.prism-tomorrow-night .prism .token.url{color:#a67f59}.prism-tomorrow-night .prism .token.atrule,.prism-tomorrow-night .prism .token.keyword{color:#b294bb}.prism-tomorrow-night .prism .token.function{color:#81a2be}.prism-tomorrow-night .prism .token.important,.prism-tomorrow-night .prism .token.variable{color:#c66}.prism-tomorrow-night .prism .token.bold,.prism-tomorrow-night .prism .token.important{font-weight:500}.prism-tomorrow-night .prism .token.italic{font-style:italic}.prism-dracula .prism{color:#f8f8f2;background:#282a36}.prism-dracula .prism *{font:400 14px Source Code Pro,DejaVu Sans Mono,Ubuntu Mono,Anonymous Pro,Droid Sans Mono,Menlo,Monaco,Consolas,Inconsolata,Courier,monospace,PingFang SC,Microsoft YaHei,sans-serif!important}.prism-dracula .prism .token.cdata,.prism-dracula .prism .token.comment,.prism-dracula .prism .token.prolog{color:#6272a4}.prism-dracula .prism .token.doctype{color:#f1fa8c}.prism-dracula .prism .token.comment{font-style:italic!important}.prism-dracula .prism .token.punctuation{color:#999}.prism-dracula .prism .token.constant,.prism-dracula .prism .token.deleted,.prism-dracula .prism .token.number,.prism-dracula .prism .token.property,.prism-dracula .prism .token.regex,.prism-dracula .prism .token.symbol{color:#f1fa8c}.prism-dracula .prism .token.boolean{color:#8be9fd}.prism-dracula .prism .token.attr-value,.prism-dracula .prism .token.builtin,.prism-dracula .prism .token.char,.prism-dracula .prism .token.inserted,.prism-dracula .prism .token.selector,.prism-dracula .prism .token.string,.prism-dracula .prism .token.tag{color:#f1fa8c}.prism-dracula .prism .token.attr-name{color:#8be9fd}.prism-dracula .prism .language-css .token.string,.prism-dracula .prism .style .token.string,.prism-dracula .prism .token.entity,.prism-dracula .prism .token.url{color:#f1fa8c}.prism-dracula .prism .token.operator{color:#6272a4}.prism-dracula .prism .token.atrule,.prism-dracula .prism .token.keyword{color:#ff79c6}.prism-dracula .prism .token.function{color:#8be9fd}.prism-dracula .prism .token.important,.prism-dracula .prism .token.variable{color:#e90}.prism-dracula .prism .token.bold,.prism-dracula .prism .token.important{font-weight:500}.prism-dracula .prism .token.italic{font-style:italic}.prism-dracula .prism .tocken.class-name{color:#e6c07b}.prism-atelier-sulphurpool-light .prism{color:#5e6687;background:#f5f7ff}.prism-atelier-sulphurpool-light .prism *{font:400 14px Source Code Pro,DejaVu Sans Mono,Ubuntu Mono,Anonymous Pro,Droid Sans Mono,Menlo,Monaco,Consolas,Inconsolata,Courier,monospace,PingFang SC,Microsoft YaHei,sans-serif!important}.prism-atelier-sulphurpool-light .prism .token.cdata,.prism-atelier-sulphurpool-light .prism .token.comment,.prism-atelier-sulphurpool-light .prism .token.prolog{color:#6b7394}.prism-atelier-sulphurpool-light .prism .token.doctype{color:#3d8fd1}.prism-atelier-sulphurpool-light .prism .token.comment{font-style:italic!important}.prism-atelier-sulphurpool-light .prism .token.punctuation{color:#999}.prism-atelier-sulphurpool-light .prism .token.constant,.prism-atelier-sulphurpool-light .prism .token.deleted,.prism-atelier-sulphurpool-light .prism .token.number,.prism-atelier-sulphurpool-light .prism .token.property,.prism-atelier-sulphurpool-light .prism .token.regex,.prism-atelier-sulphurpool-light .prism .token.symbol{color:#ac9739}.prism-atelier-sulphurpool-light .prism .token.boolean{color:#c76b29}.prism-atelier-sulphurpool-light .prism .token.tag{color:#c94922}.prism-atelier-sulphurpool-light .prism .token.attr-value,.prism-atelier-sulphurpool-light .prism .token.builtin,.prism-atelier-sulphurpool-light .prism .token.char,.prism-atelier-sulphurpool-light .prism .token.inserted,.prism-atelier-sulphurpool-light .prism .token.selector,.prism-atelier-sulphurpool-light .prism .token.string{color:#ac9739}.prism-atelier-sulphurpool-light .prism .token.attr-name{color:#c94922}.prism-atelier-sulphurpool-light .prism .language-css .token.string,.prism-atelier-sulphurpool-light .prism .style .token.string,.prism-atelier-sulphurpool-light .prism .token.entity,.prism-atelier-sulphurpool-light .prism .token.operator,.prism-atelier-sulphurpool-light .prism .token.url{color:#ac9739}.prism-atelier-sulphurpool-light .prism .token.atrule,.prism-atelier-sulphurpool-light .prism .token.keyword{color:#6679cc}.prism-atelier-sulphurpool-light .prism .token.function{color:#3d8fd1}.prism-atelier-sulphurpool-light .prism .token.important,.prism-atelier-sulphurpool-light .prism .token.variable{color:#e90}.prism-atelier-sulphurpool-light .prism .token.bold,.prism-atelier-sulphurpool-light .prism .token.important{font-weight:500}.prism-atelier-sulphurpool-light .prism .token.italic{font-style:italic}.prism-atelier-sulphurpool-light .prism .tocken.class-name{color:#e6c07b}.prism-github-gist .prism{color:#5e6687;background:#fff}.prism-github-gist .prism *{font:400 14px Source Code Pro,DejaVu Sans Mono,Ubuntu Mono,Anonymous Pro,Droid Sans Mono,Menlo,Monaco,Consolas,Inconsolata,Courier,monospace,PingFang SC,Microsoft YaHei,sans-serif!important}.prism-github-gist .prism .token.cdata,.prism-github-gist .prism .token.comment,.prism-github-gist .prism .token.prolog{color:#969896}.prism-github-gist .prism .token.doctype{color:#795da3}.prism-github-gist .prism .token.comment{font-style:italic!important}.prism-github-gist .prism .token.punctuation{color:#969896}.prism-github-gist .prism .token.constant,.prism-github-gist .prism .token.deleted,.prism-github-gist .prism .token.property,.prism-github-gist .prism .token.regex,.prism-github-gist .prism .token.symbol{color:#0086b3}.prism-github-gist .prism .token.number{color:#c76b29}.prism-github-gist .prism .token.boolean{color:#0086b3}.prism-github-gist .prism .token.tag{color:#63a35c}.prism-github-gist .prism .token.attr-value,.prism-github-gist .prism .token.builtin,.prism-github-gist .prism .token.char,.prism-github-gist .prism .token.inserted,.prism-github-gist .prism .token.selector,.prism-github-gist .prism .token.string{color:#df5000}.prism-github-gist .prism .token.attr-name{color:#795da3}.prism-github-gist .prism .language-css .token.string,.prism-github-gist .prism .style .token.string,.prism-github-gist .prism .token.entity,.prism-github-gist .prism .token.operator,.prism-github-gist .prism .token.url{color:#df5000}.prism-github-gist .prism .token.atrule,.prism-github-gist .prism .token.keyword{color:#a71d5d}.prism-github-gist .prism .token.function{color:#795da3}.prism-github-gist .prism .token.important,.prism-github-gist .prism .token.variable{color:#df5000}.prism-github-gist .prism .token.bold,.prism-github-gist .prism .token.important{font-weight:500}.prism-github-gist .prism .token.italic{font-style:italic}.prism-github-gist .prism .tocken.class-name{color:#e6c07b}.prism-kimbie-light .prism{color:#84613d;background:#fbebd4}.prism-kimbie-light .prism *{font:400 14px Source Code Pro,DejaVu Sans Mono,Ubuntu Mono,Anonymous Pro,Droid Sans Mono,Menlo,Monaco,Consolas,Inconsolata,Courier,monospace,PingFang SC,Microsoft YaHei,sans-serif!important}.prism-kimbie-light .prism .token.cdata,.prism-kimbie-light .prism .token.comment,.prism-kimbie-light .prism .token.prolog{color:#a57a4c}.prism-kimbie-light .prism .token.doctype{color:#f06431}.prism-kimbie-light .prism .token.comment{font-style:italic!important}.prism-kimbie-light .prism .token.punctuation{color:#999}.prism-kimbie-light .prism .token.constant,.prism-kimbie-light .prism .token.deleted,.prism-kimbie-light .prism .token.number,.prism-kimbie-light .prism .token.property,.prism-kimbie-light .prism .token.regex,.prism-kimbie-light .prism .token.symbol{color:#889b4a}.prism-kimbie-light .prism .token.boolean{color:#f79a32}.prism-kimbie-light .prism .token.tag{color:#dc3958}.prism-kimbie-light .prism .token.attr-value,.prism-kimbie-light .prism .token.builtin,.prism-kimbie-light .prism .token.char,.prism-kimbie-light .prism .token.inserted,.prism-kimbie-light .prism .token.selector,.prism-kimbie-light .prism .token.string{color:#889b4a}.prism-kimbie-light .prism .token.attr-name{color:#f06431}.prism-kimbie-light .prism .language-css .token.string,.prism-kimbie-light .prism .style .token.string,.prism-kimbie-light .prism .token.entity,.prism-kimbie-light .prism .token.operator,.prism-kimbie-light .prism .token.url{color:#889b4a}.prism-kimbie-light .prism .token.atrule,.prism-kimbie-light .prism .token.function,.prism-kimbie-light .prism .token.keyword{color:#98676a}.prism-kimbie-light .prism .token.important,.prism-kimbie-light .prism .token.variable{color:#e90}.prism-kimbie-light .prism .token.bold,.prism-kimbie-light .prism .token.important{font-weight:500}.prism-kimbie-light .prism .token.italic{font-style:italic}.prism-kimbie-light .prism .token.class-name{color:#f06431}.prism-tomorrow-night-eighties .prism{color:#ccc;background:#2d2d2d}.prism-tomorrow-night-eighties .prism *{font:400 14px Source Code Pro,DejaVu Sans Mono,Ubuntu Mono,Anonymous Pro,Droid Sans Mono,Menlo,Monaco,Consolas,Inconsolata,Courier,monospace,PingFang SC,Microsoft YaHei,sans-serif!important}.prism-tomorrow-night-eighties .prism .token.cdata,.prism-tomorrow-night-eighties .prism .token.comment,.prism-tomorrow-night-eighties .prism .token.prolog{color:#999}.prism-tomorrow-night-eighties .prism .token.doctype{color:#f99157}.prism-tomorrow-night-eighties .prism .token.comment{font-style:italic!important}.prism-tomorrow-night-eighties .prism .token.italic,dfn{font-style:italic}.prism-tomorrow-night-eighties .prism .token.punctuation{color:#999}.prism-tomorrow-night-eighties .prism .token.boolean,.prism-tomorrow-night-eighties .prism .token.constant,.prism-tomorrow-night-eighties .prism .token.deleted,.prism-tomorrow-night-eighties .prism .token.number,.prism-tomorrow-night-eighties .prism .token.property,.prism-tomorrow-night-eighties .prism .token.regex,.prism-tomorrow-night-eighties .prism .token.symbol{color:#f99157}.prism-tomorrow-night-eighties .prism .token.tag{color:#f2777a}.prism-tomorrow-night-eighties .prism .token.attr-value,.prism-tomorrow-night-eighties .prism .token.builtin,.prism-tomorrow-night-eighties .prism .token.char,.prism-tomorrow-night-eighties .prism .token.inserted,.prism-tomorrow-night-eighties .prism .token.selector,.prism-tomorrow-night-eighties .prism .token.string{color:#9c9}.prism-tomorrow-night-eighties .prism .token.attr-name{color:#fc6}.prism-tomorrow-night-eighties .prism .language-css .token.string,.prism-tomorrow-night-eighties .prism .style .token.string,.prism-tomorrow-night-eighties .prism .token.entity,.prism-tomorrow-night-eighties .prism .token.operator,.prism-tomorrow-night-eighties .prism .token.url{color:#9c9}.prism-tomorrow-night-eighties .prism .token.atrule,.prism-tomorrow-night-eighties .prism .token.keyword{color:#c9c}.prism-tomorrow-night-eighties .prism .token.function{color:#69c}.prism-tomorrow-night-eighties .prism .token.important,.prism-tomorrow-night-eighties .prism .token.variable{color:#e90}.prism-tomorrow-night-eighties .prism .token.bold,.prism-tomorrow-night-eighties .prism .token.important{font-weight:500}.prism-tomorrow-night-eighties .prism .tocken.class-name{color:#e6c07b}pre.line-numbers{position:relative;padding-left:3.8em;counter-reset:a}pre.line-numbers>code{position:relative;white-space:inherit}.line-numbers .line-numbers-rows{position:absolute;pointer-events:none;top:0;font-size:100%;left:-3.8em;width:3em;letter-spacing:-1px;border-right:1px solid #999;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}.line-numbers-rows>span{pointer-events:none;display:block;counter-increment:a}.line-numbers-rows>span:before{content:counter(a);color:#999;display:block;padding-right:.8em;text-align:right}audio,canvas,progress,video{display:inline-block}.app--dark .mermaid div.mermaidTooltip,.mermaid div.mermaidTooltip{position:absolute;max-width:200px;padding:2px;pointer-events:none;z-index:100}.mermaid{font-size:16px}button,hr,input{overflow:visible}.mermaid svg{color:rgba(0,0,0,.75);width:100%}.app--dark .mermaid svg{color:hsla(0,0%,100%,.75)}.mermaid svg *{font-family:-apple-system,SF UI Text,Arial,PingFang SC,Hiragino Sans GB,Microsoft YaHei,WenQuanYi Micro Hei,sans-serif}.mermaid .mermaid .label{color:#333}.mermaid .node circle,.mermaid .node ellipse,.mermaid .node polygon,.mermaid .node rect{fill:#eee;stroke:#999;stroke-width:1px}.mermaid .edgePath .path{stroke:#666;stroke-width:1.5px}.mermaid .edgeLabel{background-color:#fff}.mermaid .cluster rect{fill:#eaf2fb!important;rx:4!important;stroke:#26a!important;stroke-width:1px!important}.mermaid .cluster text{fill:#333}.mermaid .actor{stroke:#999;fill:#eee}.mermaid text.actor{fill:#333;stroke:none}.mermaid .actor-line{stroke:#666}.mermaid .messageLine0,.mermaid .messageLine1{stroke-width:1.5;stroke-dasharray:"2 2";stroke:#333}.mermaid #arrowhead{fill:#333}.mermaid #crosshead path{fill:#333!important;stroke:#333!important}.mermaid .messageText{fill:#333;stroke:none}.mermaid .labelBox{stroke:#999;fill:#eee}.mermaid .labelText,.mermaid .loopText{fill:#fff;stroke:none}.mermaid .loopLine{stroke-width:2;stroke-dasharray:"2 2";stroke:#999}.mermaid .note{stroke:#770;fill:#ffa}.mermaid .noteText{fill:#000;stroke:none;font-family:Arial,Helvetica,sans-serif;font-size:14px}.mermaid .section{stroke:none;opacity:.2}.mermaid .section0,.mermaid .section2{fill:#d2d8e2}.mermaid .section1,.mermaid .section3{fill:#fff;opacity:.2}.mermaid .sectionTitle0,.mermaid .sectionTitle1,.mermaid .sectionTitle2,.mermaid .sectionTitle3{fill:#333}.mermaid .sectionTitle{text-anchor:start;font-size:11px}.mermaid .grid .tick{stroke:#dddfe4;opacity:.3;shape-rendering:crispEdges}.mermaid .grid path{stroke-width:0}.mermaid .today{fill:none;stroke:#d42;stroke-width:2px}.mermaid .task{stroke-width:2}.mermaid .taskText{text-anchor:middle;font-size:10px}.mermaid .taskTextOutsideRight{fill:#333;text-anchor:start;font-size:11px}.mermaid .taskTextOutsideLeft{fill:#333;text-anchor:end;font-size:11px}.mermaid .taskText0,.mermaid .taskText1,.mermaid .taskText2,.mermaid .taskText3{fill:#4d4d4d}.mermaid .task0,.mermaid .task1,.mermaid .task2,.mermaid .task3{fill:#ffe4c2}.mermaid .taskTextOutside0,.mermaid .taskTextOutside1,.mermaid .taskTextOutside2,.mermaid .taskTextOutside3{fill:#4d4d4d}.mermaid .active0,.mermaid .active1,.mermaid .active2,.mermaid .active3{fill:#add6f7}.mermaid .activeText0,.mermaid .activeText1,.mermaid .activeText2,.mermaid .activeText3{fill:#4d4d4d!important}.mermaid .done0,.mermaid .done1,.mermaid .done2,.mermaid .done3{fill:#c2e0f9;stroke-width:2}.mermaid .doneText0,.mermaid .doneText1,.mermaid .doneText2,.mermaid .doneText3{fill:#4d4d4d!important}.mermaid .crit0,.mermaid .crit1,.mermaid .crit2,.mermaid .crit3{fill:#ffcf94;stroke-width:2}.mermaid .activeCrit0,.mermaid .activeCrit1,.mermaid .activeCrit2,.mermaid .activeCrit3{fill:#f88f95;stroke-width:2}.mermaid .doneCrit0,.mermaid .doneCrit1,.mermaid .doneCrit2,.mermaid .doneCrit3{fill:#fcc7ca;stroke-width:2;cursor:pointer}.mermaid .doneCritText0,.mermaid .doneCritText1,.mermaid .doneCritText2,.mermaid .doneCritText3{fill:#4d4d4d!important}.mermaid .activeCritText0,.mermaid .activeCritText1,.mermaid .activeCritText2,.mermaid .activeCritText3{fill:#333!important}.mermaid .titleText{text-anchor:middle;font-size:16px;fill:#3d3d3d;font-weight:700}.mermaid g.classGroup text{fill:#999;stroke:none;font-family:trebuchet ms,verdana,arial;font-size:10px}.mermaid g.classGroup rect{fill:#eee;stroke:#999}.mermaid g.classGroup line{stroke:#999;stroke-width:1}.mermaid svg .classLabel .box{stroke:none;stroke-width:0;fill:#eee;opacity:.5}.mermaid svg .classLabel .label{fill:#999;font-size:10px}.mermaid .relation{stroke:#999;stroke-width:1;fill:none}.mermaid #compositionEnd,.mermaid #compositionStart,.mermaid .composition{fill:#999;stroke:#999;stroke-width:1}.mermaid #aggregationEnd,.mermaid #aggregationStart,.mermaid .aggregation{fill:#eee;stroke:#999;stroke-width:1}.mermaid #dependencyEnd,.mermaid #dependencyStart,.mermaid #extensionEnd,.mermaid #extensionStart{fill:#999;stroke:#999;stroke-width:1}.mermaid .node text{font-family:Arial,Helvetica,sans-serif;font-size:14px}.mermaid div.mermaidTooltip{text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:12px;background:#eaf2fb;border:1px solid #26a;border-radius:2px}.app--dark .mermaid .label{color:#323d47}.app--dark .mermaid .node circle,.app--dark .mermaid .node ellipse,.app--dark .mermaid .node polygon,.app--dark .mermaid .node rect{fill:#bdd5ea;stroke:#81b1db;stroke-width:1px}.app--dark .mermaid .edgePath .path{stroke:#d3d3d3}.app--dark .mermaid .edgeLabel{background-color:#e8e8e8}.app--dark .mermaid .cluster rect{fill:#6d6d65!important;rx:4!important;stroke:hsla(0,0%,100%,.25)!important;stroke-width:1px!important}.app--dark .mermaid .cluster text{fill:#f9fffe}.app--dark .mermaid .actor{stroke:#81b1db;fill:#bdd5ea}.app--dark .mermaid text.actor{fill:#000;stroke:none}.app--dark .mermaid .actor-line{stroke:#d3d3d3}.app--dark .mermaid .messageLine0,.app--dark .mermaid .messageLine1{stroke-width:1.5;stroke-dasharray:"2 2";stroke:#d3d3d3}.app--dark .mermaid #arrowhead{fill:#d3d3d3!important}.app--dark .mermaid #crosshead path{fill:#d3d3d3!important;stroke:#d3d3d3!important}.app--dark .mermaid .messageText{fill:#d3d3d3;stroke:none}.app--dark .mermaid .labelBox{stroke:#81b1db;fill:#bdd5ea}.app--dark .mermaid .labelText{fill:#323d47;stroke:none}.app--dark .mermaid .loopText{fill:#d3d3d3;stroke:none}.app--dark .mermaid .loopLine{stroke-width:2;stroke-dasharray:"2 2";stroke:#81b1db}.app--dark .mermaid .note{stroke:hsla(0,0%,100%,.25);fill:#fff5ad}.app--dark .mermaid .noteText{fill:#000;stroke:none;font-family:trebuchet ms,verdana,arial;font-size:14px}.app--dark .mermaid .section{stroke:none;opacity:.2}.app--dark .mermaid .section0{fill:hsla(0,0%,100%,.3)}.app--dark .mermaid .section2{fill:#eae8b9}.app--dark .mermaid .section1,.app--dark .mermaid .section3{fill:#fff;opacity:.2}.app--dark .mermaid .sectionTitle0,.app--dark .mermaid .sectionTitle1,.app--dark .mermaid .sectionTitle2,.app--dark .mermaid .sectionTitle3{fill:#f9fffe}.app--dark .mermaid .sectionTitle{text-anchor:start;font-size:11px}.app--dark .mermaid .grid .tick{stroke:hsla(0,0%,100%,.3);opacity:.3;shape-rendering:crispEdges}.app--dark .mermaid .grid .tick text{fill:#d3d3d3;opacity:.5}.app--dark .mermaid .grid path{stroke-width:0}.app--dark .mermaid .today{fill:none;stroke:#db5757;stroke-width:2px}.app--dark .mermaid .task{stroke-width:1}.app--dark .mermaid .taskText{text-anchor:middle;font-size:11px}.app--dark .mermaid .taskTextOutsideRight{fill:#323d47;text-anchor:start;font-size:11px}.app--dark .mermaid .taskTextOutsideLeft{fill:#323d47;text-anchor:end;font-size:11px}.app--dark .mermaid .taskText0,.app--dark .mermaid .taskText1,.app--dark .mermaid .taskText2,.app--dark .mermaid .taskText3{fill:#323d47}.app--dark .mermaid .task0,.app--dark .mermaid .task1,.app--dark .mermaid .task2,.app--dark .mermaid .task3{fill:#bdd5ea;stroke:hsla(0,0%,100%,.5)}.app--dark .mermaid .taskTextOutside0,.app--dark .mermaid .taskTextOutside1,.app--dark .mermaid .taskTextOutside2,.app--dark .mermaid .taskTextOutside3{fill:#d3d3d3}.app--dark .mermaid .active0,.app--dark .mermaid .active1,.app--dark .mermaid .active2,.app--dark .mermaid .active3{fill:#81b1db;stroke:hsla(0,0%,100%,.5)}.app--dark .mermaid .activeText0,.app--dark .mermaid .activeText1,.app--dark .mermaid .activeText2,.app--dark .mermaid .activeText3{fill:#323d47!important}.app--dark .mermaid .done0,.app--dark .mermaid .done1,.app--dark .mermaid .done2,.app--dark .mermaid .done3{fill:#d3d3d3}.app--dark .mermaid .doneText0,.app--dark .mermaid .doneText1,.app--dark .mermaid .doneText2,.app--dark .mermaid .doneText3{fill:#323d47!important}.app--dark .mermaid .crit0,.app--dark .mermaid .crit1,.app--dark .mermaid .crit2,.app--dark .mermaid .crit3{stroke:#e83737;fill:#e83737;stroke-width:2}.app--dark .mermaid .activeCrit0,.app--dark .mermaid .activeCrit1,.app--dark .mermaid .activeCrit2,.app--dark .mermaid .activeCrit3{stroke:#e83737;fill:#81b1db;stroke-width:2}.app--dark .mermaid .doneCrit0,.app--dark .mermaid .doneCrit1,.app--dark .mermaid .doneCrit2,.app--dark .mermaid .doneCrit3{stroke:#e83737;fill:#d3d3d3;stroke-width:1;cursor:pointer;shape-rendering:crispEdges}.app--dark .mermaid .doneCritText0,.app--dark .mermaid .doneCritText1,.app--dark .mermaid .doneCritText2,.app--dark .mermaid .doneCritText3{fill:#d3d3d3!important}.app--dark .mermaid .activeCritText0,.app--dark .mermaid .activeCritText1,.app--dark .mermaid .activeCritText2,.app--dark .mermaid .activeCritText3{fill:#323d47!important}.app--dark .mermaid .titleText{text-anchor:middle;font-size:18px;fill:#d3d3d3}.app--dark .mermaid .node text{font-family:trebuchet ms,verdana,arial;font-size:14px}.app--dark .mermaid div.mermaidTooltip{text-align:center;font-family:trebuchet ms,verdana,arial;font-size:12px;background:#6d6d65;border:1px solid hsla(0,0%,100%,.25);border-radius:2px}/*! normalize-scss | MIT/GPLv2 License | bit.ly/normalize-scss */html{-ms-text-size-adjust:100%;-webkit-text-size-adjust:100%}body{margin:0}article,aside,details,figcaption,figure,footer,header,main,menu,nav,section{display:block}h1{font-size:2em;margin:.67em 0}figure{margin:1em 40px}hr{box-sizing:content-box;height:0}.markdown_views *,legend{box-sizing:border-box}code,kbd,pre,samp{font-family:monospace,monospace;font-size:1em}a{background-color:transparent;-webkit-text-decoration-skip:objects}abbr[title]{border-bottom:none;text-decoration:underline;text-decoration:underline dotted}b,strong{font-weight:inherit;font-weight:bolder}mark{background-color:#ff0;color:#000}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}audio:not([controls]){display:none;height:0}img{border-style:none}svg:not(:root){overflow:hidden}button,input,optgroup,select,textarea{font-family:sans-serif;font-size:100%;line-height:1.15;margin:0}button,select{text-transform:none}[type=reset],[type=submit],button,html [type=button]{-webkit-appearance:button}[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner,button::-moz-focus-inner{border-style:none;padding:0}[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring,button:-moz-focusring{outline:ButtonText dotted 1px}[type=checkbox],[type=radio]{box-sizing:border-box;padding:0}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}[type=search]::-webkit-search-cancel-button,[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}.markdown_views,body,html{font-family:-apple-system,SF UI Text,Arial,PingFang SC,Hiragino Sans GB,Microsoft YaHei,WenQuanYi Micro Hei,sans-serif}fieldset{padding:.35em .75em .625em}legend{display:table;max-width:100%;padding:0;color:inherit;white-space:normal}summary{display:list-item}[hidden],template{display:none}body,html{color:rgba(0,0,0,.75);font-variant-ligatures:common-ligatures;line-height:1.625;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;tab-size:4;-moz-tab-size:4;-o-tab-size:4}.app--dark .layout__panel--editor,.app--dark .layout__panel--preview{color:hsla(0,0%,100%,.75)}.markdown_views blockquote,.markdown_views dl,.markdown_views ol,.markdown_views p,.markdown_views pre,.markdown_views ul{margin:1.2em 0}.markdown_views ol ol,.markdown_views ol ul,.markdown_views ul ol,.markdown_views ul ul{margin:0}.markdown_views dt{font-weight:700}.markdown_views code *,.markdown_views pre *,.markdown_views samp *{font-size:inherit}.markdown_views blockquote{color:rgba(0,0,0,.5);padding-left:1.5em}.app--dark .layout__panel--editor .markdown_views blockquote,.app--dark .layout__panel--preview .markdown_views blockquote{color:hsla(0,0%,100%,.4);border-left-color:hsla(0,0%,100%,.075)}.markdown_views code{padding:2px 4px}.markdown_views pre>code{background-color:rgba(0,0,0,.05);display:block;padding:.5em;-webkit-text-size-adjust:none;overflow-x:auto;white-space:pre}.markdown_views .toc ul{list-style-type:none;padding-left:20px}.markdown_views table{background-color:transparent;border-spacing:0}.markdown_views td,.markdown_views th{border-right:1px solid #dcdcdc;padding:8px 12px}.markdown_views td{border-top:1px solid #dcdcdc}.markdown_views mark{background-color:#f8f840}.markdown_views abbr[title]{cursor:help}.markdown_views img[src*="#pic_center"]{display:block;margin:auto}.markdown_views img[src*="#pic_right"]{display:block;margin:auto 0 auto auto}.markdown_views .task-list-item{list-style-type:none}.markdown_views .task-list-item-checkbox{margin:0 .2em 0 -1.3em}.markdown_views .page-break-after{page-break-after:always}.markdown_views .stackedit__html{margin-bottom:180px;margin-left:auto;margin-right:auto;padding-left:30px;padding-right:30px;max-width:750px}.markdown_views .stackedit__toc ul{padding:0}.markdown_views .stackedit__toc ul a{margin:.5rem 0;padding:.5rem 1rem}.markdown_views .stackedit__toc ul ul{color:#888;font-size:.9em}.markdown_views .stackedit__toc ul ul a{margin:0;padding:.1rem 1rem}.markdown_views .stackedit__toc li{display:block}.markdown_views .stackedit__toc a{display:block;color:inherit;text-decoration:none}.markdown_views .stackedit__toc a:active,.markdown_views .stackedit__toc a:focus,.markdown_views .stackedit__toc a:hover{background-color:rgba(0,0,0,.075);border-radius:4px}.markdown_views .stackedit__left{position:fixed;display:none;width:250px;height:100%;top:0;left:0;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch;-ms-overflow-style:none}.markdown_views .stackedit__right{position:absolute;right:0;top:0;left:0}@media (min-width:1060px){.markdown_views .stackedit__left{display:block}.markdown_views .stackedit__right{left:250px}}.markdown_views .stackedit--pdf blockquote{border-left-color:#ececec}.markdown_views .stackedit--pdf .stackedit__html{padding-left:0;padding-right:0;max-width:none}.markdown_views p{font-size:18px;color:#4d4d4d;font-weight:400;line-height:26px;margin:0 0 16px;overflow:hidden;overflow-x:auto}.markdown_views strong{font-weight:700}.markdown_views i,address,cite,dfn,em,var{font-style:italic}.markdown_views h1,.markdown_views h2,.markdown_views h3,.markdown_views h4,.markdown_views h5,.markdown_views h6{color:#4f4f4f;margin:8px 0 16px;font-weight:700}.markdown_views ol,.markdown_views ul{margin:0 0 24px;padding:0;font-size:16px;overflow:hidden;overflow-x:auto}.markdown_views ul ol{margin:0 0 24px 32px}.markdown_views ul li{list-style-type:disc;margin:8px 0 0 32px}.markdown_views ol li{list-style-type:decimal;margin-left:40px;margin-top:8px}.markdown_views img{margin:24px 0;max-width:100%}.markdown_views h1{font-size:28px;line-height:36px}.markdown_views h2{font-size:24px;line-height:32px}.markdown_views h3{font-size:22px;line-height:30px}.markdown_views h4{font-size:20px;line-height:28px}.markdown_views h5{font-size:18px;line-height:26px}.markdown_views h6{font-size:16px;line-height:24px}.markdown_views h1 code{font-size:28px}.markdown_views h2 code{font-size:24px}.markdown_views h3 code{font-size:22px}.markdown_views h4 code{font-size:20px}.markdown_views h5 code{font-size:18px}.markdown_views h6 code{font-size:16px}.markdown_views blockquote{display:block;padding:16px;margin:0 0 24px;border-left:8px solid #dddfe4;background:#eef0f4;overflow:auto}.markdown_views blockquote ol,.markdown_views blockquote ul{margin-bottom:0;padding:0;font-size:14px;line-height:22px}.markdown_views blockquote ol li,.markdown_views blockquote ul li{margin-bottom:0}.markdown_views blockquote p{font-size:14px;line-height:22px;color:#555666;font-weight:400;margin-bottom:0}.markdown_views hr{margin:24px 0;border:none;border-bottom:1px solid #ddd}.markdown_views table tr{border:0;border-top:1px solid #ddd;background-color:#fff}.markdown_views table{border-collapse:collapse;display:table;width:100%;text-align:center;margin-bottom:24px}.markdown_views tbody{border:0}.markdown_views table tr:nth-child(2n){background-color:#f7f7f7}.markdown_views table tr td,.markdown_views table tr th{font-size:14px;color:#4f4f4f;line-height:22px;border:1px solid #ddd;padding:8px;word-break:normal!important;vertical-align:middle}.markdown_views table tr td code,.markdown_views table tr th code{white-space:normal;word-break:normal!important}.markdown_views table tr th{font-weight:700;background-color:#eff3f5}.markdown_views dl{margin:24px}.markdown_views dl dt{margin:8px;font-weight:700}.markdown_views dl dt dd{margin:8px}.markdown_views abbr[data-original-title],.markdown_views abbr[title]{cursor:help;border-bottom:1px dotted #999}.markdown_views .initialism{font-size:90%;text-transform:uppercase}.markdown_views pre{margin-bottom:24px}.markdown_views pre code{color:unset}.markdown_views code,.markdown_views kbd,.markdown_views pre,.markdown_views samp{font-family:Source Code Pro,DejaVu Sans Mono,Ubuntu Mono,Anonymous Pro,Droid Sans Mono,Menlo,Monaco,Consolas,Inconsolata,Courier,monospace,PingFang SC,Microsoft YaHei,sans-serif;font-size:14px;line-height:22px;color:#000}.markdown_views code{color:#c7254e;background-color:#f9f2f4;border-radius:2px}.markdown_views a{text-decoration-skip:ink;color:#4ea1db;text-decoration:none}.markdown_views a:focus,.markdown_views a:hover{text-decoration:none;color:#ca0c16}.markdown_views a:visited{color:#6795b5}.markdown_views .footnote{vertical-align:top;position:relative;top:-4px;font-size:12px}.markdown_views .footnotes ol li{font-size:14px;line-height:22px;margin:0 0 8px 24px}.markdown_views .flow-chart,.markdown_views .sequence-diagram{text-align:center;margin-bottom:24px;font-size:14px!important}.markdown_views .flow-chart svg,.markdown_views .sequence-diagram svg{width:unset}.markdown_views .flow-chart [fill="#000"],.markdown_views .flow-chart [fill="#000000"],.markdown_views .flow-chart [fill=black],.markdown_views .sequence-diagram [fill="#000"],.markdown_views .sequence-diagram [fill="#000000"],.markdown_views .sequence-diagram [fill=black]{fill:#4f4f4f}.markdown_views .flow-chart [stroke="#000000"],.markdown_views .sequence-diagram [stroke="#000000"]{stroke:#4f4f4f}.markdown_views .MathJax_SVG_Display{text-align:center;margin:24px 0;font-size:18px;font-weight:400;color:#4f4f4f;position:relative;text-indent:0;max-width:none;max-height:none;min-width:0;min-height:0;width:100%}.markdown_views .toc{font-size:18px;line-height:24px;margin:0 0 24px;padding:0}.markdown_views .toc ul{margin:0 0 8px;padding:0}.markdown_views .toc ul ul{padding-left:24px}.markdown_views .toc ul li{list-style-type:none;margin:8px 0 0 24px}.markdown_views dl dd{margin:0 0 8px 40px}.markdown_views kbd{padding:2px 8px;border:1px solid rgba(63,63,63,.25);box-shadow:0 1px 0 rgba(63,63,63,.25);background-color:#fff;color:#333;border-radius:4px;display:inline-block;margin:0 2px;white-space:nowrap}.markdown_views .katex-display{overflow:hidden;overflow-x:auto;padding:6px 0}',defaultPageStyle:"overflow:hidden;",pageStyle:"",listData:[],recommendListLoadMoreCount:0,iconUrl:"http://csdn-minipro.oss-cn-beijing.aliyuncs.com/miniAppPackage/wximg/community/commons/comment-write.png",baseHeaderPaddingTop:"",blogUrl:"https://blog.csdn.net/CSDNedu/app/article/details/109474442#wechat_redirec",result:{title:""},recommendParam:{channel:"csdnpgm_relevant",version:4,size:100,client:"blog_cf_enhance_feed"},blogId:"",shareTitle:"",currentUserName:"",communityId:null,attentionStatus:null,communityInfoObj:null,commentList:null,commentCount:0,commentLikeCount:0,commentInfo:null,commentWritingTag:!1,showMoreCommentTag:!1,status:"loading",username:"",Elementheight:"",page:1,size:3,isShowMoreComment:!0,nickName:"",avatarUrl:"",postTime:"",isload:!0,isBlogLike:!1,isBlogFavorites:!1,commentBottomFlag:!1,lastCompStyle:"",html:"<style>.table-box{max-width: 100%;overflow-x: auto;}</style>",tagStyle:{ul:"list-style-type: none;padding-left: 20px;",p:"overflow:scroll;font-size: 16px; color: #222!important;font-weight: 400;margin: 16px 0 16px;line-height: 28px; word-break: break-all;",table:"display: table;width: 100%;text-align: center;border-collapse: collapse;",th:"font-size: 12px;font-weight: 700;background-color: #eff3f5;border: 1px solid #ddd;padding: 5px;",tr:"color: #4f4f4f;word-break: normal!important;border-top: 1px solid #ddd;background-color: #fff;",td:"font-size: 12px !important;color: #4f4f4f;word-break: normal!important;border: 1px solid #ddd;padding: 8px;",blockquote:"border-left: 8px solid #dddfe4;background: #eef0f4;display: block;padding: 0 16px 0;margin: 0 0 24px;overflow: auto;word-wrap: normal;word-break: normal;"},parserTagStyle:{em:"font-style:normal;color: #FC5531; "},isFollow:!1,appName:"CSDN_COMMUNITY_UNIAPP",lazyLoad:!0,loginStatus:null,scrollTop:null,touchMoveTag:null,loginText:"登录后可继续操作",loginPopEnv:null,articleHeight:0,floatWindowBottom:"",showFloatWindow:!1,floatWindowTime:!1,isAutoLoginModel:!0,contentCut:null,showShareModalTag:!1,blogKeyWords:null,blogDetail:null,showCommentBlock:!1,showCommentTextarea:!1,unfocusPlaceholder:"说点儿什么...",addNewCommentList:null,replyInfo:null,redPackSendPerson:null,redPackDetailItem:null,redPackShow:!1,userVipInfo:null,isContentBottomShow:!1,isShowType:0,showFansBottomArea:!1,showColumnBottomArea:!1,contentHeight:"",contentTextStyle:"overflow:hidden;",recommendShowTag:!0,showloginFloat:null,isColumnBuynow:!0,isColumnPullOff:null,commentAuth:-1,dealFinishBlogContent:null,initTime:null,hasSVG:null,hasSVGReady:null}},onLoad:function(e){try{if(t.loadFontFace({family:"KaTeX_Size2",source:"https://csdnimg.cn/release/md/fonts/KaTeX_Size2-Regular.81d6b8d.woff2"}),t.loadFontFace({family:"KaTeX_Math",source:"https://csdnimg.cn/release/md/fonts/KaTeX_Math-BoldItalic.d747bd1.woff2"}),console.log("========== detail onLoad run =======>"),console.log("option:",e),e&&e.username&&e.blogId&&(this.blogUrl="https://blog.csdn.net/"+e.username+"/app/article/details/"+e.blogId),e.blogId&&(this.blogId=e.blogId),e.username&&(this.username=e.username),!(e.redPackRuleSource||this.blogId&&this.username))return this.$csdn.showToast("博客id不存在，请联系管理员!"),void this.backPage();if(e.redPackRuleSource&&!this.blogId)return this.$csdn.showToast("博客id不存在，请联系管理员!"),void this.backPage();this.baseHeaderPaddingTop=getApp().globalData.headerBarPaddingTop,this.positionBlockStyle=getApp().globalData.detailPositionPaddingTop,this.baseHeaderPaddingTop||(this.baseHeaderPaddingTop="");var i=null!==getApp().globalData.iPhoneBottomArea&&void 0!==getApp().globalData.iPhoneBottomArea&&""!==getApp().globalData.iPhoneBottomArea?getApp().globalData.iPhoneBottomArea:0;this.lastCompStyle="height:"+(parseFloat(i)+parseFloat(t.upx2px(100)))+"px;";var o=parseFloat(i)>0?t.upx2px(80):t.upx2px(96);this.floatWindowBottom="bottom:"+(parseFloat(i)+parseFloat(o))+"px";var r=getApp().globalData.systemInfo.screenHeight;this.contentHeight=2*(r+t.upx2px(r))}catch(e){console.log("blog_detail onload err : ",e.message)}this.recommendIsShow(),getApp().globalData.autoLoginRunFinishTag&&(this.showloginFloat=!getApp().globalData.userLoginStatus),getApp().globalData.browseRecord++,getApp().globalData.userLoginStatus&&this.autoLoginSuccess(),this.blogUvc()},onShow:function(){this.isColumnBuynow=!0,console.log("env is not app"),console.log(getApp().globalData),console.log("onshow userLoginStatus:"+getApp().globalData.userLoginStatus),getApp().globalData.userLoginStatus?this.showloginFloat=!1:getApp().globalData.autoLoginRunFinishTag&&(this.showloginFloat=!0),this.currentUserName=getApp().globalData.username,this.getBlogKeyWords(),this.getCommentList(),this.getInfoV2(),this.getAuthorInfo(),getApp().globalData.userLoginStatus&&this.autoLoginSuccess()},onPageScroll:function(e){var t=this;if(this.scrollTop=e.scrollTop,e.scrollTop>this.articleHeight&&!this.floatWindowTime){var i=1;getApp().globalData.userLoginStatus&&(i=2),this.$csdn.report(this.$reportEventList.mCsdnBlogLikeFloatPv,{a_csdn_like_float_pop_env:i},this),this.showFloatWindow=!0,this.floatWindowTime=!0,setTimeout((function(){t.showFloatWindow=!1}),5e3)}},methods:{adLoad:function(e){console.log("原生模板广告加载成功",e)},adError:function(e){console.log("原生模板广告加载失败",e)},adClose:function(e){console.log("原生模板广告关闭",e)},jumpToOtherProfile:function(){this.username&&t.navigateTo({url:"/pages/profile/other?username="+this.username})},recommendIsShow:function(){getApp().globalData.communityConfigInfo&&getApp().globalData.communityConfigInfo.communityRecommendTitleShowByABTest&&getApp().globalData.userOpenId?this.recommendShowABTest():getApp().globalData.communityConfigInfo&&null!=getApp().globalData.communityConfigInfo.communityRecommendTitleShowTag&&(this.recommendShowTag=getApp().globalData.communityConfigInfo.communityRecommendTitleShowTag)},recommendShowABTest:function(){var e=this;getApp().globalData.userOpenId&&r.default.getABTestConfig({data:{id:282,urn:getApp().globalData.userOpenId},header:{}}).then((function(t){console.log("getABTestConfig res :",t),t&&200===t.code&&t.data&&(e.recommendShowTag="delete title"!=t.data.treatment,e.recommendShowTag=!1)})).catch((function(e){console.log("getABTestConfig err========"),console.log(e)}))},changeRedPackStatus:function(e){if(console.log("blog index changeRedPackStatus : ",e),e&&e.commentId&&e.redpackStatus){console.log("blog index changeRedPackStatus valid finish : ",e);for(var t=0;t<this.commentList.length;t++)if(this.commentList[t].info.commentId==e.commentId&&this.commentList[t].info){var i=this.commentList[t].info;if(i.redPackDetailInfo){i.redPackDetailInfo.status=e.redpackStatus,this.$set(this.commentList[t],"info",i);break}}this.$refs.commentPart&&this.$refs.commentPart.changeRedPackStatus&&this.$refs.commentPart.changeRedPackStatus(e),this.$forceUpdate()}},openRedPack:function(e){if(console.log("blog index openRedPack run : ",e),e){this.redPackSendPerson={avatar:e.avatar?e.avatar:"",nickname:e.nickName?e.nickName:e.userName?e.userName:"",username:e.userName,orderNo:e.orderNo?e.orderNo:null};try{this.redPackSendPerson.redEnvelopeInfo=e.redEnvelopeInfo?JSON.parse(e.redEnvelopeInfo):null}catch(e){}this.redPackDetailItem=e,this.redPackShow=!0}},closeRedPackModal:function(){this.redPackShow=!1,this.getBlogUserIsFollow()},followBlogAuthorSuccess:function(){this.getBlogUserIsFollow()},copyUrlSuccess:function(){try{var e={name:this.result.title,url:this.$mp.page.route,shareType:2};this.$csdn.report(this.$reportEventList.mBlogShare,e,this)}catch(e){console.log("copyUrlSuccess",e.message)}t.showToast({title:"链接已复制",icon:"none",duration:2e3})},closeShareModal:function(){this.showShareModalTag=!1},showShareModal:function(){this.showShareModalTag=!0},blogUvc:function(){if(this.username&&this.blogId){var e=parseInt((new Date).getTime()/1e3),t={username:this.username,articleId:this.blogId,currentTime:e};m.default.blogUvc({data:t,header:{}}).then((function(e){console.log("blogUvc res : ",e),null!=e&&e.code})).catch((function(e){console.log("blogUvc err : ",e)}))}},decodeContent:function(e){return e},closeLoginMarkWindow:function(){this.closeModel()},closeModel:function(){this.showLoginModal=!1},openModel:function(){this.hideMoreComment(),this.showLoginModal=!0},blogOperating:function(){this.showLoginModal=!1,this.currentUserName=getApp().globalData.username,this.getBlogUserIsFollow(),this.getInfoV2(),this.blogIsLike(),this.blogIsFavorites(),this.getCommentList(),this.getBlogUserIsFollow()},loginMarkLoginSuccess:function(){this.showloginFloat=!1,this.autoLoginSuccess(),this.loginStatus=!0,this.showMoreCommentTag=!1,this.$refs.commentPart&&this.$refs.commentPart.closeAllCommentModal&&this.$refs.commentPart.closeAllCommentModal()},autoLoginSuccess:function(){console.log("reload user status for like and favorites"),this.showloginFloat=!1,this.currentUserName=getApp().globalData.username,this.loadUserVipInfo(),this.getBlogKeyWords(),this.blogOperating(),this.recommendIsShow(),this.loginStatus=!0},loadVipConfigInfoSuccess:function(){this.recommendIsShow(),this.$refs.cknowsFloat&&this.$refs.cknowsFloat.getData&&this.$refs.cknowsFloat.getData()},autoLoginFail:function(){this.showloginFloat=!0},blogIsLike:function(){var e=this;this.validUserLoginStatus(!1)&&s.default.blogIslike({data:{articleId:this.blogId},header:{}}).then((function(i){null!=i&&200===i.code?e.isBlogLike=i.data.status:t.showToast({title:null==i||void 0===i.msg||null===i.msg||""===i.msg?"网络波动，请重试":i.msg,duration:1500,icon:"none"})})).catch((function(e){console.log(e)}))},blogIsFavorites:function(){var e=this;this.validUserLoginStatus(!1)&&s.default.blogIsCollect({data:{articleId:this.blogId},header:{}}).then((function(i){null!=i&&200===i.code?e.isBlogFavorites=i.data.status:t.showToast({title:null==i||void 0===i.msg||null===i.msg||""===i.msg?"网络波动，请重试":i.msg,duration:1500,icon:"none"})})).catch((function(e){console.log(e)}))},blogLike:function(){var e=this;if(this.validUserLoginStatus(!0,10,!0,this.$reportEventList.mBlogPraise)){var i={articleId:this.blogId,platFrom:getApp().globalData.env,appName:this.appName};s.default.blogLike({data:i,header:{}}).then((function(i){if(null!=i&&200===i.code){e.isBlogLike=i.data.status;var o=e.isBlogLike?"点赞成功":"取消点赞成功";if(t.showToast({title:o,duration:1500,icon:"none"}),!0===e.isBlogLike){var r={name:e.result.title};e.$csdn.report(e.$reportEventList.mBlogPraise,r,e)}}else t.showToast({title:null==i||void 0===i.msg||null===i.msg||""===i.msg?"网络波动，请重试":i.msg,duration:1500,icon:"none"})})).catch((function(e){console.log(e)}))}},blogFavorites:function(){var e=this;if(this.validUserLoginStatus(!0,11,!0,this.$reportEventList.mFavoriteBlog)){var i={articleId:this.blogId,platFrom:getApp().globalData.env,appName:this.appName};s.default.blogCollect({data:i,header:{}}).then((function(i){if(null!=i&&200===i.code){if(i.data.status&&(e.isBlogFavorites=i.data.status,t.showToast({title:"收藏成功",duration:1500,icon:"none"})),!0===e.isBlogFavorites){var o={name:e.result.title};e.$csdn.report(e.$reportEventList.mFavoriteBlog,o,e)}}else t.showToast({title:null==i||void 0===i.msg||null===i.msg||""===i.msg?"网络波动，请重试":i.msg,duration:1500,icon:"none"})})).catch((function(e){console.log(e)}))}},blogUnFavorites:function(){var e=this;if(this.validUserLoginStatus()){var i={articleId:this.blogId,platFrom:getApp().globalData.env,appName:this.appName};s.default.blogUnCollect({data:i,header:{}}).then((function(i){null!=i&&200===i.code?i.data.status&&(e.isBlogFavorites=!1,t.showToast({title:"取消收藏成功",duration:1500,icon:"none"})):t.showToast({title:null==i||void 0===i.msg||null===i.msg||""===i.msg?"网络波动，请重试":i.msg,duration:1500,icon:"none"})})).catch((function(e){console.log(e)}))}},commentWriting:function(){this.validUserLoginStatus(!0,13)&&(console.log("commentWriting run ============>"),this.touchMoveTag=!0,this.pageStyle=this.defaultPageStyle,this.showFloatWindow=!1,this.commentWritingTag=!0)},commentWritingHide:function(){console.log("commentWritingHide run ============>"),this.touchMoveTag=null,this.pageStyle="",this.commentWritingTag=!1,this.replyInfo=null},saveCommentInfo:function(e,t){console.log("saveCommentInfo run ============>"),console.log("sendCommentTag:"+t+",commentInfo:"+e),this.commentInfo=e,this.sendCommentTag=t},submitComment:function(i){var o=this;if(this.validUserLoginStatus()){console.log("submitComment run ============>"+i);var r={};r.content=i,r.articleId=this.blogId,r.platFrom=getApp().globalData.env,r.appName=c.PROJECT_NAME,this.replyInfo&&this.replyInfo.commentId&&(r.commentId=this.replyInfo.commentId),s.default.sendComment({data:r,header:{userToken:getApp().globalData.loginUserToken}}).then((function(i){if(console.log("sendComment success"),i&&"object"===e(i)&&200!==i.code){console.log("sendComment err : ",JSON.stringify(i));var r=i.message&&"string"==typeof i.message?i.message.indexOf("[content]")>=0?"内容不能为空":i.message:"网络波动，请重试!";return t.showToast({title:r,duration:1500,icon:"none"}),o.$refs.commentEditComp.changeSendCommentTag(!1),!1}try{var s,n;i.data;o.blogId,null===(s=getApp().globalData.userInfo)||void 0===s||s.nickname,null===(n=getApp().globalData.userInfo)||void 0===n||n.avatarurl,o.nickName,o.username,getApp().globalData.username,getApp().globalData.userVipInfo&&1==getApp().globalData.userVipInfo.isVip&&getApp().globalData.userVipInfo.vipEndTime}catch(e){console.log(e)}o.commentWritingHide(),o.getCommentList(),o.$csdn.showToast("评论成功，审核后显示");var a={name:o.result.title};return o.$csdn.report(o.$reportEventList.mBlogComment,a,o),!0})).catch((function(e){return console.log("sendComment error"),console.log(e),o.$refs.commentEditComp.changeSendCommentTag(!1),!1}))}},commentSuccess:function(){this.commentStatus=2,this.unfocusPlaceholder="感谢您的评论！您的评论可能要经过一段时间才会显示在本页上。"},goToSearchList:function(e){console.log("goToSearchList tag : ",e),this.$csdn.report(this.$reportEventList.blogDetailTagClick,{},this),t.navigateTo({url:"/pages/search/search?keyword="+encodeURIComponent(e)})},addNewComment:function(e){if(console.log("addNewComment => ",e),e&&!(this.commentList&&this.commentList.length<3)){if(e.isChild);else{e.info.dealContent=(0,a.castHtmlUrl)(e.info.content),e.info.dealContent=(0,n.caseContentEmojiToImg)(e.info.dealContent),this.addNewCommentList||(this.addNewCommentList=[]);var t,i=!0,o=w(this.addNewCommentList);try{for(o.s();!(t=o.n()).done;){var r=t.value;e.info.commentId==r.info.commentId&&(i=!1)}}catch(e){o.e(e)}finally{o.f()}i&&this.addNewCommentList.push(e)}console.log("addNewComment => finish",this.addNewCommentList)}},hideMoreComment:function(){this.pageStyle="",this.touchMoveTag=null,this.showMoreCommentTag=!1,this.commentBottomFlag=!1,this.getCommentList()},showMoreComment:function(){this.pageStyle=this.defaultPageStyle,this.touchMoveTag=!0,this.showMoreCommentTag=!0,this.commentBottomFlag=!0;this.$csdn.report(this.$reportEventList.mCommentListClick,{},this)},getRecommendBlog:function(){var e=this;this.listData&&this.listData.length>10||(this.recommendParam.his="2:"+this.blogId,this.recommendParam.title=this.result.title,this.recommendParam.query=this.recommendParam.title,this.recommendParam.userId=this.username,this.recommendParam.tag="",this.recommendParam.version=3,s.default.getRecommendBlog({data:this.recommendParam,header:{}}).then((function(i){var o,r;if(console.log("getRecommendBlog run : recommendList : ",i),null!=i&&200===i.code){var s=[],n=null===(o=i.data)||void 0===o||null===(r=o.ext)||void 0===r?void 0:r.highlight;if(n&&0!=n.length||(n=null),i.data&&i.data.items){var a,l=w(i.data.items);try{for(l.s();!(a=l.n()).done;){var m,c,p=a.value;p.ext.item.type;var f=null===(m=p.ext)||void 0===m||null===(c=m.item)||void 0===c?void 0:c.title;f&&n&&(f=(0,d.highlightKeywords)(f,n),p.nTitle=f),s.push(p)}}catch(e){l.e(e)}finally{l.f()}}if(s.length>0&&e.recommendListLoadMoreCount<1){var g,u=[],h=w(e.listData);try{for(h.s();!(g=h.n()).done;){var k=g.value;u.push(k.productIdAndProductType)}}catch(e){h.e(e)}finally{h.f()}if(e.listData&&e.listData.length>0){var z,x=[],b=w(s);try{for(b.s();!(z=b.n()).done;){var v=z.value;u.contains(v.productIdAndProductType)||x.push(v)}}catch(e){b.e(e)}finally{b.f()}e.listData=e.listData.concat(x)}else e.listData=s}}else t.showToast({title:null==i||void 0===i.msg||null===i.msg||""===i.msg?"网络波动，请重试":i.msg,duration:1500,icon:"none"})})).catch((function(e){})))},timestampToTime:function(e){var t=new Date(e.replace(/-/g,"/")),i=new Date(t);return i.getFullYear()+"年"+(i.getMonth()+1)+"月"+i.getDate()+"日"},checkUserFollowCommunity:function(){var e=this,i={community_username:this.communityInfoObj.communityOwner};s.default.getCommunityIsFollow({data:i,header:{loginUserName:"cpongo1"}}).then((function(i){null!=i&&200===i.code?(e.attentionStatus=i.data.checkFollow,void 0!==e.attentionStatus&&null!==e.attentionStatus&&""!==e.attentionStatus||(e.attentionStatus=!1)):t.showToast({title:null==i||void 0===i.message||null===i.message||""===i.message?"网络波动，请重试":i.msg,duration:1500,icon:"none"})})).catch((function(e){console.log(e)}))},onShareAppMessage:function(e){var t={name:this.result.title,url:this.$mp.page.route,shareType:1};return this.$csdn.report(this.$reportEventList.mBlogShare,t,this),{title:null!==this.result.title&&void 0!==this.result.title?this.result.title:null}},onShareTimeline:function(){return{title:null!==this.result.title&&void 0!==this.result.title?this.result.title:null}},eventhandler:function(e){console.log("error run =============>"+JSON.stringify(e))},loadUserVipInfoSuccess:function(){this.userVipInfo=getApp().globalData.userVipInfo,this.getInfoV2()},toBuyColumnOrder:function(){if(this.validUserLoginStatus(!0,29,!0,this.$reportEventList.blogSubscribeClick)){if(this.isColumnBuynow){var e={m_blog_detail_id:this.blogId+""};this.$csdn.report(this.$reportEventList.blogSubscribeClick,e,this),(0,f.buyNow)(this.blogDetail.articleInfo.columnId,1,"","",1,17,!1,!0),this.isColumnBuynow=!1}}else getApp().globalData.loginModalTitle="登录后即可订阅"},doUnlockBlog:function(e){if(console.log("doUnlockBlog ： isShowType ： ",this.isShowType),1==this.isShowType||1==e){var i={m_blog_detail_id:this.blogId+""};this.$csdn.report(this.$reportEventList.blogCheckcolumClick,i,this),t.navigateTo({url:"/pages/column/pay-column?columnId="+this.blogDetail.articleInfo.columnId+"&blogId="+this.blogId})}else if(2===this.isShowType)this.$csdn.report(this.$reportEventList.blogDetailFansBlogToFollow,{},this),this.getBlogUserFollow(!0);else if(3==this.isShowType){if(this.$csdn.report(this.$reportEventList.blogDetailVipBlogToOpenVip,{},this),!this.validUserLoginStatus(!0,16,!0,this.$reportEventList.blogDetailVipBlogToOpenVip))return void(getApp().globalData.loginModalTitle="登录后查看更多～");t.navigateTo({url:"/pages/vip/index?buyNowWay=1"})}},getBlogKeyWords:function(){var e=this;if(!this.blogKeyWords||!this.dealFinishBlogContent){var t={bid:"blog-"+this.blogId};m.default.getHeadKeyWords({data:t,header:{}}).then((function(t){t.content&&(e.blogKeyWords=t.content),e.getInfoV2()})).catch((function(t){console.log("err========"),console.log(t),e.getInfoV2()}))}},getInfoV2:function(){var e=this,i={articleId:this.blogId};s.default.getInfoV2({data:i,header:{}}).then((function(i){var o,r,s,n;if(!i||200!=i.code||!i.data)return t.showToast({title:i&&i.message?i.message:"网络波动，请重试",duration:1500,icon:"none"}),e.result=null,void setTimeout((function(){t.reLaunch({url:"/pages/hot-list/hot-list"})}),1500);e.result=i.data.articleInfo,e.blogDetail=i.data,e.blogDetail&&e.blogDetail.articleInfo&&e.blogDetail.articleInfo.commentAuth&&(e.commentAuth=e.blogDetail.articleInfo.commentAuth),!e.username&&e.blogDetail.authorInfo&&e.blogDetail.authorInfo.username&&(e.username=e.blogDetail.authorInfo.username,e.getAuthorInfo()),e.isColumnPullOff=!(!e.blogDetail.articleInfo||0!=e.blogDetail.articleInfo.shelfStatus),e.userVipInfo&&e.userVipInfo.isVip||!e.blogDetail.articleCommonModule||!e.blogDetail.articleCommonModule.vipArticle||e.blogDetail.articleCommonModule.vipCanRead?e.userVipInfo&&e.userVipInfo.isVip&&e.blogDetail.articleCommonModule&&e.blogDetail.articleCommonModule.vipArticle&&(e.isShowType=0):(e.isContentBottomShow=!0,e.isShowType=3),(null===(o=e.blogDetail)||void 0===o||null===(r=o.articleCommonModule)||void 0===r?void 0:r.payColumnArticle)&&!(null===(s=e.blogDetail)||void 0===s||null===(n=s.articleCommonModule)||void 0===n?void 0:n.payColumnCanRead)?(e.isShowType=1,e.showColumnBottomArea=!0):e.showColumnBottomArea=!1,e.fansBottomShow(),e.contentCut=i.data.articleCommonModule.contentCut;var a=!1;if(e.dealFinishBlogContent)console.log("处理博客正文：已处理，跳过处理逻辑"),e.result.content=e.dealFinishBlogContent;else{console.log("处理博客正文：未处理，执行处理逻辑");try{if(-1!==e.result.content.indexOf("href")){var l=e.result.content,m=l.match(/<h[1-3][^>]*[^>]*>(.*?)<\/h[1-3]>/g);if(m&&m.length>0){var d=l.match(/<a[^>]*href=['"]#([^"]*)['"][^>]*>(.*?)<\/a>/g);if(d&&d.length>0){var c=/<h([1-3]{1})[^>]*>([\s\S]*?)<\/h[1-3]{1}>/,p=[];m.forEach((function(t){Number(t.replace(c,"$1"));var i=t.replace(c,"$2"),o=i;i=(i=/^[\s]+$/.test(i)?i:i.replace(/^[\s]+/g,"")).replaceAll(/<([\s\S]*?)>|<\/([\s\S]*?)>/g,""),i=(i=e.html2Escape(i)).replace(/\s+/g,""),p.push({originContent:t,beforeContent:o,content:i})}));var f=/<a[^>]*href=['"]([^"]*)['"][^>]*>(.*?)<\/a>/g,u=[],h=[];d.forEach((function(t){new RegExp(f).exec(t);var i=RegExp.$2,o=i;i&&(i=(i=/^[\s]+$/.test(i)?i:i.replace(/^[\s]+/g,"")).replaceAll(/<([\s\S]*?)>|<\/([\s\S]*?)>/g,""),i=(i=e.html2Escape(i)).replace(/\s+/g,""),u.push({originContent:t,beforeContent:o,content:i}),h.push(i))}));for(var z=0;z<p.length;z++)if(h.indexOf(p[z].content)<0)console.log("处理目录数量对比 hnumconsole与hrefconsole匹配不一致文本：",p[z].content);else{var x=h.indexOf(p[z].content),b=u[x].originContent,v=p[z].originContent,y=u[x].originContent;y=y.replace(y.match(/((?:#))[^\"|}]+/g)[0],"#t_"+z);var T='<a id="t_'+z+'">'+p[z].originContent+"</a>";l=(l=l.replace(b,y)).replace(v,T)}}}e.result.content=l}if(-1!==e.result.content.indexOf('id="main-toc"')){var _=e.result.content;try{var S=_.match(/((?:<p id=\"main-toc\">))/g),C=_.match(/((?:<hr id=\"hr-toc\" \/>))/g);S&&S.length>0&&C&&C.length>0&&(_=(_=_.replace(S[0],'<div class="toc">'+S[0])).replace(C[0],C+"</div>"))}catch(e){console.log("处理目录类型异常： e :",e)}e.result.content=_}}catch(e){console.log("处理目录异常:",e)}try{var I=e.result.content,M=I.match(/(<span class=\"katex-mathml\">)([\s\S]*?)(<\/span>)/g);M&&M.length>0&&M.forEach((function(t){for(var i=t,o=null,r=0;r<3;r++)i=i.substring(0,i.lastIndexOf("\n"));i=i.substring(i.lastIndexOf("\n")+1);var s=e.parseHtmlNotNormalCode(i);try{var n="";o=(0,g.default)(s,k({throwError:!0},{displayMode:!0})),(n=e.parseNode2Html(o[0]))&&(n=(n=n.replace("katex-display katex-span","katex-html")).replace(/mathnormal/g,"mathdefault"),I=I.replace(t,'<span class="kt-parse-succ"></span>'+n))}catch(e){console.log("blog load katex parse err : ",s,e.message)}})),e.result.content=I}catch(e){console.log("处理latex公式:",e)}try{var L=e.blogKeyWords;if(L&&L.length>0){e.result.content;for(var D=e.result.content,P=new RegExp("[a-zA-Z]"),A=/[\u4e00-\u9fa5]/gi,B=/[\u3002|\uff1f|\uff01|\uff0c|\u3001|\uff1b|\uff1a|\u201c|\u201d|\u2018|\u2019|\uff08|\uff09|\u300a|\u300b|\u3008|\u3009|\u3010|\u3011|\u300e|\u300f|\u300c|\u300d|\ufe43|\ufe44|\u3014|\u3015|\u2026|\u2014|\uff5e|\ufe4f|\uffe5]/,K=/[\x21-\x2f\x3a-\x40\x5b-\x60\x7B-\x7F]/,F=[],X=0,U=["</p>","</h1>","</h2>","</h3>","</h4>","</h5>","</h6>"];X<U.length;X++){var R=U[X];D.indexOf(R)>=0&&F.push(R)}var N,O=[],$=w(L);try{for($.s();!(N=$.n()).done;){var E=N.value,j=new RegExp(E,"g");if(D.match(j)&&D.match(j).length>0){j.lastIndex=0;for(var H=void 0;null!=(H=j.exec(D));){j.firstIndex;var V=j.lastIndex-H[0].length,W=D.substr(V),q=W.indexOf("</");if(!(W.indexOf(">")<q)){var Y=W.substr(q).indexOf(">"),J=W.substr(q,Y+1);if("</code>"!=J&&"</CODE>"!=J&&"</a>"!=J){var G=V-1,Q=V+E.length+1,Z=D.substring(G,Q);if(A.test(E));else if(">"!=Z[0]&&"<"!=Z[Z.length-1]&&(P.test(Z[0])||P.test(Z[Z.length-1])||B.test(Z[0])||B.test(Z[Z.length-1])||K.test(Z[0])||K.test(Z[Z.length-1])))continue;var ee=999999999;if(F&&F.length>0){var te,ie=w(F);try{for(ie.s();!(te=ie.n()).done;){var oe=te.value;-1!=W.indexOf(oe)&&W.indexOf(oe)+V<ee&&(ee=W.indexOf(oe)+V)}}catch(e){ie.e(e)}finally{ie.f()}if(O.length>0&&-1!=O.indexOf(ee))continue}var re='<a searchWord="'+E+'" style="text-decoration:none;padding-right:2px;color: #FC5531 !important;display: inline;"><span searchWord="'+E+'">'+E+'</span><span style="width:8px;height:8px;background-size: 8px 8px; background-repeat: no-repeat; background-image:url(http://csdn-market.oss-cn-beijing.aliyuncs.com/app/bdminiapp/mp-html-query-icon.png);background-position:right top;padding-right:10px;display: inline;" ></span></a>';D=D.substr(0,V)+re+D.substr(V+E.length),O.push(ee+re.length-E.length),e.$csdn.report(e.$reportEventList.blogDetailHightlightwordExpo,{},e);break}}}}}}catch(e){$.e(e)}finally{$.f()}e.result.content=D}a=!0}catch(e){console.log("处理高亮词结果：异常 e :",e)}-1!=e.result.content.search("mermaid")&&(e.result.content="<style>"+e.css+"</style>"+e.result.content.replace(/font-family:\s*&#34;(.*?)&#34;/g,"font-family:$1")),!e.dealFinishBlogContent&&a&&(e.dealFinishBlogContent=e.result.content)}e.postTime=e.timestampToTime(e.result.postTime),e.getRecommendBlog();var se={};se.name=e.result.title;var ne=getCurrentPages();if(ne.length>2){var ae=ne[ne.length-2].route;ae.indexOf("search/search")&&(se.source="搜索"),ae.indexOf("hot-list/hot-list")&&(se.source="热榜tab"),ae.indexOf("community/detail/deatil")&&(se.source="社区号")}else se.source="登录页";e.validUserLoginStatus(!1)?(se.user_name=getApp().globalData.username,se.is_login=!0):se.is_login=!1,e.$csdn.report(e.$reportEventList.mBlogDetail,se,e)})).catch((function(e){console.log("err========",e)}))},parseHtmlNotNormalCode:function(e){return e?(-1==e.indexOf("&")&&-1==e.indexOf("#")&&-1==e.indexOf("&̲")||(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&̲/g,"&")).replace(/&̲lt;/g,"<")).replace(/&̲gt;/g,">")).replace(/&̲#43;/g,"+")).replace(/&̲#61;/g,"=")).replace(/&lt;/g,"<")).replace(/&gt;/g,">")).replace(/&#43;/g,"+")).replace(/&#61;/g,"=")),e):""},parseNode2Html:function(e){try{if(!e||!e.name)return"";var t="<"+e.name+" ",i="",o="</"+e.name+">";if(e.attrs)for(var r=0,s=Object.keys(e.attrs);r<s.length;r++){var n=s[r];t+=n+'="'+e.attrs[n]+'" '}if(t+=">",e.children)if(e.children.length>0&&e.children[0].type&&"text"==e.children[0].type){var a,l=w(e.children);try{for(l.s();!(a=l.n()).done;){var m=a.value;i+=m.text?m.text:""}}catch(e){l.e(e)}finally{l.f()}}else{var d,c=w(e.children);try{for(c.s();!(d=c.n()).done;){var p=d.value;i+=this.parseNode2Html(p)}}catch(e){c.e(e)}finally{c.f()}}return t+i+o}catch(e){return console.log("parseNode2Html run err:",e.message),""}},html2Escape:function(e){return e.replace(/[<>&"]/g,(function(e){return{"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"}[e]}))},closeAllCommentListModal:function(){this.showCommentTextarea=!1,this.commentWritingTag=!1,this.replyInfo=null,this.getCommentList()},fansBottomShow:function(){var e,i,o,r;(!this.currentUserName||this.currentUserName&&this.currentUserName!=(null===(e=this.blogDetail)||void 0===e||null===(i=e.articleInfo)||void 0===i?void 0:i.username))&&(null===(o=this.blogDetail)||void 0===o||null===(r=o.articleCommonModule)||void 0===r?void 0:r.fansArticle)&&!this.isFollow&&0==this.isShowType&&(this.isShowType=2,this.articleHeight>t.upx2px(this.contentHeight)&&(this.contentTextStyle+="height:"+this.contentHeight+"rpx;overflow:hidden;",this.showFansBottomArea=!0))},columnBottomShow:function(){var e,t,i,o;console.log("columnBottomShow run ","blogDetail:",this.blogDetail,"isShowType:",this.isShowType,"showColumnBottomArea:",this.showColumnBottomArea),(null===(e=this.blogDetail)||void 0===e||null===(t=e.articleCommonModule)||void 0===t?void 0:t.payColumnArticle)&&!(null===(i=this.blogDetail)||void 0===i||null===(o=i.articleCommonModule)||void 0===o?void 0:o.payColumnCanRead)?(this.isShowType=1,this.showColumnBottomArea=!0):this.showColumnBottomArea=!1,console.log("columnBottomShow finish ","blogDetail:",this.blogDetail,"isShowType:",this.isShowType,"showColumnBottomArea:",this.showColumnBottomArea)},getCommentList:function(e){var i,o=this;i=null==e||""==e?{page:this.page,size:this.size}:{page:++this.page,size:this.size};var r={blogId:this.blogId};s.default.getCommentList({data:i,header:this.header,blogId:r}).then((function(i){if(console.log("getCommentList====="),console.log(i),null!=i&&200===i.code){o.commentCount=i.data.count;var r=i.data.list,s={},l="";if(r&&r.length>0){var m,d=w(r);try{for(d.s();!(m=d.n()).done;){var c=m.value;c.info&&c.info.content&&(c.info.newNickName=c.info.nickName?"<span>"+c.info.nickName+"</span>":c.info.userName,c.info.content="<span>"+c.info.content+"</span>",c.info.dealContent=(0,a.castHtmlUrl)(c.info.content),c.info.dealContent=(0,n.caseContentEmojiToImg)(c.info.dealContent)),c.info&&c.info.redEnvelopeInfo&&c.info.orderNo&&(c.info.miniRedPackInfo=JSON.parse(c.info.redEnvelopeInfo),s[""+c.info.orderNo]=c.info.commentId,l+=c.info.orderNo+",")}}catch(e){d.e(e)}finally{d.f()}}l&&(l=l.substr(0,l.length-1)),o.commentList=null==e?r:o.commentList.concat(r||[]),o.commentCount>2&&r&&r.length>=2?o.isShowMoreComment=!0:o.isShowMoreComment=!1,o.getLastRedpackReceivedStatus(l,s),o.$nextTick((function(){this.showCommentBlock=!0}))}else t.showToast({title:null==i||void 0===i.message||null===i.message||""===i.message?"网络波动，请重试":i.msg,duration:1500,icon:"none"})})).catch((function(e){console.log(e)}))},getLastRedpackReceivedStatus:function(e,t){var i=this;if(e){var o={needSource:1,orderNoList:e};this.validUserLoginStatus(!1)&&(o.username=getApp().globalData.username),p.default.batchQueryRedpackReceivedStatus({data:o,header:{}}).then((function(e){if(console.log("blogIndex batchQueryRedpackReceivedStatus=====",e),e&&(!e||200===e.code&&e.data&&e.data.records)){var o,r={},s=w(e.data.records);try{for(s.s();!(o=s.n()).done;){var n=o.value,a=t[n.orderNo];a?r[""+a]=n:console.log("blogIndex batchQueryRedpackReceivedStatus=====当前订单号无法匹配评论id，订单号："+n.orderNo," ， redpackBaseObj ： ",t)}}catch(e){s.e(e)}finally{s.f()}for(var l=0;l<i.commentList.length;l++){var m=i.commentList[l].info.commentId;if(r[m]){var d=i.commentList[l].info;d.redPackDetailInfo=r[m],i.$set(i.commentList[l],"info",d)}}i.$forceUpdate()}else{var c=e&&e.message?e.message:"网络波动，请重试！";i.$csdn.showToast(c)}})).catch((function(e){console.log(e)}))}},getMoreComment:function(){t.getSystemInfo({success:function(e){t.createSelectorQuery().selectAll(".evaluate").boundingClientRect((function(e){console.log(".evaluate0 .evaluate1 .evaluate2");var t=0;if(null!=e&&e.length>0){var i,o=0,r=w(e);try{for(r.s();!(i=r.n()).done;){var s=i.value;o<3&&(t+=s.height,o++)}}catch(e){r.e(e)}finally{r.f()}t+=30,this.Elementheight=t}})).exec()}}),this.getCommentList(2)},getAuthorInfo:function(){var e=this;if(this.username&&(!this.nickName||!this.avatarUrl)){var i={username:this.username};s.default.getAuthorInfo({data:i,header:{}}).then((function(i){null!=i&&200===i.code?(e.nickName=i.data.showName,e.avatarUrl=i.data.avatar,console.log("this.userAuthorInfo====="),console.log(i)):t.showToast({title:null==i||void 0===i.message||null===i.message||""===i.message?"网络波动，请重试":i.msg,duration:1500,icon:"none"})})).catch((function(e){console.log("err========"),console.log(e)}))}},replyComment:function(e){console.log("blog/index replyComment run =>",e),this.$csdn.report(this.$reportEventList.blogDetailClickReplyHotComment,{},this),this.validUserLoginStatus(!0,18,!0,this.$reportEventList.blogDetailClickReplyHotComment)&&e&&(this.replyInfo=e,this.showSendCommentTextareaModal())},showSendCommentTextareaModal:function(){console.log("blog/index showSendCommentTextareaModal - > ",this.$props),this.validUserLoginStatus()&&(this.showCommentTextarea=!0,this.showFloatWindow=!1,this.commentWritingTag=!0)},getBlogUserIsFollow:function(){var e=this;if(this.validUserLoginStatus(!1)){if(this.currentUserName){var i={username:this.currentUserName,follows:this.username};s.default.getBlogUserIsFollow({data:i,header:{}}).then((function(i){null!=i&&200===i.code?(1===i.data[e.username]&&(e.isFollow=!0,2==e.isShowType&&(e.contentTextStyle="")),e.isFollow||e.fansBottomShow()):t.showToast({title:null==i||void 0===i.msg||null===i.msg||""===i.msg?"网络波动，请重试":i.msg,duration:1500,icon:"none"})})).catch((function(e){console.log("err========"),console.log(e)}))}}else this.fansBottomShow()},getBlogUserFollow:function(){var e=this,i=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(this.validUserLoginStatus(!0,i?22:21,!0,i?this.$reportEventList.blogDetailFansBlogToFollow:this.$reportEventList.mFollowButtonClick)){var o={username:this.currentUserName,follow:this.username,source:"BLOG_DETAIL",sourceId:this.blogId,detailSourceName:this.result&&this.result.title?this.result.title:null},r={"Content-Type":"application/json"};s.default.getBlogUserFollow({data:o,header:r}).then((function(i){if(200===i.code){e.isFollow=!0;var o={id:e.blogId,name:e.result.title,platform:getApp().globalData.env};e.$csdn.report(e.$reportEventList.mFollowButtonClick,o,e),2==e.isShowType&&(t.showToast({icon:"none",duration:1500,title:"关注成功"}),e.showFansBottomArea=!1,e.contentTextStyle="")}else t.showToast({title:i.msg,duration:1500,icon:"none"})})).catch((function(e){console.log("err========"),console.log(e)}))}},commentListDoLike:function(e){if(console.log("commentListDoLike",e),e)for(var t=0;t<this.commentList.length;t++)if(console.log("blog -> comment-all -> doLike do splice :",e,t,this.commentList[t],this.commentList),this.commentList[t].info.commentId==e.commentId){this.$set(this.commentList[t],"info",e);var i={name:this.result.title,platform:getApp().globalData.env};return void this.$csdn.report(this.$reportEventList.mPraiseBlogComment,i,this)}},commentListDoUnLike:function(e){if(console.log("commentListDoUnLike",e),e)for(var t=0;t<this.commentList.length;t++)if(this.commentList[t].info.commentId==e.commentId)return void this.$set(this.commentList[t],"info",e)},blogCommentDigg:function(e){var i=this;if(console.log("blogCommentDigg:",e),this.validUserLoginStatus()){var o={articleId:this.blogId,commentId:e.commentId,platFrom:getApp().globalData.env,appName:c.PROJECT_NAME};console.log("blogUserFollowParam:",o);s.default.blogCommentDigg({data:o,header:{"Content-Type":"application/json"}}).then((function(o){if(null!=o&&200===o.code){e.digg+=1,e.diggArr.push(i.currentUserName);var r={name:i.result.title,platform:getApp().globalData.env};i.$csdn.report(i.$reportEventList.mPraiseBlogComment,r,i)}else t.showToast({title:null==o||void 0===o.message||null===o.message||""===o.message?"网络波动，请重试":o.message,duration:1500,icon:"none"})})).catch((function(e){console.log("err========"),console.log(e)}))}},blogCommentUnDigg:function(e){if(console.log("blogCommentUnDigg:",e),this.validUserLoginStatus()){var i={articleId:this.blogId,commentId:e.commentId,platFrom:getApp().globalData.env,appName:this.appName};console.log("blogUserFollowParam:",i);s.default.blogCommentUnDigg({data:i,header:{"Content-Type":"application/json"}}).then((function(i){null!=i&&200===i.code?(e.digg=e.digg>0?e.digg-1:0,e.diggArr=[]):t.showToast({title:null==i||void 0===i.message||null===i.message||""===i.message?"网络波动，请重试":i.message,duration:1500,icon:"none"})})).catch((function(e){console.log("err========"),console.log(e)}))}},backPage:function(){try{var e=getCurrentPages();(null==e?0:e.length>1?e.length-1:0)>0?t.navigateBack({delta:1}):t.switchTab({url:"/pages/hot-list/hot-list"})}catch(e){}},showDetail:function(e){var i;i=e.currentTarget.dataset.reportUrl;var o={recommendItemClickType:"blog"===e.currentTarget.dataset.reportItemType?1:"download"===e.currentTarget.dataset.reportItemType?3:2,url:e.currentTarget.dataset.reportUrl,bi_tracking_info:e.currentTarget.dataset.reportQuery,biTrackingInfoDest:i,dest:i};this.$csdn.report(this.$reportEventList.mRelatedRecommendationsClick,o,this),t.navigateTo({url:e.currentTarget.dataset.reportUrl})},ready:function(e){e&&e.height&&(this.articleHeight=e.height);var i=t.upx2px(this.contentHeight);e&&e.height&&e.height<i&&2===this.isShowType&&(this.contentTextStyle="",this.showFansBottomArea=!1),this.getBlogUserIsFollow()},jumpToHome:function(){this.$csdn.report(this.$reportEventList.blogDetailHomeClick,{},this),t.switchTab({url:"/pages/hot-list/hot-list"})}}};i.default=b}).call(this,o("543d").default)},c1ec:function(e,t,i){i.r(t);var o=i("61e0"),r=i.n(o);for(var s in o)"default"!==s&&function(e){i.d(t,e,(function(){return o[e]}))}(s);t.default=r.a},d3f6:function(e,t,i){var o=i("10d9");i.n(o).a},fcd5:function(e,t,i){var o=i("5ac7");i.n(o).a}},[["1b6f","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/blog/detail/detail.js");
 	
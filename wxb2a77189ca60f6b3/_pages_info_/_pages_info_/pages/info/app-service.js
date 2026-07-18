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
})(__WXML_GLOBAL__.ops_cached.$gwx4_1);return __WXML_GLOBAL__.ops_cached.$gwx4_1
}
function gz$gwx4_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_2)return __WXML_GLOBAL__.ops_cached.$gwx4_2
__WXML_GLOBAL__.ops_cached.$gwx4_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_2);return __WXML_GLOBAL__.ops_cached.$gwx4_2
}
function gz$gwx4_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_3)return __WXML_GLOBAL__.ops_cached.$gwx4_3
__WXML_GLOBAL__.ops_cached.$gwx4_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'baseInfoPage'])
Z([[7],[3,'isLoading']])
Z([3,'__l'])
Z([3,'7ce43886-1'])
Z([3,'cList'])
Z([[2,'==='],[[6],[[7],[3,'athleteData']],[3,'gameGroupId']],[1,'2']])
Z([3,'__e'])
Z([3,'cListItem'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'handleListClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'isEdit']])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[7],[3,'isNextShow']])
Z([[2,'!'],[[7],[3,'isEdit']]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_3);return __WXML_GLOBAL__.ops_cached.$gwx4_3
}
function gz$gwx4_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_4)return __WXML_GLOBAL__.ops_cached.$gwx4_4
__WXML_GLOBAL__.ops_cached.$gwx4_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_4);return __WXML_GLOBAL__.ops_cached.$gwx4_4
}
function gz$gwx4_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_5)return __WXML_GLOBAL__.ops_cached.$gwx4_5
__WXML_GLOBAL__.ops_cached.$gwx4_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_5);return __WXML_GLOBAL__.ops_cached.$gwx4_5
}
function gz$gwx4_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_6)return __WXML_GLOBAL__.ops_cached.$gwx4_6
__WXML_GLOBAL__.ops_cached.$gwx4_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_6);return __WXML_GLOBAL__.ops_cached.$gwx4_6
}
function gz$gwx4_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_7)return __WXML_GLOBAL__.ops_cached.$gwx4_7
__WXML_GLOBAL__.ops_cached.$gwx4_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_7);return __WXML_GLOBAL__.ops_cached.$gwx4_7
}
function gz$gwx4_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_8)return __WXML_GLOBAL__.ops_cached.$gwx4_8
__WXML_GLOBAL__.ops_cached.$gwx4_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'trainInfoPage'])
Z([[7],[3,'isLoading']])
Z([3,'__l'])
Z([3,'64d8d5e6-1'])
Z([3,'cList'])
Z([3,'__e'])
Z([3,'cListPicker'])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'bindEducationPickerChange']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'!'],[[7],[3,'isEdit']]])
Z([[7],[3,'educationLevelData']])
Z([3,'educationName'])
Z([3,'cListItem'])
Z([[7],[3,'isEdit']])
Z(z[12])
Z(z[5])
Z(z[5])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'showGradeTip']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'bindGradePickerChange']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'formData']],[3,'educationLevel']]],[[2,'!'],[[7],[3,'isEdit']]]])
Z([[7],[3,'gradeData']])
Z(z[11])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
Z(z[12])
})(__WXML_GLOBAL__.ops_cached.$gwx4_8);return __WXML_GLOBAL__.ops_cached.$gwx4_8
}
function gz$gwx4_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_9)return __WXML_GLOBAL__.ops_cached.$gwx4_9
__WXML_GLOBAL__.ops_cached.$gwx4_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'uploadPage'])
Z([[6],[[7],[3,'uploadInfoRequire']],[3,'photo']])
Z([3,'uploadBox'])
Z([[6],[[7],[3,'showFormData']],[3,'photo']])
Z([[2,'!'],[[6],[[7],[3,'showFormData']],[3,'photo']]])
Z([[6],[[7],[3,'uploadInfoRequire']],[3,'householdRegister']])
Z(z[2])
Z([[6],[[7],[3,'showFormData']],[3,'householdRegister']])
Z([[2,'!'],[[6],[[7],[3,'showFormData']],[3,'householdRegister']]])
Z([[6],[[7],[3,'uploadInfoRequire']],[3,'schoolRoll']])
Z(z[2])
Z([[6],[[7],[3,'showFormData']],[3,'schoolRoll']])
Z([[2,'!'],[[6],[[7],[3,'showFormData']],[3,'schoolRoll']]])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^upload']],[[4],[[5],[[4],[[5],[1,'myUpload']]]]]]]]])
Z([3,'avatar'])
Z([3,'593b3a8d-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_9);return __WXML_GLOBAL__.ops_cached.$gwx4_9
}
__WXML_GLOBAL__.ops_set.$gwx4=z;
__WXML_GLOBAL__.ops_init.$gwx4=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/info/authentication.wxml','./pages/info/base.skeleton.wxml','./pages/info/base.wxml','./pages/info/bind.wxml','./pages/info/reminder.wxml','./pages/info/success.wxml','./pages/info/train.skeleton.wxml','./pages/info/train.wxml','./pages/info/upload.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx4_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx4_3()
var oD=_n('view')
_rz(z,oD,'class',0,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
var cF=_mz(z,'base-skeleton',['bind:__l',2,'vueId',1],[],e,s,gg)
_(fE,cF)
}
else{fE.wxVkey=2
var cI=_n('view')
_rz(z,cI,'class',4,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,5,e,s,gg)){oJ.wxVkey=1
}
var lK=_mz(z,'view',['bindtap',6,'class',1,'data-event-opts',2],[],e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,9,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
_(cI,lK)
var tM=_mz(z,'view',['bindtap',10,'class',1,'data-event-opts',2],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,13,e,s,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
_(cI,tM)
oJ.wxXCkey=1
_(fE,cI)
var hG=_v()
_(fE,hG)
if(_oz(z,14,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(fE,oH)
if(_oz(z,15,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
}
fE.wxXCkey=1
fE.wxXCkey=3
_(r,oD)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx4_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx4_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx4_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx4_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx4_8()
var cT=_n('view')
_rz(z,cT,'class',0,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,1,e,s,gg)){hU.wxVkey=1
var oV=_mz(z,'train-skeleton',['bind:__l',2,'vueId',1],[],e,s,gg)
_(hU,oV)
}
else{hU.wxVkey=2
var oX=_n('view')
_rz(z,oX,'class',4,e,s,gg)
var o4=_mz(z,'picker',['bindchange',5,'class',1,'data-event-opts',2,'disabled',3,'range',4,'rangeKey',5],[],e,s,gg)
var x5=_n('view')
_rz(z,x5,'class',11,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,12,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(x5,f7)
if(_oz(z,13,e,s,gg)){f7.wxVkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
_(o4,x5)
_(oX,o4)
var c8=_mz(z,'picker',['bindchange',14,'bindtap',1,'data-event-opts',2,'disabled',3,'range',4],[],e,s,gg)
var h9=_n('view')
_rz(z,h9,'class',19,e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,20,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,21,e,s,gg)){cAB.wxVkey=1
}
o0.wxXCkey=1
cAB.wxXCkey=1
_(c8,h9)
_(oX,c8)
var lY=_v()
_(oX,lY)
if(_oz(z,22,e,s,gg)){lY.wxVkey=1
}
var aZ=_v()
_(oX,aZ)
if(_oz(z,23,e,s,gg)){aZ.wxVkey=1
}
var t1=_v()
_(oX,t1)
if(_oz(z,24,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(oX,e2)
if(_oz(z,25,e,s,gg)){e2.wxVkey=1
}
var b3=_v()
_(oX,b3)
if(_oz(z,26,e,s,gg)){b3.wxVkey=1
}
lY.wxXCkey=1
aZ.wxXCkey=1
t1.wxXCkey=1
e2.wxXCkey=1
b3.wxXCkey=1
_(hU,oX)
var cW=_v()
_(hU,cW)
if(_oz(z,27,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
}
hU.wxXCkey=1
hU.wxXCkey=3
_(r,cT)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx4_9()
var lCB=_n('view')
_rz(z,lCB,'class',0,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,1,e,s,gg)){aDB.wxVkey=1
var bGB=_n('view')
_rz(z,bGB,'class',2,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,3,e,s,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,4,e,s,gg)){xIB.wxVkey=1
}
oHB.wxXCkey=1
xIB.wxXCkey=1
_(aDB,bGB)
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,5,e,s,gg)){tEB.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',6,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,7,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,8,e,s,gg)){cLB.wxVkey=1
}
fKB.wxXCkey=1
cLB.wxXCkey=1
_(tEB,oJB)
}
var eFB=_v()
_(lCB,eFB)
if(_oz(z,9,e,s,gg)){eFB.wxVkey=1
var hMB=_n('view')
_rz(z,hMB,'class',10,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,11,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,12,e,s,gg)){cOB.wxVkey=1
}
oNB.wxXCkey=1
cOB.wxXCkey=1
_(eFB,hMB)
}
var oPB=_mz(z,'avatar',['bind:__l',13,'bind:upload',1,'class',2,'data-event-opts',3,'data-ref',4,'vueId',5],[],e,s,gg)
_(lCB,oPB)
aDB.wxXCkey=1
tEB.wxXCkey=1
eFB.wxXCkey=1
_(r,lCB)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/info/authentication.json'] = {"navigationBarTitleText":"身份验证","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/info/authentication.wxml'] = [$gwx4, './pages/info/authentication.wxml'];else __wxAppCode__['pages/info/authentication.wxml'] = $gwx4( './pages/info/authentication.wxml' );
		__wxAppCode__['pages/info/base.json'] = {"navigationBarTitleText":"基本信息","usingComponents":{"base-skeleton":"/pages/info/base.skeleton"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/info/base.wxml'] = [$gwx4, './pages/info/base.wxml'];else __wxAppCode__['pages/info/base.wxml'] = $gwx4( './pages/info/base.wxml' );
		__wxAppCode__['pages/info/base.skeleton.json'] = {"usingComponents":{},"component":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/info/base.skeleton.wxml'] = [$gwx4, './pages/info/base.skeleton.wxml'];else __wxAppCode__['pages/info/base.skeleton.wxml'] = $gwx4( './pages/info/base.skeleton.wxml' );
		__wxAppCode__['pages/info/bind.json'] = {"navigationBarTitleText":"身份绑定","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/info/bind.wxml'] = [$gwx4, './pages/info/bind.wxml'];else __wxAppCode__['pages/info/bind.wxml'] = $gwx4( './pages/info/bind.wxml' );
		__wxAppCode__['pages/info/reminder.json'] = {"navigationBarTitleText":"提示","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/info/reminder.wxml'] = [$gwx4, './pages/info/reminder.wxml'];else __wxAppCode__['pages/info/reminder.wxml'] = $gwx4( './pages/info/reminder.wxml' );
		__wxAppCode__['pages/info/success.json'] = {"navigationBarTitleText":"年度确认","usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/info/success.wxml'] = [$gwx4, './pages/info/success.wxml'];else __wxAppCode__['pages/info/success.wxml'] = $gwx4( './pages/info/success.wxml' );
		__wxAppCode__['pages/info/train.json'] = {"navigationBarTitleText":"训练信息","usingComponents":{"train-skeleton":"/pages/info/train.skeleton"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/info/train.wxml'] = [$gwx4, './pages/info/train.wxml'];else __wxAppCode__['pages/info/train.wxml'] = $gwx4( './pages/info/train.wxml' );
		__wxAppCode__['pages/info/train.skeleton.json'] = {"usingComponents":{},"component":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/info/train.skeleton.wxml'] = [$gwx4, './pages/info/train.skeleton.wxml'];else __wxAppCode__['pages/info/train.skeleton.wxml'] = $gwx4( './pages/info/train.skeleton.wxml' );
		__wxAppCode__['pages/info/upload.json'] = {"navigationBarTitleText":"资料上传","usingComponents":{"avatar":"/components/yq-avatar/yq-avatar"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/info/upload.wxml'] = [$gwx4, './pages/info/upload.wxml'];else __wxAppCode__['pages/info/upload.wxml'] = $gwx4( './pages/info/upload.wxml' );
	
	__wxRoute = 'pages/info/base.skeleton';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/info/base.skeleton.js';	define("pages/info/base.skeleton.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["pages/info/base.skeleton"],{"478b":function(n,t,e){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var u={};t.default=u},"5abf":function(n,t,e){"use strict";e.r(t);var u=e("f0d2"),f=e("aff6");for(var a in f)["default"].indexOf(a)<0&&function(n){e.d(t,n,(function(){return f[n]}))}(a);e("e987");var r,c=e("f0c5"),i=Object(c["a"])(f["default"],u["b"],u["c"],!1,null,null,null,!1,u["a"],r);t["default"]=i.exports},aff6:function(n,t,e){"use strict";e.r(t);var u=e("478b"),f=e.n(u);for(var a in u)["default"].indexOf(a)<0&&function(n){e.d(t,n,(function(){return u[n]}))}(a);t["default"]=f.a},d7b3:function(n,t,e){},e987:function(n,t,e){"use strict";var u=e("d7b3"),f=e.n(u);f.a},f0d2:function(n,t,e){"use strict";var u;e.d(t,"b",(function(){return f})),e.d(t,"c",(function(){return a})),e.d(t,"a",(function(){return u}));var f=function(){var n=this,t=n.$createElement;n._self._c},a=[]}}]);
;(global["webpackJsonp"] = global["webpackJsonp"] || []).push([
    'pages/info/base.skeleton-create-component',
    {
        'pages/info/base.skeleton-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('543d')['createComponent'](__webpack_require__("5abf"))
        })
    },
    [['pages/info/base.skeleton-create-component']]
]);
 
 			}); 	require("pages/info/base.skeleton.js");
 		__wxRoute = 'pages/info/train.skeleton';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/info/train.skeleton.js';	define("pages/info/train.skeleton.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["pages/info/train.skeleton"],{"0c64":function(n,t,e){},"15d8":function(n,t,e){"use strict";var u=e("0c64"),r=e.n(u);r.a},"3be1":function(n,t,e){"use strict";var u;e.d(t,"b",(function(){return r})),e.d(t,"c",(function(){return a})),e.d(t,"a",(function(){return u}));var r=function(){var n=this,t=n.$createElement;n._self._c},a=[]},6329:function(n,t,e){"use strict";e.r(t);var u=e("3be1"),r=e("a227");for(var a in r)["default"].indexOf(a)<0&&function(n){e.d(t,n,(function(){return r[n]}))}(a);e("15d8");var c,f=e("f0c5"),i=Object(f["a"])(r["default"],u["b"],u["c"],!1,null,null,null,!1,u["a"],c);t["default"]=i.exports},9462:function(n,t,e){"use strict";Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var u={};t.default=u},a227:function(n,t,e){"use strict";e.r(t);var u=e("9462"),r=e.n(u);for(var a in u)["default"].indexOf(a)<0&&function(n){e.d(t,n,(function(){return u[n]}))}(a);t["default"]=r.a}}]);
;(global["webpackJsonp"] = global["webpackJsonp"] || []).push([
    'pages/info/train.skeleton-create-component',
    {
        'pages/info/train.skeleton-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('543d')['createComponent'](__webpack_require__("6329"))
        })
    },
    [['pages/info/train.skeleton-create-component']]
]);
 
 			}); 	require("pages/info/train.skeleton.js");
 		__wxRoute = 'pages/info/bind';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/info/bind.js';	define("pages/info/bind.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["pages/info/bind"],{"0833":function(e,n,t){"use strict";t.r(n);var r=t("0e8d"),a=t("a555");for(var u in a)["default"].indexOf(u)<0&&function(e){t.d(n,e,(function(){return a[e]}))}(u);t("1394");var o,i=t("f0c5"),c=Object(i["a"])(a["default"],r["b"],r["c"],!1,null,null,null,!1,r["a"],o);n["default"]=c.exports},"0e8d":function(e,n,t){"use strict";var r;t.d(n,"b",(function(){return a})),t.d(n,"c",(function(){return u})),t.d(n,"a",(function(){return r}));var a=function(){var e=this,n=e.$createElement;e._self._c},u=[]},1394:function(e,n,t){"use strict";var r=t("e161"),a=t.n(r);a.a},"13f7":function(e,n,t){"use strict";(function(e){t("6cdc");r(t("66fd"));var n=r(t("0833"));function r(e){return e&&e.__esModule?e:{default:e}}e(n.default)}).call(this,t("543d")["createPage"])},8335:function(e,n,t){"use strict";(function(e){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var r=o(t("a34a")),a=t("72e7"),u=o(t("2a95"));function o(e){return e&&e.__esModule?e:{default:e}}function i(e,n,t,r,a,u,o){try{var i=e[u](o),c=i.value}catch(s){return void t(s)}i.done?n(c):Promise.resolve(c).then(r,a)}function c(e){return function(){var n=this,t=arguments;return new Promise((function(r,a){var u=e.apply(n,t);function o(e){i(u,r,a,o,c,"next",e)}function c(e){i(u,r,a,o,c,"throw",e)}o(void 0)}))}}var s={data:function(){return{formData:{idNumber:"",name:""},rules:{name:[{required:!0,message:"请输入姓名"}],idNumber:[{required:!0,message:"请输入身份证号码"}]}}},methods:{confirm:function(){var n=this,t=new u.default(this.rules);t.validate(this.formData,function(){var t=c(r.default.mark((function t(u){var o;return r.default.wrap((function(t){while(1)switch(t.prev=t.next){case 0:if(!u){t.next=3;break}return e.showToast({title:u[0].message,icon:"none"}),t.abrupt("return");case 3:return e.showLoading({title:"",mask:!0}),t.prev=4,t.next=7,(0,a.bindIdCard)(n.formData);case 7:o=t.sent,console.log(o),e.hideLoading(),e.showToast({title:"绑定成功",icon:"success"}),setTimeout((function(){e.redirectTo({url:"/pages/info/base"})}),1e3),t.next=18;break;case 14:t.prev=14,t.t0=t["catch"](4),"当前身份证对应的采集信息已被绑定"===t.t0.engine.response.msg&&(n.$store.commit("info/setSportsmanData",n.formData),e.redirectTo({url:"/pages/info/reminder"})),console.error(t.t0.engine.response.msg,"9000");case 18:case"end":return t.stop()}}),t,null,[[4,14]])})));return function(e){return t.apply(this,arguments)}}())}}};n.default=s}).call(this,t("543d")["default"])},a555:function(e,n,t){"use strict";t.r(n);var r=t("8335"),a=t.n(r);for(var u in r)["default"].indexOf(u)<0&&function(e){t.d(n,e,(function(){return r[e]}))}(u);n["default"]=a.a},e161:function(e,n,t){}},[["13f7","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/info/bind.js");
 		__wxRoute = 'pages/info/base';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/info/base.js';	define("pages/info/base.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["pages/info/base"],{"1fe8":function(t,e,n){"use strict";n.r(e);var a=n("a8f1"),r=n.n(a);for(var i in a)["default"].indexOf(i)<0&&function(t){n.d(e,t,(function(){return a[t]}))}(i);e["default"]=r.a},3665:function(t,e,n){"use strict";var a;n.d(e,"b",(function(){return r})),n.d(e,"c",(function(){return i})),n.d(e,"a",(function(){return a}));var r=function(){var t=this,e=t.$createElement;t._self._c},i=[]},"608e":function(t,e,n){"use strict";(function(t){n("6cdc");a(n("66fd"));var e=a(n("94c6"));function a(t){return t&&t.__esModule?t:{default:t}}t(e.default)}).call(this,n("543d")["createPage"])},"94c6":function(t,e,n){"use strict";n.r(e);var a=n("3665"),r=n("1fe8");for(var i in r)["default"].indexOf(i)<0&&function(t){n.d(e,t,(function(){return r[t]}))}(i);n("a4f4");var o,s=n("f0c5"),u=Object(s["a"])(r["default"],a["b"],a["c"],!1,null,null,null,!1,a["a"],o);e["default"]=u.exports},a4f4:function(t,e,n){"use strict";var a=n("c47d"),r=n.n(a);r.a},a8f1:function(t,e,n){"use strict";(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var a=s(n("a34a")),r=s(n("2a95")),i=s(n("2593")),o=n("93d6");function s(t){return t&&t.__esModule?t:{default:t}}function u(t,e,n,a,r,i,o){try{var s=t[i](o),u=s.value}catch(c){return void n(c)}s.done?e(u):Promise.resolve(u).then(a,r)}function c(t){return function(){var e=this,n=arguments;return new Promise((function(a,r){var i=t.apply(e,n);function o(t){u(i,a,r,o,s,"next",t)}function s(t){u(i,a,r,o,s,"throw",t)}o(void 0)}))}}var f=function(){n.e("pages/info/base.skeleton").then(function(){return resolve(n("5abf"))}.bind(null,n)).catch(n.oe)},l={components:{baseSkeleton:f},data:function(){return{isLoading:!0,userInfo:{},formData:{parentPhone:"",parent:""},isConfirm:!1,rules:{parent:[{required:!0,message:"请输入监护人姓名"},{max:50,message:"监护人姓名最多50个字"},{pattern:/^[A-Za-z\u4e00-\u9fa5]+$/,message:"姓名只支持汉字和字母"}],parentPhone:[{required:!0,message:"请输入监护人联系方式"},{pattern:/^[1][0-9]{10}$/,message:"请输入正确的手机号码"}]}}},computed:{athleteData:function(){return this.$store.state.info.athleteData},athleteUserData:function(){return this.$store.state.info.athleteUserData},isEdit:function(){return console.log("this.isConfirm",this.isConfirm),null===this.athleteData.status||"1"===this.athleteData.status||this.isConfirm},isNoAuth:function(){return this.userInfo.isBlackList||!this.userInfo.isSetGroup||!this.userInfo.isSetClub},isNextShow:function(){return this.isEdit&&!this.isNoAuth}},onLoad:function(t){var e=this;return c(a.default.mark((function n(){return a.default.wrap((function(n){while(1)switch(n.prev=n.next){case 0:return console.log(t,"option"),e.isConfirm=!1,"confirm"===t.type&&(e.isConfirm=!0),n.next=5,Promise.all([e.getDetail(t.type),e.getInfo()]);case 5:e.isLoading=!1;case 6:case"end":return n.stop()}}),n)})))()},methods:{getInfo:function(){var t=this;return c(a.default.mark((function e(){var n;return a.default.wrap((function(e){while(1)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,o.getBaseInfo)();case 3:n=e.sent,t.userInfo=n.data,console.log(n),t.isNoAuth&&t.showNoProjectTip(),e.next=11;break;case 9:e.prev=9,e.t0=e["catch"](0);case 11:case"end":return e.stop()}}),e,null,[[0,9]])})))()},getDetail:function(t){var e=this;return c(a.default.mark((function n(){return a.default.wrap((function(n){while(1)switch(n.prev=n.next){case 0:if(n.prev=0,"confirm"!==t){n.next=6;break}return n.next=4,e.$store.dispatch("info/athleteDetail2");case 4:n.next=8;break;case 6:return n.next=8,e.$store.dispatch("info/athleteDetail");case 8:e.formData=(0,i.default)(e.athleteUserData,["parentPhone","parent"]),n.next=13;break;case 11:n.prev=11,n.t0=n["catch"](0);case 13:case"end":return n.stop()}}),n,null,[[0,11]])})))()},handleListClick:function(){this.isNoAuth&&this.showNoProjectTip()},showNoProjectTip:function(){var e="";this.userInfo.isBlackList?e="您已被拉入黑名单，无法在小程序提交补充信息":this.userInfo.isSetGroup?this.userInfo.isSetClub||(e="未设置俱乐部名称，运动员无法在小程序提交补充信息"):e="未进行运动项目设置，运动员无法在小程序提交补充信息",t.showToast({title:e,icon:"none",duration:5e3})},preview:function(e){t.previewImage({current:e,urls:this.athleteData.clubQualification})},toTrain:function(){t.navigateTo({url:"/pages/info/train"})},nextStep:function(){var e=this,n=new r.default(this.rules);n.validate(this.formData,function(){var n=c(a.default.mark((function n(r){return a.default.wrap((function(n){while(1)switch(n.prev=n.next){case 0:if(!r){n.next=3;break}return t.showToast({title:r[0].message,icon:"none"}),n.abrupt("return");case 3:e.$store.commit("info/setUploadData",e.formData),t.redirectTo({url:"/pages/info/train?isConfirm="+e.isConfirm});case 5:case"end":return n.stop()}}),n)})));return function(t){return n.apply(this,arguments)}}())}}};e.default=l}).call(this,n("543d")["default"])},c47d:function(t,e,n){}},[["608e","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/info/base.js");
 		__wxRoute = 'pages/info/train';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/info/train.js';	define("pages/info/train.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["pages/info/train"],{1091:function(e,t,a){},"210e":function(e,t,a){"use strict";(function(e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=u(a("a34a")),r=u(a("2a95")),i=a("f60a"),o=u(a("2593"));function u(e){return e&&e.__esModule?e:{default:e}}function s(e,t,a,n,r,i,o){try{var u=e[i](o),s=u.value}catch(c){return void a(c)}u.done?t(s):Promise.resolve(s).then(n,r)}function c(e){return function(){var t=this,a=arguments;return new Promise((function(n,r){var i=e.apply(t,a);function o(e){s(i,n,r,o,u,"next",e)}function u(e){s(i,n,r,o,u,"throw",e)}o(void 0)}))}}var d=function(){a.e("pages/info/train.skeleton").then(function(){return resolve(a("6329"))}.bind(null,a)).catch(a.oe)},f={components:{trainSkeleton:d},data:function(){return{isLoading:!0,isConfirm:"false",formData:{educationLevel:"",grade:"",school:"",classNum:"",trainingAddr:"",coach:"",coachPhone:""},rules:{educationLevel:[{required:!0,message:"请选择教育阶段"}],grade:[{required:!0,message:"请选择年级"}],school:[{required:!0,message:"请输入就读学校"},{max:50,message:"就读学校最多50个字"}],classNum:[{required:!0,message:"请输入班级"},{max:50,message:"班级最多50个字"}],trainingAddr:[{required:!0,message:"请输入常年训练地址，没有则填无"},{max:50,message:"常年训练地址最多50个字"}],coach:[{required:!0,message:"请输入教练姓名，没有则填无"},{max:50,message:"教练姓名最多50个字"},{pattern:/^[A-Za-z\u4e00-\u9fa5]+$/,message:"姓名只支持汉字和字母"}],coachPhone:[{required:!0,message:"请输入联系电话，没有则填无"},{asyncValidator:function(e,t){return new Promise((function(e,a){"无"===t||/^[1][0-9]{10}$/.test(t)?e():a("请输入正确的手机号码")}))}}]},educationLevelData:[],gradeData:[]}},computed:{athleteData:function(){return this.$store.state.info.athleteData},athleteUserData:function(){return this.$store.state.info.athleteUserData},isEdit:function(){return null===this.athleteData.status||"1"===this.athleteData.status||"true"===this.isConfirm}},onLoad:function(e){var t=this;return c(n.default.mark((function a(){return n.default.wrap((function(a){while(1)switch(a.prev=a.next){case 0:return console.log(e,"option"),t.isConfirm=e.isConfirm,a.next=4,t.getDetail(e.isConfirm);case 4:return a.next=6,t.getEd();case 6:t.isLoading=!1;case 7:case"end":return a.stop()}}),a)})))()},methods:{getDetail:function(e){var t=this;return c(n.default.mark((function a(){return n.default.wrap((function(a){while(1)switch(a.prev=a.next){case 0:if(a.prev=0,"true"!==e){a.next=6;break}return a.next=4,t.$store.dispatch("info/athleteDetail2");case 4:a.next=8;break;case 6:return a.next=8,t.$store.dispatch("info/athleteDetail");case 8:t.formData=(0,o.default)(t.athleteUserData,["educationLevel","grade","school","classNum","trainingAddr","coach","coachPhone"]),a.next=13;break;case 11:a.prev=11,a.t0=a["catch"](0);case 13:case"end":return a.stop()}}),a,null,[[0,11]])})))()},getEd:function(){var e=this;return c(n.default.mark((function t(){var a;return n.default.wrap((function(t){while(1)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,(0,i.getEducationDict)();case 3:a=t.sent,e.educationLevelData=a.data,e.formData.educationLevel&&(e.gradeData=e.educationLevelData.find((function(t){return t.educationName===e.formData.educationLevel})).classNum),t.next=10;break;case 8:t.prev=8,t.t0=t["catch"](0);case 10:case"end":return t.stop()}}),t,null,[[0,8]])})))()},bindEducationPickerChange:function(e){this.formData.educationLevel=this.educationLevelData[e.detail.value].educationName,this.gradeData=this.educationLevelData[e.detail.value].classNum,this.formData.grade=""},bindGradePickerChange:function(e){this.formData.grade=this.gradeData[e.detail.value]},showGradeTip:function(t){!this.formData.educationLevel&&this.isEdit&&e.showToast({title:"请先选择教育阶段",icon:"none"})},nextStep:function(){var t=this,a=new r.default(this.rules);a.validate(this.formData,function(){var a=c(n.default.mark((function a(r){return n.default.wrap((function(a){while(1)switch(a.prev=a.next){case 0:if(!r){a.next=3;break}return e.showToast({title:r[0].message,icon:"none"}),a.abrupt("return");case 3:t.$store.commit("info/setUploadData",t.formData),e.redirectTo({url:"/pages/info/upload?isConfirm="+t.isConfirm});case 5:case"end":return a.stop()}}),a)})));return function(e){return a.apply(this,arguments)}}())}}};t.default=f}).call(this,a("543d")["default"])},"259b":function(e,t,a){"use strict";a.r(t);var n=a("da5a"),r=a("c636");for(var i in r)["default"].indexOf(i)<0&&function(e){a.d(t,e,(function(){return r[e]}))}(i);a("bb2a");var o,u=a("f0c5"),s=Object(u["a"])(r["default"],n["b"],n["c"],!1,null,null,null,!1,n["a"],o);t["default"]=s.exports},bb2a:function(e,t,a){"use strict";var n=a("1091"),r=a.n(n);r.a},c5aa:function(e,t,a){"use strict";(function(e){a("6cdc");n(a("66fd"));var t=n(a("259b"));function n(e){return e&&e.__esModule?e:{default:e}}e(t.default)}).call(this,a("543d")["createPage"])},c636:function(e,t,a){"use strict";a.r(t);var n=a("210e"),r=a.n(n);for(var i in n)["default"].indexOf(i)<0&&function(e){a.d(t,e,(function(){return n[e]}))}(i);t["default"]=r.a},da5a:function(e,t,a){"use strict";var n;a.d(t,"b",(function(){return r})),a.d(t,"c",(function(){return i})),a.d(t,"a",(function(){return n}));var r=function(){var e=this,t=e.$createElement;e._self._c},i=[]}},[["c5aa","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/info/train.js");
 		__wxRoute = 'pages/info/upload';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/info/upload.js';	define("pages/info/upload.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["pages/info/upload"],{6767:function(e,t,o){"use strict";o.r(t);var n=o("e85d"),r=o.n(n);for(var a in n)["default"].indexOf(a)<0&&function(e){o.d(t,e,(function(){return n[e]}))}(a);t["default"]=r.a},"6d99":function(e,t,o){"use strict";var n;o.d(t,"b",(function(){return r})),o.d(t,"c",(function(){return a})),o.d(t,"a",(function(){return n}));var r=function(){var e=this,t=e.$createElement;e._self._c},a=[]},"7f8a":function(e,t,o){"use strict";(function(e){o("6cdc");n(o("66fd"));var t=n(o("db66"));function n(e){return e&&e.__esModule?e:{default:e}}e(t.default)}).call(this,o("543d")["createPage"])},b09d:function(e,t,o){},db66:function(e,t,o){"use strict";o.r(t);var n=o("6d99"),r=o("6767");for(var a in r)["default"].indexOf(a)<0&&function(e){o.d(t,e,(function(){return r[e]}))}(a);o("e9bf");var s,i=o("f0c5"),u=Object(i["a"])(r["default"],n["b"],n["c"],!1,null,null,null,!1,n["a"],s);t["default"]=u.exports},e85d:function(e,t,o){"use strict";(function(e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=u(o("a34a")),r=o("a261"),a=u(o("2a95")),s=u(o("77c1")),i=u(o("2593"));function u(e){return e&&e.__esModule?e:{default:e}}function c(e,t){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),o.push.apply(o,n)}return o}function l(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{};t%2?c(Object(o),!0).forEach((function(t){f(e,t,o[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):c(Object(o)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))}))}return e}function f(e,t,o){return t in e?Object.defineProperty(e,t,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[t]=o,e}function d(e,t,o,n,r,a,s){try{var i=e[a](s),u=i.value}catch(c){return void o(c)}i.done?t(u):Promise.resolve(u).then(n,r)}function h(e){return function(){var t=this,o=arguments;return new Promise((function(n,r){var a=e.apply(t,o);function s(e){d(a,n,r,s,i,"next",e)}function i(e){d(a,n,r,s,i,"throw",e)}s(void 0)}))}}var p=function(){Promise.all([o.e("common/vendor"),o.e("components/yq-avatar/yq-avatar")]).then(function(){return resolve(o("c230"))}.bind(null,o)).catch(o.oe)},g={components:{avatar:p},data:function(){return{isConfirm:"false",formData:{photo:"",householdRegister:"",schoolRoll:""},showFormData:{photo:"",householdRegister:"",schoolRoll:""},rules:{photo:[{required:!0,message:"请上传一寸白底彩色近照"}],householdRegister:[{required:!0,message:"请上传户口本本人页"}],schoolRoll:[{required:!0,message:"请上传学籍证明"}]}}},computed:{uploadInfoRequire:function(){return this.$store.state.info.uploadInfoRequire},athleteUserData:function(){return this.$store.state.info.athleteUserData}},onLoad:function(e){console.log("option",e),this.isConfirm=e.isConfirm,this.formData=(0,i.default)(this.athleteUserData,["photo","householdRegister","schoolRoll"]),this.showFormData=(0,i.default)(this.athleteUserData,["photo","householdRegister","schoolRoll"]),console.log("首次-看看缓存图:",this.showFormData)},methods:{myUpload:function(t){var o=this;return h(n.default.mark((function a(){var s;return n.default.wrap((function(n){while(1)switch(n.prev=n.next){case 0:return console.log(t,"rsp"),n.prev=1,n.next=4,(0,r.uploadFile)(t.path);case 4:s=n.sent,o.formData[t.index]=s[0].url,o.showFormData[t.index]=t.path,console.log(o.formData,"上传成功后的回显"),console.log("上传成功-看看缓存图:",o.showFormData),n.next=15;break;case 11:n.prev=11,n.t0=n["catch"](1),console.error(n.t0),e.showToast({title:"上传失败",icon:"none"});case 15:case"end":return n.stop()}}),a,null,[[1,11]])})))()},uploadImage:function(e){var t={photo:{selWidth:"600upx",selHeight:"848upx",expWidth:"1400upx",expHeight:"1976upx"},householdRegister:{selWidth:"600upx",selHeight:"425upx",expWidth:"1400upx",expHeight:"990upx"},schoolRoll:{selWidth:"600upx",selHeight:"425upx",expWidth:"1400upx",expHeight:"990upx"}};this.$refs.avatar.fChooseImg(e,l({},t[e]))},confirm:function(){var t=this;console.log(this.formData);var o=(0,s.default)(this.rules,(function(e,o){return t.uploadInfoRequire[o]}));console.log("newRules",o);var r=new a.default(o);r.validate(this.formData,function(){var o=h(n.default.mark((function o(r){return n.default.wrap((function(o){while(1)switch(o.prev=o.next){case 0:if(!r){o.next=3;break}return e.showToast({title:r[0].message,icon:"none"}),o.abrupt("return");case 3:if(console.log("validation passed"),t.$store.commit("info/setUploadData",t.formData),e.showLoading({title:"上传中",mask:!0}),o.prev=6,"true"!==t.isConfirm){o.next=15;break}return o.next=10,t.$store.dispatch("info/updateAthlete2");case 10:e.hideLoading(),e.showToast({title:"上传成功",icon:"success"}),e.redirectTo({url:"/pages/info/success"}),o.next=20;break;case 15:return o.next=17,t.$store.dispatch("info/updateAthlete");case 17:e.hideLoading(),e.showToast({title:"上传成功",icon:"success"}),t.authNoty();case 20:o.next=25;break;case 22:o.prev=22,o.t0=o["catch"](6),e.hideLoading();case 25:case"end":return o.stop()}}),o,null,[[6,22]])})));return function(e){return o.apply(this,arguments)}}())},authNoty:function(){var t=["VMSM3rwW73TF5Zn-oLNzwOD7lC-VDTgz9zv_9RkVGss"];e.getSetting({withSubscriptions:!0,success:function(o){o.subscriptionsSetting.mainSwitch?e.showModal({title:"提示",content:"授权开通服务通知接收审核结果",showCancel:!0,success:function(o){o.confirm&&e.requestSubscribeMessage({tmplIds:t,success:function(e){console.log("订阅消息 成功 "),console.log(e)},fail:function(e){console.log("订阅消息 失败 "),console.log(e)},complete:function(){e.redirectTo({url:"/pages/audit/index"})}})}}):console.log("订阅消息未开启")},fail:function(e){console.log(e)}})}}};t.default=g}).call(this,o("543d")["default"])},e9bf:function(e,t,o){"use strict";var n=o("b09d"),r=o.n(n);r.a}},[["7f8a","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/info/upload.js");
 		__wxRoute = 'pages/info/success';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/info/success.js';	define("pages/info/success.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["pages/info/success"],{1351:function(n,t,e){"use strict";e.r(t);var c=e("6fc1"),u=e.n(c);for(var f in c)["default"].indexOf(f)<0&&function(n){e.d(t,n,(function(){return c[n]}))}(f);t["default"]=u.a},"48b7":function(n,t,e){"use strict";e.r(t);var c=e("c89f"),u=e("1351");for(var f in u)["default"].indexOf(f)<0&&function(n){e.d(t,n,(function(){return u[n]}))}(f);e("5c51");var r,a=e("f0c5"),i=Object(a["a"])(u["default"],c["b"],c["c"],!1,null,"6e10adff",null,!1,c["a"],r);t["default"]=i.exports},"4a6b":function(n,t,e){"use strict";(function(n){e("6cdc");c(e("66fd"));var t=c(e("48b7"));function c(n){return n&&n.__esModule?n:{default:n}}n(t.default)}).call(this,e("543d")["createPage"])},"4c28":function(n,t,e){},"5c51":function(n,t,e){"use strict";var c=e("4c28"),u=e.n(c);u.a},"6fc1":function(n,t,e){"use strict";(function(n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var e={data:function(){return{}},methods:{backHome:function(){n.redirectTo({url:"/pages/index/index"})}}};t.default=e}).call(this,e("543d")["default"])},c89f:function(n,t,e){"use strict";var c;e.d(t,"b",(function(){return u})),e.d(t,"c",(function(){return f})),e.d(t,"a",(function(){return c}));var u=function(){var n=this,t=n.$createElement;n._self._c},f=[]}},[["4a6b","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/info/success.js");
 		__wxRoute = 'pages/info/reminder';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/info/reminder.js';	define("pages/info/reminder.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["pages/info/reminder"],{1670:function(n,t,e){"use strict";var u;e.d(t,"b",(function(){return c})),e.d(t,"c",(function(){return a})),e.d(t,"a",(function(){return u}));var c=function(){var n=this,t=n.$createElement;n._self._c},a=[]},"4d8b":function(n,t,e){"use strict";e.r(t);var u=e("aa4c"),c=e.n(u);for(var a in u)["default"].indexOf(a)<0&&function(n){e.d(t,n,(function(){return u[n]}))}(a);t["default"]=c.a},"4e5a":function(n,t,e){"use strict";var u=e("606f"),c=e.n(u);c.a},"50b7":function(n,t,e){"use strict";(function(n){e("6cdc");u(e("66fd"));var t=u(e("819e"));function u(n){return n&&n.__esModule?n:{default:n}}n(t.default)}).call(this,e("543d")["createPage"])},"606f":function(n,t,e){},"819e":function(n,t,e){"use strict";e.r(t);var u=e("1670"),c=e("4d8b");for(var a in c)["default"].indexOf(a)<0&&function(n){e.d(t,n,(function(){return c[n]}))}(a);e("4e5a");var r,f=e("f0c5"),o=Object(f["a"])(c["default"],u["b"],u["c"],!1,null,"07cafc72",null,!1,u["a"],r);t["default"]=o.exports},aa4c:function(n,t,e){"use strict";(function(n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var e={data:function(){return{}},methods:{backHome:function(t){n.redirectTo({url:t})}}};t.default=e}).call(this,e("543d")["default"])}},[["50b7","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/info/reminder.js");
 		__wxRoute = 'pages/info/authentication';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/info/authentication.js';	define("pages/info/authentication.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["pages/info/authentication"],{"405b":function(t,e,n){"use strict";n.r(e);var i=n("f203"),a=n("a7c7");for(var o in a)["default"].indexOf(o)<0&&function(t){n.d(e,t,(function(){return a[t]}))}(o);n("7e2a");var r,s=n("f0c5"),u=Object(s["a"])(a["default"],i["b"],i["c"],!1,null,null,null,!1,i["a"],r);e["default"]=u.exports},"4aeb":function(t,e,n){},"4b4a":function(t,e,n){"use strict";(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var i=r(n("a34a")),a=n("72e7"),o=r(n("2a95"));function r(t){return t&&t.__esModule?t:{default:t}}function s(t,e,n,i,a,o,r){try{var s=t[o](r),u=s.value}catch(c){return void n(c)}s.done?e(u):Promise.resolve(u).then(i,a)}function u(t){return function(){var e=this,n=arguments;return new Promise((function(i,a){var o=t.apply(e,n);function r(t){s(o,i,a,r,u,"next",t)}function u(t){s(o,i,a,r,u,"throw",t)}r(void 0)}))}}var c={data:function(){return{showReminderTitle:!1,disable:"手机号已停用?",phoneLable:"手机号",formData:{phone:"",verificationCode:""},timerTitle:"获取验证码",Timer:null,canClick:!0,times:30,rules:{phone:[{required:!0,message:"手机号不能为空"}],verificationCode:[{required:!0,message:"请输入验证码"}]}}},computed:{sportsmanData:function(){return console.log(this.$store.state.info.sportsmanData,"this.$store.state.info.sportsmanData"),this.$store.state.info.sportsmanData}},onLoad:function(){this.getInfo()},methods:{countdown:function(){var e=this;if(this.formData.phone){if(this.canClick){this.canClick=!1,this.times=30;var n=this;this.Timer=setInterval((function(){e.times-=1,e.timerTitle=e.times+"秒后重试",0===n.times&&(clearInterval(n.Timer),n.timerTitle="重新获取",n.Timer=null,n.canClick=!0)}),1e3),(0,a.getVerificationCode)(this.$store.state.info.sportsmanData).then((function(e){200===e.code?t.showToast({title:"获取验证码成功",icon:"none",duration:1800}):t.showToast({title:"获取失败请稍后再试",icon:"none",duration:1800})}))}}else t.showToast({title:"手机号不能为空",icon:"none",duration:1500})},toCoach:function(t){console.log("00"),this.getInfo(t),"手机号已停用?"===t?(this.phoneLable="管理员手机号",this.disable="手机号可用?"):(this.phoneLable="手机号",this.disable="手机号已停用?")},confirm:function(){var e=this.$store.state.info.sportsmanData;e.verificationCode=this.formData.verificationCode;var n=new o.default(this.rules);n.validate(this.formData,function(){var n=u(i.default.mark((function n(o){return i.default.wrap((function(n){while(1)switch(n.prev=n.next){case 0:if(!o){n.next=3;break}return t.showToast({title:o[0].message,icon:"none"}),n.abrupt("return");case 3:t.showLoading({title:"",mask:!0}),(0,a.confirmChange)(e).then((function(e){t.hideLoading(),200===e.code&&(t.showToast({title:"绑定成功",icon:"success"}),setTimeout((function(){t.redirectTo({url:"/pages/info/base"})}),1e3))}));case 5:case"end":return n.stop()}}),n)})));return function(t){return n.apply(this,arguments)}}())},getInfo:function(e){var n=this;return u(i.default.mark((function o(){var r,s;return i.default.wrap((function(i){while(1)switch(i.prev=i.next){case 0:return t.showLoading({title:"",mask:!0}),r=n.$store.state.info.sportsmanData,r.isAdministrator=!1,n.showReminderTitle=!1,"手机号已停用?"===e&&(r.isAdministrator=!0,n.showReminderTitle=!0),i.next=7,(0,a.getChangeBindIdCard)(r);case 7:s=i.sent,n.formData.phone=s.data.phone,t.hideLoading();case 10:case"end":return i.stop()}}),o)})))()}}};e.default=c}).call(this,n("543d")["default"])},"7e2a":function(t,e,n){"use strict";var i=n("4aeb"),a=n.n(i);a.a},a7c7:function(t,e,n){"use strict";n.r(e);var i=n("4b4a"),a=n.n(i);for(var o in i)["default"].indexOf(o)<0&&function(t){n.d(e,t,(function(){return i[t]}))}(o);e["default"]=a.a},eb9a:function(t,e,n){"use strict";(function(t){n("6cdc");i(n("66fd"));var e=i(n("405b"));function i(t){return t&&t.__esModule?t:{default:t}}t(e.default)}).call(this,n("543d")["createPage"])},f203:function(t,e,n){"use strict";var i;n.d(e,"b",(function(){return a})),n.d(e,"c",(function(){return o})),n.d(e,"a",(function(){return i}));var a=function(){var t=this,e=t.$createElement;t._self._c},o=[]}},[["eb9a","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/info/authentication.js");
 	
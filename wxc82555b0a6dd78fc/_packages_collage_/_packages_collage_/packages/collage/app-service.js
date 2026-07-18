/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx31=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx31:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx31 || [];
function gz$gwx31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_1)return __WXML_GLOBAL__.ops_cached.$gwx31_1
__WXML_GLOBAL__.ops_cached.$gwx31_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx31_1);return __WXML_GLOBAL__.ops_cached.$gwx31_1
}
function gz$gwx31_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_2)return __WXML_GLOBAL__.ops_cached.$gwx31_2
__WXML_GLOBAL__.ops_cached.$gwx31_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appParameter']])
Z([[7],[3,'ariaLabel']])
Z([3,'onAgreePrivacyAuthorization'])
Z([3,'onChooseAvatar'])
Z([3,'onContact'])
Z([3,'onError'])
Z([3,'onGetPhoneNumber'])
Z([3,'onGetRealTimePhoneNumber'])
Z([3,'onGetUserInfo'])
Z([3,'onLaunchApp'])
Z([3,'onOpenSetting'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[1,''],[1,'onClick']])
Z([[7],[3,'businessId']])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'button']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'block',[[7],[3,'block']]],[[8],'round',[[7],[3,'round']]]],[[8],'plain',[[7],[3,'plain']]]],[[8],'square',[[7],[3,'square']]]],[[8],'loading',[[7],[3,'loading']]]],[[8],'disabled',[[7],[3,'disabled']]]],[[8],'hairline',[[7],[3,'hairline']]]],[[8],'unclickable',[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]]]]]]]],[3,' '],[[2,'?:'],[[7],[3,'hairline']],[1,'van-hairline--surround'],[1,'']]])
Z([[7],[3,'dataset']])
Z([[7],[3,'formType']])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[1,''],[1,'van-button--active hover-class']])
Z([[2,'||'],[[7],[3,'id']],[[7],[3,'buttonId']]])
Z([[7],[3,'lang']])
Z([[2,'?:'],[[2,'||'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'loading']]],[[2,'&&'],[[7],[3,'canIUseGetUserProfile']],[[2,'==='],[[7],[3,'openType']],[1,'getUserInfo']]]],[1,''],[[7],[3,'openType']]])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'customStyle',[[7],[3,'customStyle']]]]]])
Z([[7],[3,'loading']])
Z([[12],[[6],[[7],[3,'computed']],[3,'loadingColor']],[[5],[[9],[[9],[[8],'type',[[7],[3,'type']]],[[8],'color',[[7],[3,'color']]]],[[8],'plain',[[7],[3,'plain']]]]]])
Z([3,'loading-class'])
Z([[7],[3,'loadingSize']])
Z([[7],[3,'loadingType']])
Z([[7],[3,'loadingText']])
Z([1,true])
Z([[7],[3,'icon']])
Z([3,'van-button__icon'])
Z([[7],[3,'classPrefix']])
Z([3,'line-height: inherit;'])
Z(z[33])
Z([3,'1.2em'])
})(__WXML_GLOBAL__.ops_cached.$gwx31_2);return __WXML_GLOBAL__.ops_cached.$gwx31_2
}
function gz$gwx31_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_3)return __WXML_GLOBAL__.ops_cached.$gwx31_3
__WXML_GLOBAL__.ops_cached.$gwx31_3=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx31_3);return __WXML_GLOBAL__.ops_cached.$gwx31_3
}
function gz$gwx31_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_4)return __WXML_GLOBAL__.ops_cached.$gwx31_4
__WXML_GLOBAL__.ops_cached.$gwx31_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-count-down'])
Z([[7],[3,'useSlot']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx31_4);return __WXML_GLOBAL__.ops_cached.$gwx31_4
}
function gz$gwx31_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_5)return __WXML_GLOBAL__.ops_cached.$gwx31_5
__WXML_GLOBAL__.ops_cached.$gwx31_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'image']],[[8],'round',[[7],[3,'round']]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'width',[[7],[3,'width']]],[[8],'height',[[7],[3,'height']]]],[[8],'radius',[[7],[3,'radius']]]]]])
Z([[2,'!'],[[7],[3,'error']]])
Z([[2,'&&'],[[7],[3,'loading']],[[7],[3,'showLoading']]])
Z([3,'loading-class van-image__loading'])
Z([[7],[3,'useLoadingSlot']])
Z([3,'loading'])
Z([1,true])
Z([3,'van-image__loading-icon'])
Z([3,'photo'])
Z([[2,'&&'],[[7],[3,'error']],[[7],[3,'showError']]])
Z([3,'error-class van-image__error'])
Z([[7],[3,'useErrorSlot']])
Z([3,'error'])
Z(z[8])
Z([3,'van-image__error-icon'])
Z([3,'photo-fail'])
})(__WXML_GLOBAL__.ops_cached.$gwx31_5);return __WXML_GLOBAL__.ops_cached.$gwx31_5
}
function gz$gwx31_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_6)return __WXML_GLOBAL__.ops_cached.$gwx31_6
__WXML_GLOBAL__.ops_cached.$gwx31_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickOverlay'])
Z([3,'onClose'])
Z([3,'van-share-sheet'])
Z([[7],[3,'closeOnClickOverlay']])
Z([[7],[3,'duration']])
Z([[7],[3,'overlay']])
Z([[7],[3,'overlayStyle']])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'safeAreaInsetBottom']])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([3,'van-share-sheet__header'])
Z([3,'title'])
Z([[7],[3,'title']])
Z([3,'description'])
Z([[7],[3,'description']])
Z([[12],[[6],[[7],[3,'computed']],[3,'isMulti']],[[5],[[7],[3,'options']]]])
Z([[7],[3,'options']])
Z([3,'index'])
Z([3,'onSelect'])
Z([[7],[3,'item']])
Z([[2,'!=='],[[7],[3,'index']],[1,0]])
Z(z[8])
Z(z[20])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx31_6);return __WXML_GLOBAL__.ops_cached.$gwx31_6
}
function gz$gwx31_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_7)return __WXML_GLOBAL__.ops_cached.$gwx31_7
__WXML_GLOBAL__.ops_cached.$gwx31_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'options']])
Z([3,'index'])
Z([3,'onSelect'])
Z([3,'van-share-sheet__option'])
Z([[7],[3,'index']])
Z([3,'van-share-sheet__button'])
Z([[6],[[7],[3,'item']],[3,'openType']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[6],[[7],[3,'item']],[3,'description']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_7);return __WXML_GLOBAL__.ops_cached.$gwx31_7
}
function gz$gwx31_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_8)return __WXML_GLOBAL__.ops_cached.$gwx31_8
__WXML_GLOBAL__.ops_cached.$gwx31_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'scene']])
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z([3,'handleBtnClick'])
Z([3,'btn-class'])
Z(z[0])
Z([1,true])
Z(z[2])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx31_8);return __WXML_GLOBAL__.ops_cached.$gwx31_8
}
function gz$gwx31_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_9)return __WXML_GLOBAL__.ops_cached.$gwx31_9
__WXML_GLOBAL__.ops_cached.$gwx31_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-class'])
Z([[7],[3,'elementStyle']])
Z([[7],[3,'borderAfter']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_9);return __WXML_GLOBAL__.ops_cached.$gwx31_9
}
function gz$gwx31_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_10)return __WXML_GLOBAL__.ops_cached.$gwx31_10
__WXML_GLOBAL__.ops_cached.$gwx31_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'head']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_10);return __WXML_GLOBAL__.ops_cached.$gwx31_10
}
function gz$gwx31_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_11)return __WXML_GLOBAL__.ops_cached.$gwx31_11
__WXML_GLOBAL__.ops_cached.$gwx31_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'follow-popup'])
Z([[7],[3,'showPop']])
Z([[7],[3,'zIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_11);return __WXML_GLOBAL__.ops_cached.$gwx31_11
}
function gz$gwx31_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_12)return __WXML_GLOBAL__.ops_cached.$gwx31_12
__WXML_GLOBAL__.ops_cached.$gwx31_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'root custom-class'])
Z([3,'goods-wrap-detail'])
Z([3,'title-icon'])
Z([[6],[[7],[3,'goods']],[3,'skuStr']])
Z([[6],[[6],[[7],[3,'goods']],[3,'price']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx31_12);return __WXML_GLOBAL__.ops_cached.$gwx31_12
}
function gz$gwx31_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_13)return __WXML_GLOBAL__.ops_cached.$gwx31_13
__WXML_GLOBAL__.ops_cached.$gwx31_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'group'])
Z([[2,'!'],[[7],[3,'statusString']]])
Z([[7],[3,'showDay']])
Z([[6],[[7],[3,'participants']],[3,'length']])
Z([[7],[3,'participants']])
Z([[7],[3,'isGrouping']])
Z([3,'subDesc'])
Z([3,'btn'])
Z([[7],[3,'btns']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[7],[3,'businessModule']])
Z([[2,'==='],[[6],[[7],[3,'btn']],[3,'type']],[1,'INVITE']])
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z([3,'onGetUserInfo'])
Z([3,'handleClick'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'btn-wrap__top'],[1,'btn-wrap__bottom']])
Z([3,'INVITE'])
Z([1,true])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'btn']],[3,'type']],[1,'JOIN']],[[2,'==='],[[6],[[7],[3,'btn']],[3,'type']],[1,'REOPENING']]])
Z(z[14])
Z(z[15])
Z([[6],[[7],[3,'btn']],[3,'type']])
Z([[7],[3,'scene']])
Z([[7],[3,'subscribeScene']])
Z(z[17])
Z(z[14])
Z(z[15])
Z(z[21])
Z([3,'none'])
Z([[2,'==='],[[7],[3,'index']],[1,1]])
Z([3,'index'])
})(__WXML_GLOBAL__.ops_cached.$gwx31_13);return __WXML_GLOBAL__.ops_cached.$gwx31_13
}
function gz$gwx31_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_14)return __WXML_GLOBAL__.ops_cached.$gwx31_14
__WXML_GLOBAL__.ops_cached.$gwx31_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'recommendGoods']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_14);return __WXML_GLOBAL__.ops_cached.$gwx31_14
}
function gz$gwx31_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_15)return __WXML_GLOBAL__.ops_cached.$gwx31_15
__WXML_GLOBAL__.ops_cached.$gwx31_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onChange'])
Z([1,true])
Z([[7],[3,'time']])
Z(z[1])
Z([[2,'>'],[[6],[[7],[3,'timeData']],[3,'days']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx31_15);return __WXML_GLOBAL__.ops_cached.$gwx31_15
}
function gz$gwx31_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_16)return __WXML_GLOBAL__.ops_cached.$gwx31_16
__WXML_GLOBAL__.ops_cached.$gwx31_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx31_16);return __WXML_GLOBAL__.ops_cached.$gwx31_16
}
function gz$gwx31_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_17)return __WXML_GLOBAL__.ops_cached.$gwx31_17
__WXML_GLOBAL__.ops_cached.$gwx31_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'groupon-sku'])
Z([3,'general'])
Z([3,'groupon-sku-price'])
Z([3,'main-bg'])
Z(z[1])
Z([3,'groupon-sku-text'])
Z([3,'0.1'])
Z([[6],[[7],[3,'extraData']],[3,'skuCouponPrice']])
Z(z[3])
Z([3,'groupon-sku-coupon'])
})(__WXML_GLOBAL__.ops_cached.$gwx31_17);return __WXML_GLOBAL__.ops_cached.$gwx31_17
}
function gz$gwx31_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_18)return __WXML_GLOBAL__.ops_cached.$gwx31_18
__WXML_GLOBAL__.ops_cached.$gwx31_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([1,false])
Z([1,true])
Z([3,'padding: 0'])
Z([3,'avatar-list-wrap'])
Z([3,'item'])
Z([[7],[3,'head']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'head']])
Z([[2,'>'],[[6],[[7],[3,'groupInfo']],[3,'totalNum']],[1,5]])
Z(z[5])
Z([[7],[3,'foot']])
Z(z[7])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx31_18);return __WXML_GLOBAL__.ops_cached.$gwx31_18
}
function gz$gwx31_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_19)return __WXML_GLOBAL__.ops_cached.$gwx31_19
__WXML_GLOBAL__.ops_cached.$gwx31_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'btn'])
Z([[7],[3,'btns']])
Z([3,'type'])
Z([3,'ump-groupon'])
Z([[2,'==='],[[6],[[7],[3,'btn']],[3,'type']],[1,'invite']])
Z([[4],[[5],[1,'nicknameAndAvatar']]])
Z([3,'onGetUserInfo'])
Z([3,'handleClick'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'btn-wrap__top'],[1,'btn-wrap__bottom']])
Z([[6],[[7],[3,'btn']],[3,'type']])
Z([1,true])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'btn']],[3,'type']],[1,'join']],[[2,'==='],[[6],[[7],[3,'btn']],[3,'type']],[1,'reopening']]])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'together_group_purchase'])
Z([3,'groupon'])
Z(z[0])
Z([[2,'==='],[[6],[[7],[3,'btn']],[3,'type']],[1,'joinOther']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b11-0']])
Z(z[8])
Z([[7],[3,'rmId']])
Z(z[11])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'none'])
Z([[2,'==='],[[7],[3,'index']],[1,1]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx31_19);return __WXML_GLOBAL__.ops_cached.$gwx31_19
}
function gz$gwx31_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_20)return __WXML_GLOBAL__.ops_cached.$gwx31_20
__WXML_GLOBAL__.ops_cached.$gwx31_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showFission']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_20);return __WXML_GLOBAL__.ops_cached.$gwx31_20
}
function gz$gwx31_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_21)return __WXML_GLOBAL__.ops_cached.$gwx31_21
__WXML_GLOBAL__.ops_cached.$gwx31_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'group'])
Z([[7],[3,'ongoingGroup']])
Z([3,'group.groupAlias'])
Z([3,'groupon-going-item'])
Z([3,'groupon-going-item-countdown'])
Z([3,'14'])
Z([[2,'*'],[[6],[[7],[3,'group']],[3,'remainTime']],[1,1000]])
Z([3,'handleClick'])
Z([3,'groupon-going-item__button'])
Z([[6],[[7],[3,'group']],[3,'groupAlias']])
Z([3,'joinOther'])
Z([3,'together_group_purchase'])
Z([3,'groupon'])
})(__WXML_GLOBAL__.ops_cached.$gwx31_21);return __WXML_GLOBAL__.ops_cached.$gwx31_21
}
function gz$gwx31_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_22)return __WXML_GLOBAL__.ops_cached.$gwx31_22
__WXML_GLOBAL__.ops_cached.$gwx31_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'good-box'])
Z([3,'goods-wrap'])
Z([3,'none'])
Z([[7],[3,'url']])
Z([3,'goods-wrap__img'])
Z([3,'contain'])
Z([3,'120'])
Z([[6],[[7],[3,'goods']],[3,'picture']])
Z(z[6])
Z([3,'goods-wrap__detail'])
Z([3,'shop-tags'])
Z([[7],[3,'showBrandTag']])
Z([[7],[3,'showOfficialTag']])
Z([[7],[3,'oldShopTagImg']])
Z([[6],[[7],[3,'goods']],[3,'tagList']])
Z([3,'detail-price__current-price'])
Z([[2,'&&'],[[6],[[7],[3,'showPrice']],[1,1]],[[2,'!=='],[[6],[[7],[3,'showPrice']],[1,1]],[1,'起']]])
Z([[2,'==='],[[6],[[7],[3,'showPrice']],[[2,'-'],[[6],[[7],[3,'showPrice']],[3,'length']],[1,1]]],[1,'起']])
Z([[7],[3,'showGroupBargin']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_22);return __WXML_GLOBAL__.ops_cached.$gwx31_22
}
function gz$gwx31_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_23)return __WXML_GLOBAL__.ops_cached.$gwx31_23
__WXML_GLOBAL__.ops_cached.$gwx31_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'position: relative'])
Z([[7],[3,'ready']])
Z([3,'container'])
Z([[7],[3,'topBarStyle']])
Z([[2,'!=='],[[7],[3,'from']],[1,'pay']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b11-0']])
Z([[7],[3,'rmId']])
Z([[2,'!'],[[6],[[7],[3,'groupInfo']],[3,'isJoinedGroup']]])
Z(z[5])
Z([[7],[3,'goods']])
Z(z[6])
Z(z[7])
Z([3,'margin: 0 16px;transform: scaleY(.5);'])
Z(z[5])
Z(z[6])
Z([[7],[3,'curComps']])
Z([[2,'==='],[[7],[3,'item']],[1,'status-title']])
Z(z[5])
Z(z[6])
Z([[2,'==='],[[7],[3,'item']],[1,'btns-wrap']])
Z(z[5])
Z(z[6])
Z([[2,'==='],[[7],[3,'item']],[1,'avatar-wrap']])
Z(z[5])
Z(z[6])
Z(z[12])
Z(z[5])
Z(z[6])
Z(z[5])
Z(z[6])
Z(z[5])
Z(z[6])
Z([[2,'==='],[[7],[3,'from']],[1,'pay']])
Z(z[5])
Z(z[6])
Z([3,'van-dialog'])
Z(z[5])
Z(z[6])
Z([1,false])
Z([[7],[3,'shareQuery']])
Z(z[5])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx31_23);return __WXML_GLOBAL__.ops_cached.$gwx31_23
}
function gz$gwx31_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_24)return __WXML_GLOBAL__.ops_cached.$gwx31_24
__WXML_GLOBAL__.ops_cached.$gwx31_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSkuModal']])
Z([3,'onBuy'])
Z([3,'onSkuClose'])
Z([3,'onSkuSelected'])
Z([3,'确认'])
Z([3,'groupon-sku'])
Z([[7],[3,'extraData']])
Z([3,'a'])
Z([[7],[3,'goods']])
Z([[6],[[7],[3,'sku']],[3,'quota']])
Z([[6],[[7],[3,'sku']],[3,'quotaUsed']])
Z(z[0])
Z([1,false])
Z([[7],[3,'sku']])
Z([[6],[[7],[3,'sku']],[3,'startSaleNum']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_24);return __WXML_GLOBAL__.ops_cached.$gwx31_24
}
function gz$gwx31_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_25)return __WXML_GLOBAL__.ops_cached.$gwx31_25
__WXML_GLOBAL__.ops_cached.$gwx31_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'enable']])
Z([3,'togglePopup'])
Z([3,'base-cell'])
Z([1,true])
Z(z[1])
Z(z[3])
Z([3,'header-popup'])
Z([3,'bottom'])
Z([[7],[3,'showPopup']])
Z([1,200])
Z([3,'rule-container'])
Z([3,'rule-info'])
Z([3,'rule-info__icon'])
Z([3,'https://img01.yzcdn.cn/upload_files/2021/07/05/FmWbpNf6-BMTZH8jzPGt_qEtst4a.png'])
Z([3,'18'])
Z(z[12])
Z([3,'https://img01.yzcdn.cn/upload_files/2021/07/05/Fuxmbpv72vNNOfPCmJO2Ni2HHY2r.png'])
Z(z[14])
Z(z[1])
Z([3,'rule-btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx31_25);return __WXML_GLOBAL__.ops_cached.$gwx31_25
}
function gz$gwx31_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_26)return __WXML_GLOBAL__.ops_cached.$gwx31_26
__WXML_GLOBAL__.ops_cached.$gwx31_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'isMemberCard']],[[2,'!'],[[6],[[7],[3,'groupInfo']],[3,'isJoinedGroup']]]])
Z([3,'rights'])
Z([[2,'>'],[[6],[[7],[3,'rights']],[3,'length']],[1,1]])
Z([3,'margin: 20px 16px 0 16px;transform: scaleY(.5);'])
})(__WXML_GLOBAL__.ops_cached.$gwx31_26);return __WXML_GLOBAL__.ops_cached.$gwx31_26
}
function gz$gwx31_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_27)return __WXML_GLOBAL__.ops_cached.$gwx31_27
__WXML_GLOBAL__.ops_cached.$gwx31_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'groupInfo']],[3,'orderNo']],[[6],[[7],[3,'groupInfo']],[3,'isJoinedGroup']]])
Z([3,'click'])
Z([3,'base-cell'])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx31_27);return __WXML_GLOBAL__.ops_cached.$gwx31_27
}
function gz$gwx31_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_28)return __WXML_GLOBAL__.ops_cached.$gwx31_28
__WXML_GLOBAL__.ops_cached.$gwx31_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'ready']],[[2,'>'],[[6],[[7],[3,'recommendGoods']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx31_28);return __WXML_GLOBAL__.ops_cached.$gwx31_28
}
function gz$gwx31_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_29)return __WXML_GLOBAL__.ops_cached.$gwx31_29
__WXML_GLOBAL__.ops_cached.$gwx31_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'togglePopup'])
Z([3,'base-cell'])
Z([1,true])
Z(z[0])
Z(z[2])
Z([3,'rule-popup'])
Z([3,'bottom'])
Z([[7],[3,'popShow']])
Z([1,200])
Z([3,'rule-container'])
Z([[7],[3,'qaContent']])
Z(z[0])
Z([3,'rule-btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx31_29);return __WXML_GLOBAL__.ops_cached.$gwx31_29
}
function gz$gwx31_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_30)return __WXML_GLOBAL__.ops_cached.$gwx31_30
__WXML_GLOBAL__.ops_cached.$gwx31_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeInvitePostModal'])
Z([3,'share-popup'])
Z([[7],[3,'isShowInvitePost']])
Z([1,200])
Z([[2,'!'],[[7],[3,'isMemberCard']]])
Z(z[0])
Z([3,'share-popup-close'])
Z([3,'close'])
Z([[7],[3,'isMemberCard']])
Z([3,'clickSaveImage'])
Z([3,'share-btn'])
Z([3,'danger'])
Z([1,true])
Z([3,'onClose'])
Z([3,'onSelect'])
Z([[7],[3,'actions']])
Z([[7],[3,'showInvitePopup']])
Z(z[3])
Z([3,'description'])
Z([3,'description-countdown-text'])
Z([3,'16'])
Z([[2,'*'],[[6],[[7],[3,'groupInfo']],[3,'remindTime']],[1,1000]])
})(__WXML_GLOBAL__.ops_cached.$gwx31_30);return __WXML_GLOBAL__.ops_cached.$gwx31_30
}
function gz$gwx31_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_31)return __WXML_GLOBAL__.ops_cached.$gwx31_31
__WXML_GLOBAL__.ops_cached.$gwx31_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'isOngoing']],[[2,'!'],[[6],[[7],[3,'groupInfo']],[3,'isJoinedGroup']]]])
Z([3,'status-buy-countdown'])
Z([3,'18'])
Z([[2,'*'],[[6],[[7],[3,'groupInfo']],[3,'remindTime']],[1,1000]])
Z([[2,'&&'],[[7],[3,'isOngoing']],[[6],[[7],[3,'groupInfo']],[3,'isJoinedGroup']]])
Z([3,'status-countdown-text'])
Z([3,'16'])
Z(z[3])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx31_31);return __WXML_GLOBAL__.ops_cached.$gwx31_31
}
function gz$gwx31_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_32)return __WXML_GLOBAL__.ops_cached.$gwx31_32
__WXML_GLOBAL__.ops_cached.$gwx31_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isChannels']]])
Z([3,'trade-carousel__swipe'])
Z([3,'tradeRecord'])
Z([[7],[3,'tradeRecords']])
Z([3,'payTime'])
Z([[2,'||'],[[6],[[7],[3,'tradeRecord']],[3,'showEnter']],[[6],[[7],[3,'tradeRecord']],[3,'showLeave']]])
Z([[2,'||'],[[2,'!'],[[7],[3,'tradeRecords']]],[[2,'==='],[[6],[[7],[3,'tradeRecords']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx31_32);return __WXML_GLOBAL__.ops_cached.$gwx31_32
}
function gz$gwx31_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_33)return __WXML_GLOBAL__.ops_cached.$gwx31_33
__WXML_GLOBAL__.ops_cached.$gwx31_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([3,'r-c KOrgrT'])
Z([3,'r-undefined'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b11-1']]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b11-1'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b11-0']]])
Z(z[6])
Z(z[7])
Z([3,'b11-0'])
Z(z[9])
Z(z[6])
Z(z[7])
Z(z[12])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b11-2']]])
Z(z[6])
Z(z[7])
Z([3,'b11-2'])
Z(z[6])
Z([3,'van-toast'])
Z([1,true])
Z(z[6])
Z([3,'van-dialog'])
Z(z[23])
Z(z[6])
Z(z[22])
Z(z[6])
Z(z[25])
})(__WXML_GLOBAL__.ops_cached.$gwx31_33);return __WXML_GLOBAL__.ops_cached.$gwx31_33
}
function gz$gwx31_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_34)return __WXML_GLOBAL__.ops_cached.$gwx31_34
__WXML_GLOBAL__.ops_cached.$gwx31_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'pageUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_34);return __WXML_GLOBAL__.ops_cached.$gwx31_34
}
function gz$gwx31_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_35)return __WXML_GLOBAL__.ops_cached.$gwx31_35
__WXML_GLOBAL__.ops_cached.$gwx31_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-popup'])
Z([[7],[3,'isShowInvitePost']])
Z([3,'closeInvitePostModal'])
Z([3,'share-popup-close'])
Z([3,'close'])
Z([3,'close-icon'])
Z([[7],[3,'showPopup']])
Z([1,99])
})(__WXML_GLOBAL__.ops_cached.$gwx31_35);return __WXML_GLOBAL__.ops_cached.$gwx31_35
}
function gz$gwx31_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_36)return __WXML_GLOBAL__.ops_cached.$gwx31_36
__WXML_GLOBAL__.ops_cached.$gwx31_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lottery-sku'])
Z([3,'general'])
Z([3,'lottery-sku-price'])
Z([3,'main-bg'])
Z(z[1])
Z([3,'lottery-sku-text'])
Z([3,'0.1'])
})(__WXML_GLOBAL__.ops_cached.$gwx31_36);return __WXML_GLOBAL__.ops_cached.$gwx31_36
}
function gz$gwx31_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_37)return __WXML_GLOBAL__.ops_cached.$gwx31_37
__WXML_GLOBAL__.ops_cached.$gwx31_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'showRules']],[1,'no-scroll'],[1,'']])
Z([[7],[3,'activityCountdown']])
Z([[7],[3,'goods']])
Z([[2,'==='],[[7],[3,'status']],[1,2]])
Z([3,'toggleRulesVisible'])
Z([1,false])
Z([3,'collage-tips'])
Z([1,true])
Z([3,'handleClick'])
Z([3,'onGetUserInfo'])
Z([[7],[3,'operationBtns']])
Z([3,'lucky_draw_group'])
Z([[7],[3,'collageTitle']])
Z([[7],[3,'groupCountdown']])
Z([[2,'==='],[[7],[3,'status']],[1,0]])
Z([[7],[3,'isJoinedGroup']])
Z([[7],[3,'grouponTip']])
Z([[7],[3,'participants']])
Z([[6],[[7],[3,'groupItem']],[3,'remainNum']])
Z([3,'free_lottery'])
Z([[7],[3,'statusString']])
Z([[7],[3,'advertTip']])
Z([3,'lottery'])
Z([[7],[3,'recommendGoods']])
Z([3,'onBuy'])
Z([3,'handleSkuClose'])
Z([3,'确认'])
Z([[7],[3,'extraData']])
Z([3,'f'])
Z(z[2])
Z(z[7])
Z([[7],[3,'isPriceCalendar']])
Z([[7],[3,'isVirtualTicket']])
Z([[7],[3,'priceCalendarData']])
Z([1,1])
Z([1,0])
Z(z[7])
Z([[7],[3,'showSkuModal']])
Z(z[5])
Z([[7],[3,'sku']])
Z([3,'toggleLotteryVisible'])
Z([3,'true'])
Z([a,[3,'detail-popup lottery-guide '],[[2,'?:'],[[2,'!'],[[7],[3,'lotteryVisible']]],[1,'popup-hide'],[1,'']]])
Z([3,'content'])
Z([3,'close'])
Z([3,'showResult'])
Z([3,'lottery-guide__btn'])
Z([3,'none'])
Z(z[11])
Z([3,'van-toast'])
Z([3,'rules-popup'])
Z([3,'bottom'])
Z(z[7])
Z([[7],[3,'showRules']])
Z([3,'rules'])
Z([3,'rules-detail'])
Z([[6],[[7],[3,'activity']],[3,'goodsNum']])
Z([[7],[3,'couponName']])
Z([[6],[[7],[3,'activity']],[3,'couponNum']])
Z(z[57])
Z([3,'customerService'])
Z([3,'contact'])
Z([[7],[3,'phone']])
Z([3,'togglePopupShow'])
Z(z[2])
Z([[7],[3,'pageQuery']])
Z([3,'packages/collage/lottery/detail/index'])
Z([[7],[3,'shopLogo']])
Z([[7],[3,'shopName']])
Z([[7],[3,'showInvitePopup']])
Z([[6],[[7],[3,'activity']],[3,'activityAlias']])
Z([[7],[3,'userInfo']])
Z([3,'toggleFollowPopupShow'])
Z([3,'成为粉丝'])
Z([[7],[3,'followExtraData']])
Z([[7],[3,'showFollowPopup']])
Z([3,'成为店铺粉丝才能参与抽奖'])
})(__WXML_GLOBAL__.ops_cached.$gwx31_37);return __WXML_GLOBAL__.ops_cached.$gwx31_37
}
function gz$gwx31_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_38)return __WXML_GLOBAL__.ops_cached.$gwx31_38
__WXML_GLOBAL__.ops_cached.$gwx31_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'result-header'])
Z([[7],[3,'goods']])
Z([3,'result-goods-wrap'])
Z([[7],[3,'title']])
Z([[7],[3,'hasMore']])
Z([[7],[3,'recommendGoods']])
Z([3,'onClose'])
Z([3,'true'])
Z([3,'coupon'])
Z([[7],[3,'showCoupon']])
Z(z[6])
Z([3,'coupon__icon--close'])
Z([3,'close'])
})(__WXML_GLOBAL__.ops_cached.$gwx31_38);return __WXML_GLOBAL__.ops_cached.$gwx31_38
}
function gz$gwx31_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_39)return __WXML_GLOBAL__.ops_cached.$gwx31_39
__WXML_GLOBAL__.ops_cached.$gwx31_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'setHeight',[[8],'en',[1,'getHeight']]])
Z([[7],[3,'navigationBarConfigData']])
Z([[7],[3,'openCustomNav']])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_39);return __WXML_GLOBAL__.ops_cached.$gwx31_39
}
__WXML_GLOBAL__.ops_set.$gwx31=z;
__WXML_GLOBAL__.ops_init.$gwx31=true;
var nv_require=function(){var nnm={"p_./packages/collage/@vant/weapp/dist/button/index.wxs":np_0,"p_./packages/collage/@vant/weapp/dist/cell/index.wxs":np_1,"p_./packages/collage/@vant/weapp/dist/image/index.wxs":np_2,"p_./packages/collage/@vant/weapp/dist/share-sheet/index.wxs":np_3,"p_./packages/collage/@vant/weapp/dist/share-sheet/options.wxs":np_4,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/collage/@vant/weapp/dist/action-sheet/index.wxml']={};
f_['./packages/collage/@vant/weapp/dist/action-sheet/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/collage/@vant/weapp/dist/action-sheet/index.wxml']['utils']();

f_['./packages/collage/@vant/weapp/dist/button/index.wxml']={};
f_['./packages/collage/@vant/weapp/dist/button/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/collage/@vant/weapp/dist/button/index.wxml']['utils']();
f_['./packages/collage/@vant/weapp/dist/button/index.wxml']['computed'] =f_['./packages/collage/@vant/weapp/dist/button/index.wxs'] || nv_require("p_./packages/collage/@vant/weapp/dist/button/index.wxs");
f_['./packages/collage/@vant/weapp/dist/button/index.wxml']['computed']();

f_['./packages/collage/@vant/weapp/dist/button/index.wxs'] = nv_require("p_./packages/collage/@vant/weapp/dist/button/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){if (!nv_data.nv_color){return(nv_data.nv_customStyle)};var nv_properties = ({nv_color:nv_data.nv_plain ? nv_data.nv_color:'#fff',nv_background:nv_data.nv_plain ? null:nv_data.nv_color,});if (nv_data.nv_color.nv_indexOf('gradient') !== -1){nv_properties.nv_border = 0} else {nv_properties[("nv_"+'border-color')] = nv_data.nv_color};return(nv_style([nv_properties,nv_data.nv_customStyle]))};function nv_loadingColor(nv_data){if (nv_data.nv_plain){return(nv_data.nv_color ? nv_data.nv_color:'#c9c9c9')};if (nv_data.nv_type === 'default'){return('#c9c9c9')};return('#fff')};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_loadingColor:nv_loadingColor,});return nv_module.nv_exports;}

f_['./packages/collage/@vant/weapp/dist/cell/index.wxml']={};
f_['./packages/collage/@vant/weapp/dist/cell/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/collage/@vant/weapp/dist/cell/index.wxml']['utils']();
f_['./packages/collage/@vant/weapp/dist/cell/index.wxml']['computed'] =f_['./packages/collage/@vant/weapp/dist/cell/index.wxs'] || nv_require("p_./packages/collage/@vant/weapp/dist/cell/index.wxs");
f_['./packages/collage/@vant/weapp/dist/cell/index.wxml']['computed']();

f_['./packages/collage/@vant/weapp/dist/cell/index.wxs'] = nv_require("p_./packages/collage/@vant/weapp/dist/cell/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_titleStyle(nv_data){return(nv_style([({'nv_max-width':nv_addUnit(nv_data.nv_titleWidth),'nv_min-width':nv_addUnit(nv_data.nv_titleWidth),}),nv_data.nv_titleStyle]))};nv_module.nv_exports = ({nv_titleStyle:nv_titleStyle,});return nv_module.nv_exports;}

f_['./packages/collage/@vant/weapp/dist/image/index.wxml']={};
f_['./packages/collage/@vant/weapp/dist/image/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/collage/@vant/weapp/dist/image/index.wxml']['utils']();
f_['./packages/collage/@vant/weapp/dist/image/index.wxml']['computed'] =f_['./packages/collage/@vant/weapp/dist/image/index.wxs'] || nv_require("p_./packages/collage/@vant/weapp/dist/image/index.wxs");
f_['./packages/collage/@vant/weapp/dist/image/index.wxml']['computed']();

f_['./packages/collage/@vant/weapp/dist/image/index.wxs'] = nv_require("p_./packages/collage/@vant/weapp/dist/image/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_rootStyle(nv_data){return(nv_style([({nv_width:nv_addUnit(nv_data.nv_width),nv_height:nv_addUnit(nv_data.nv_height),'nv_border-radius':nv_addUnit(nv_data.nv_radius),}),nv_data.nv_radius ? 'overflow: hidden':null]))};var nv_FIT_MODE_MAP = ({nv_none:'center',nv_fill:'scaleToFill',nv_cover:'aspectFill',nv_contain:'aspectFit',nv_widthFix:'widthFix',nv_heightFix:'heightFix',});function nv_mode(nv_fit){return(nv_FIT_MODE_MAP[((nt_0=(nv_fit),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,nv_mode:nv_mode,});return nv_module.nv_exports;}

f_['./packages/collage/@vant/weapp/dist/share-sheet/index.wxml']={};
f_['./packages/collage/@vant/weapp/dist/share-sheet/index.wxml']['computed'] =f_['./packages/collage/@vant/weapp/dist/share-sheet/index.wxs'] || nv_require("p_./packages/collage/@vant/weapp/dist/share-sheet/index.wxs");
f_['./packages/collage/@vant/weapp/dist/share-sheet/index.wxml']['computed']();

f_['./packages/collage/@vant/weapp/dist/share-sheet/index.wxs'] = nv_require("p_./packages/collage/@vant/weapp/dist/share-sheet/index.wxs");
function np_3(){var nv_module={nv_exports:{}};function nv_isMulti(nv_options){if (nv_options == null || nv_options[(0)] == null){return(false)};return("Array" === nv_options.nv_constructor && "Array" === nv_options[(0)].nv_constructor)};nv_module.nv_exports = ({nv_isMulti:nv_isMulti,});return nv_module.nv_exports;}

f_['./packages/collage/@vant/weapp/dist/share-sheet/options.wxml']={};
f_['./packages/collage/@vant/weapp/dist/share-sheet/options.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/collage/@vant/weapp/dist/share-sheet/options.wxml']['utils']();
f_['./packages/collage/@vant/weapp/dist/share-sheet/options.wxml']['computed'] =f_['./packages/collage/@vant/weapp/dist/share-sheet/options.wxs'] || nv_require("p_./packages/collage/@vant/weapp/dist/share-sheet/options.wxs");
f_['./packages/collage/@vant/weapp/dist/share-sheet/options.wxml']['computed']();

f_['./packages/collage/@vant/weapp/dist/share-sheet/options.wxs'] = nv_require("p_./packages/collage/@vant/weapp/dist/share-sheet/options.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_PRESET_ICONS = ['qq','link','weibo','wechat','poster','qrcode','weapp-qrcode','wechat-moments'];function nv_getIconURL(nv_icon){if (nv_PRESET_ICONS.nv_indexOf(nv_icon) !== -1){return('https://img01.yzcdn.cn/vant/share-sheet-' + nv_icon + '.png')};return(nv_icon)};nv_module.nv_exports = ({nv_getIconURL:nv_getIconURL,});return nv_module.nv_exports;}

var x=['./packages/collage/@vant/weapp/dist/action-sheet/index.wxml','./packages/collage/@vant/weapp/dist/button/index.wxml','./packages/collage/@vant/weapp/dist/cell/index.wxml','./packages/collage/@vant/weapp/dist/count-down/index.wxml','./packages/collage/@vant/weapp/dist/image/index.wxml','./packages/collage/@vant/weapp/dist/share-sheet/index.wxml','./packages/collage/@vant/weapp/dist/share-sheet/options.wxml','./packages/collage/common/components/subscribe-message/index.wxml','./packages/collage/common/components/theme-view/index.wxml','./packages/collage/components/avatar-wrap/index.wxml','./packages/collage/components/follow-popup/index.wxml','./packages/collage/components/goods-wrap/index.wxml','./packages/collage/components/group-wrap/index.wxml','./packages/collage/components/product-feature/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/components/count-down/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/components/qa-block/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/components/sku-header-price/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/avatar-wrap/rt/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/btns-wrap/rt/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/fission-tips/rt/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/going-list/rt/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/goods-wrap/rt/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-block/rt/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-sku/rt/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/header-receive-block/rt/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/membercard-rights/rt/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/order-block/rt/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/recommend-block/rt/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/rules-block/rt/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/share-poster/rt/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/status-title/rt/index.wxml','./packages/collage/groupon/detail/extensions/groupon-block/widgets/trade-carousel/rt/index.wxml','./packages/collage/groupon/detail/index.wxml','./packages/collage/groupon/join-groups/index.wxml','./packages/collage/lottery/detail/components/share-poster/index.wxml','./packages/collage/lottery/detail/components/sku-header-price/index.wxml','./packages/collage/lottery/detail/index.wxml','./packages/collage/lottery/result/index.wxml','./packages/collage/rt/wsc-tee-dc-navigation-bar-local/rt/NavigationBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx31_1()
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
var z=gz$gwx31_2()
var cT=_mz(z,'button',['appParameter',0,'ariaLabel',1,'bindagreeprivacyauthorization',1,'bindchooseavatar',2,'bindcontact',3,'binderror',4,'bindgetphonenumber',5,'bindgetrealtimephonenumber',6,'bindgetuserinfo',7,'bindlaunchapp',8,'bindopensetting',9,'bindtap',10,'businessId',11,'class',12,'data-detail',13,'formType',14,'hoverClass',15,'id',16,'lang',17,'openType',18,'sendMessageImg',19,'sendMessagePath',20,'sendMessageTitle',21,'sessionFrom',22,'showMessageCard',23,'style',24],[],e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,26,e,s,gg)){hU.wxVkey=1
var cW=_mz(z,'b',['color',27,'customClass',1,'size',2,'type',3],[],e,s,gg)
_(hU,cW)
var oV=_v()
_(hU,oV)
if(_oz(z,31,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
}
else{hU.wxVkey=2
var oX=_v()
_(hU,oX)
if(_oz(z,33,e,s,gg)){oX.wxVkey=1
var lY=_mz(z,'a',['class',34,'classPrefix',1,'customStyle',2,'name',3,'size',4],[],e,s,gg)
_(oX,lY)
}
var aZ=_n('slot')
_(hU,aZ)
oX.wxXCkey=1
oX.wxXCkey=3
}
hU.wxXCkey=1
hU.wxXCkey=3
hU.wxXCkey=3
_(r,cT)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx31_3()
var e2=_mz(z,'view',['bind:tap',0,'class',1,'hoverClass',1,'hoverStayTime',2,'style',3],[],e,s,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,5,e,s,gg)){b3.wxVkey=1
var x5=_mz(z,'a',['class',6,'customClass',1,'name',2],[],e,s,gg)
_(b3,x5)
}
else{b3.wxVkey=2
var o6=_n('slot')
_rz(z,o6,'name',10,e,s,gg)
_(b3,o6)
}
var f7=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,13,e,s,gg)){c8.wxVkey=1
}
else{c8.wxVkey=2
var o0=_n('slot')
_rz(z,o0,'name',15,e,s,gg)
_(c8,o0)
}
var h9=_v()
_(f7,h9)
if(_oz(z,16,e,s,gg)){h9.wxVkey=1
var cAB=_n('view')
_rz(z,cAB,'class',17,e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,18,e,s,gg)){oBB.wxVkey=1
var lCB=_n('slot')
_rz(z,lCB,'name',19,e,s,gg)
_(oBB,lCB)
}
else if(_oz(z,20,e,s,gg)){oBB.wxVkey=2
}
oBB.wxXCkey=1
_(h9,cAB)
}
c8.wxXCkey=1
h9.wxXCkey=1
_(e2,f7)
var aDB=_n('view')
_rz(z,aDB,'class',21,e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,22,e,s,gg)){tEB.wxVkey=1
}
else{tEB.wxVkey=2
var eFB=_n('slot')
_(tEB,eFB)
}
tEB.wxXCkey=1
_(e2,aDB)
var o4=_v()
_(e2,o4)
if(_oz(z,24,e,s,gg)){o4.wxVkey=1
var bGB=_mz(z,'a',['class',25,'customClass',1,'name',2],[],e,s,gg)
_(o4,bGB)
}
else{o4.wxVkey=2
var oHB=_n('slot')
_rz(z,oHB,'name',29,e,s,gg)
_(o4,oHB)
}
var xIB=_n('slot')
_rz(z,xIB,'name',30,e,s,gg)
_(e2,xIB)
b3.wxXCkey=1
b3.wxXCkey=3
o4.wxXCkey=1
o4.wxXCkey=3
_(r,e2)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx31_4()
var fKB=_n('view')
_rz(z,fKB,'class',0,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,1,e,s,gg)){cLB.wxVkey=1
var hMB=_n('slot')
_(cLB,hMB)
}
else{cLB.wxVkey=2
}
cLB.wxXCkey=1
_(r,fKB)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx31_5()
var cOB=_mz(z,'view',['bind:tap',0,'class',1,'style',1],[],e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,3,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(cOB,lQB)
if(_oz(z,4,e,s,gg)){lQB.wxVkey=1
var tSB=_n('view')
_rz(z,tSB,'class',5,e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,6,e,s,gg)){eTB.wxVkey=1
var bUB=_n('slot')
_rz(z,bUB,'name',7,e,s,gg)
_(eTB,bUB)
}
else{eTB.wxVkey=2
var oVB=_mz(z,'a',['customClass',9,'name',1],[],e,s,gg)
_(eTB,oVB)
}
eTB.wxXCkey=1
eTB.wxXCkey=3
_(lQB,tSB)
}
var aRB=_v()
_(cOB,aRB)
if(_oz(z,11,e,s,gg)){aRB.wxVkey=1
var xWB=_n('view')
_rz(z,xWB,'class',12,e,s,gg)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,13,e,s,gg)){oXB.wxVkey=1
var fYB=_n('slot')
_rz(z,fYB,'name',14,e,s,gg)
_(oXB,fYB)
}
else{oXB.wxVkey=2
var cZB=_mz(z,'a',['customClass',16,'name',1],[],e,s,gg)
_(oXB,cZB)
}
oXB.wxXCkey=1
oXB.wxXCkey=3
_(aRB,xWB)
}
oPB.wxXCkey=1
lQB.wxXCkey=1
lQB.wxXCkey=3
aRB.wxXCkey=1
aRB.wxXCkey=3
_(r,cOB)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx31_6()
var o2B=_mz(z,'a',['bind:click-overlay',0,'bind:close',1,'class',1,'closeOnClickOverlay',2,'duration',3,'overlay',4,'overlayStyle',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9,'zIndex',10],[],e,s,gg)
var o4B=_n('view')
_rz(z,o4B,'class',12,e,s,gg)
var t7B=_n('slot')
_rz(z,t7B,'name',13,e,s,gg)
_(o4B,t7B)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,14,e,s,gg)){l5B.wxVkey=1
}
var e8B=_n('slot')
_rz(z,e8B,'name',15,e,s,gg)
_(o4B,e8B)
var a6B=_v()
_(o4B,a6B)
if(_oz(z,16,e,s,gg)){a6B.wxVkey=1
}
l5B.wxXCkey=1
a6B.wxXCkey=1
_(o2B,o4B)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,17,e,s,gg)){c3B.wxVkey=1
var b9B=_v()
_(c3B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_mz(z,'b',['bind:select',20,'options',1,'showBorder',2],[],oBC,xAC,gg)
_(fCC,hEC)
return fCC
}
b9B.wxXCkey=4
_2z(z,18,o0B,e,s,gg,b9B,'item','index','index')
}
else{c3B.wxVkey=2
var oFC=_mz(z,'b',['bind:select',24,'options',1],[],e,s,gg)
_(c3B,oFC)
}
c3B.wxXCkey=1
c3B.wxXCkey=3
c3B.wxXCkey=3
_(r,o2B)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx31_7()
var oHC=_v()
_(r,oHC)
var lIC=function(tKC,aJC,eLC,gg){
var oNC=_mz(z,'view',['bindtap',2,'class',1,'data-index',2],[],tKC,aJC,gg)
var xOC=_mz(z,'button',['class',5,'openType',1],[],tKC,aJC,gg)
var oPC=_v()
_(xOC,oPC)
if(_oz(z,7,tKC,aJC,gg)){oPC.wxVkey=1
}
var fQC=_v()
_(xOC,fQC)
if(_oz(z,8,tKC,aJC,gg)){fQC.wxVkey=1
}
oPC.wxXCkey=1
fQC.wxXCkey=1
_(oNC,xOC)
_(eLC,oNC)
return eLC
}
oHC.wxXCkey=2
_2z(z,0,lIC,e,s,gg,oHC,'item','index','index')
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx31_8()
var hSC=_v()
_(r,hSC)
if(_oz(z,0,e,s,gg)){hSC.wxVkey=1
var oTC=_mz(z,'a',['authTypeList',1,'bind:next',1,'btnClass',2,'scene',3],[],e,s,gg)
var cUC=_n('slot')
_(oTC,cUC)
_(hSC,oTC)
}
else{hSC.wxVkey=2
var oVC=_mz(z,'view',['bind:tap',6,'class',1],[],e,s,gg)
var lWC=_n('slot')
_(oVC,lWC)
_(hSC,oVC)
}
hSC.wxXCkey=1
hSC.wxXCkey=3
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx31_9()
var tYC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var b1C=_n('slot')
_(tYC,b1C)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,2,e,s,gg)){eZC.wxVkey=1
}
eZC.wxXCkey=1
_(r,tYC)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx31_10()
var x3C=_v()
_(r,x3C)
var o4C=function(c6C,f5C,h7C,gg){
var c9C=_v()
_(h7C,c9C)
if(_oz(z,2,c6C,f5C,gg)){c9C.wxVkey=1
}
c9C.wxXCkey=1
return h7C
}
x3C.wxXCkey=2
_2z(z,0,o4C,e,s,gg,x3C,'item','index','index')
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx31_11()
var lAD=_mz(z,'a',['closeOnClickOverlay',0,'customClass',1,'show',1,'zIndex',2],[],e,s,gg)
_(r,lAD)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx31_12()
var tCD=_n('view')
_rz(z,tCD,'class',0,e,s,gg)
var eDD=_n('view')
_rz(z,eDD,'class',1,e,s,gg)
var xGD=_n('slot')
_rz(z,xGD,'name',2,e,s,gg)
_(eDD,xGD)
var bED=_v()
_(eDD,bED)
if(_oz(z,3,e,s,gg)){bED.wxVkey=1
}
var oFD=_v()
_(eDD,oFD)
if(_oz(z,4,e,s,gg)){oFD.wxVkey=1
}
bED.wxXCkey=1
oFD.wxXCkey=1
_(tCD,eDD)
var oHD=_n('slot')
_(tCD,oHD)
_(r,tCD)
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx31_13()
var cJD=_n('view')
_rz(z,cJD,'class',0,e,s,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,1,e,s,gg)){hKD.wxVkey=1
var lOD=_v()
_(hKD,lOD)
if(_oz(z,2,e,s,gg)){lOD.wxVkey=1
}
lOD.wxXCkey=1
}
var oLD=_v()
_(cJD,oLD)
if(_oz(z,3,e,s,gg)){oLD.wxVkey=1
var aPD=_n('a')
_rz(z,aPD,'list',4,e,s,gg)
_(oLD,aPD)
}
var tQD=_n('slot')
_(cJD,tQD)
var cMD=_v()
_(cJD,cMD)
if(_oz(z,5,e,s,gg)){cMD.wxVkey=1
}
var oND=_v()
_(cJD,oND)
if(_oz(z,6,e,s,gg)){oND.wxVkey=1
}
var eRD=_v()
_(cJD,eRD)
var bSD=function(xUD,oTD,oVD,gg){
var cXD=_n('b')
_rz(z,cXD,'type',10,xUD,oTD,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,11,xUD,oTD,gg)){hYD.wxVkey=1
var oZD=_mz(z,'d',['authTypeList',12,'bindgetuserinfo',1,'bindtap',2,'btnClass',3,'data-type',4,'isOnce',5],[],xUD,oTD,gg)
_(hYD,oZD)
}
else if(_oz(z,18,xUD,oTD,gg)){hYD.wxVkey=2
var c1D=_mz(z,'c',['bind:next',19,'btnClass',1,'data-type',2,'scene',3,'subscribeScene',4],[],xUD,oTD,gg)
_(hYD,c1D)
}
else{hYD.wxVkey=3
var o2D=_mz(z,'e',['bind:click',25,'customClass',1,'data-type',2,'hoverClass',3,'plain',4],[],xUD,oTD,gg)
_(hYD,o2D)
}
hYD.wxXCkey=1
hYD.wxXCkey=3
hYD.wxXCkey=3
hYD.wxXCkey=3
_(oVD,cXD)
return oVD
}
eRD.wxXCkey=4
_2z(z,8,bSD,e,s,gg,eRD,'btn','index','{{ item.type }}')
hKD.wxXCkey=1
oLD.wxXCkey=1
oLD.wxXCkey=3
cMD.wxXCkey=1
oND.wxXCkey=1
_(r,cJD)
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx31_14()
var a4D=_v()
_(r,a4D)
if(_oz(z,0,e,s,gg)){a4D.wxVkey=1
}
a4D.wxXCkey=1
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx31_15()
var e6D=_mz(z,'a',['bind:change',0,'millisecond',1,'time',1,'useSlot',2],[],e,s,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,4,e,s,gg)){b7D.wxVkey=1
}
b7D.wxXCkey=1
_(r,e6D)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx31_16()
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx31_17()
var fAE=_n('view')
_rz(z,fAE,'class',0,e,s,gg)
var cBE=_mz(z,'a',['color',1,'customClass',1],[],e,s,gg)
_(fAE,cBE)
var hCE=_mz(z,'a',['bg',3,'color',1,'customClass',2,'opacity',3],[],e,s,gg)
_(fAE,hCE)
_(r,fAE)
var o0D=_v()
_(r,o0D)
if(_oz(z,7,e,s,gg)){o0D.wxVkey=1
var oDE=_mz(z,'a',['bg',8,'customClass',1],[],e,s,gg)
_(o0D,oDE)
}
o0D.wxXCkey=1
o0D.wxXCkey=3
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx31_18()
var oFE=_mz(z,'a',['bind:click',0,'border',1,'center',1,'customStyle',2],[],e,s,gg)
var lGE=_n('view')
_rz(z,lGE,'class',4,e,s,gg)
var tIE=_v()
_(lGE,tIE)
var eJE=function(oLE,bKE,xME,gg){
var fOE=_v()
_(xME,fOE)
if(_oz(z,8,oLE,bKE,gg)){fOE.wxVkey=1
}
fOE.wxXCkey=1
return xME
}
tIE.wxXCkey=2
_2z(z,6,eJE,e,s,gg,tIE,'item','index','index')
var aHE=_v()
_(lGE,aHE)
if(_oz(z,9,e,s,gg)){aHE.wxVkey=1
}
var cPE=_v()
_(lGE,cPE)
var hQE=function(cSE,oRE,oTE,gg){
var aVE=_v()
_(oTE,aVE)
if(_oz(z,13,cSE,oRE,gg)){aVE.wxVkey=1
}
aVE.wxXCkey=1
return oTE
}
cPE.wxXCkey=2
_2z(z,11,hQE,e,s,gg,cPE,'item','index','index')
aHE.wxXCkey=1
_(oFE,lGE)
_(r,oFE)
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx31_19()
var eXE=_v()
_(r,eXE)
var bYE=function(x1E,oZE,o2E,gg){
var c4E=_n('view')
_rz(z,c4E,'type',4,x1E,oZE,gg)
var h5E=_v()
_(c4E,h5E)
if(_oz(z,5,x1E,oZE,gg)){h5E.wxVkey=1
var o6E=_mz(z,'d',['authTypeList',6,'bindgetuserinfo',1,'bindtap',2,'btnClass',3,'data-type',4,'isOnce',5],[],x1E,oZE,gg)
_(h5E,o6E)
}
else if(_oz(z,12,x1E,oZE,gg)){h5E.wxVkey=2
var c7E=_mz(z,'b',['bind:next',13,'btnClass',1,'data-type',2,'scene',3,'subscribeScene',4],[],x1E,oZE,gg)
_(h5E,c7E)
}
else if(_oz(z,19,x1E,oZE,gg)){h5E.wxVkey=3
var o8E=_v()
_(h5E,o8E)
if(_oz(z,20,x1E,oZE,gg)){o8E.wxVkey=1
var l9E=_mz(z,'c',['bind:next',21,'rmId',1],[],x1E,oZE,gg)
_(o8E,l9E)
}
o8E.wxXCkey=1
o8E.wxXCkey=3
}
else{h5E.wxVkey=4
var a0E=_mz(z,'a',['bind:click',24,'customClass',1,'data-type',2,'hoverClass',3,'plain',4],[],x1E,oZE,gg)
_(h5E,a0E)
}
h5E.wxXCkey=1
h5E.wxXCkey=3
h5E.wxXCkey=3
h5E.wxXCkey=3
h5E.wxXCkey=3
_(o2E,c4E)
return o2E
}
eXE.wxXCkey=4
_2z(z,2,bYE,e,s,gg,eXE,'btn','index','type')
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx31_20()
var eBF=_v()
_(r,eBF)
if(_oz(z,0,e,s,gg)){eBF.wxVkey=1
}
eBF.wxXCkey=1
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx31_21()
var oDF=_v()
_(r,oDF)
if(_oz(z,0,e,s,gg)){oDF.wxVkey=1
var xEF=_v()
_(oDF,xEF)
var oFF=function(cHF,fGF,hIF,gg){
var cKF=_n('view')
_rz(z,cKF,'class',4,cHF,fGF,gg)
var oLF=_mz(z,'a',['cls',5,'fontWidth',1,'time',2],[],cHF,fGF,gg)
_(cKF,oLF)
var lMF=_mz(z,'b',['bind:next',8,'btnClass',1,'data-alias',2,'data-type',3,'scene',4,'subscribeScene',5],[],cHF,fGF,gg)
_(cKF,lMF)
_(hIF,cKF)
return hIF
}
xEF.wxXCkey=4
_2z(z,2,oFF,e,s,gg,xEF,'group','index','group.groupAlias')
}
oDF.wxXCkey=1
oDF.wxXCkey=3
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx31_22()
var tOF=_n('view')
_rz(z,tOF,'class',0,e,s,gg)
var bQF=_mz(z,'navigator',['class',1,'hoverClass',1,'url',2],[],e,s,gg)
var oRF=_mz(z,'a',['class',4,'fit',1,'height',2,'src',3,'width',4],[],e,s,gg)
_(bQF,oRF)
var xSF=_n('view')
_rz(z,xSF,'class',9,e,s,gg)
var oTF=_n('view')
var cVF=_n('view')
_rz(z,cVF,'class',10,e,s,gg)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,11,e,s,gg)){hWF.wxVkey=1
}
var oXF=_v()
_(cVF,oXF)
if(_oz(z,12,e,s,gg)){oXF.wxVkey=1
}
var cYF=_v()
_(cVF,cYF)
if(_oz(z,13,e,s,gg)){cYF.wxVkey=1
}
hWF.wxXCkey=1
oXF.wxXCkey=1
cYF.wxXCkey=1
_(oTF,cVF)
var fUF=_v()
_(oTF,fUF)
if(_oz(z,14,e,s,gg)){fUF.wxVkey=1
}
fUF.wxXCkey=1
_(xSF,oTF)
var oZF=_n('view')
_rz(z,oZF,'class',15,e,s,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,16,e,s,gg)){l1F.wxVkey=1
}
var a2F=_v()
_(oZF,a2F)
if(_oz(z,17,e,s,gg)){a2F.wxVkey=1
}
l1F.wxXCkey=1
a2F.wxXCkey=1
_(xSF,oZF)
_(bQF,xSF)
_(tOF,bQF)
var ePF=_v()
_(tOF,ePF)
if(_oz(z,18,e,s,gg)){ePF.wxVkey=1
}
ePF.wxXCkey=1
_(r,tOF)
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx31_23()
var e4F=_n('o')
_rz(z,e4F,'style',0,e,s,gg)
var b5F=_v()
_(e4F,b5F)
if(_oz(z,1,e,s,gg)){b5F.wxVkey=1
var f9F=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,4,e,s,gg)){c0F.wxVkey=1
var tGG=_v()
_(c0F,tGG)
if(_oz(z,5,e,s,gg)){tGG.wxVkey=1
var eHG=_n('g')
_rz(z,eHG,'rmId',6,e,s,gg)
_(tGG,eHG)
}
tGG.wxXCkey=1
tGG.wxXCkey=3
}
var hAG=_v()
_(f9F,hAG)
if(_oz(z,7,e,s,gg)){hAG.wxVkey=1
var bIG=_v()
_(hAG,bIG)
if(_oz(z,8,e,s,gg)){bIG.wxVkey=1
var oJG=_mz(z,'j',['goods',9,'rmId',1],[],e,s,gg)
_(bIG,oJG)
}
bIG.wxXCkey=1
bIG.wxXCkey=3
}
var oBG=_v()
_(f9F,oBG)
if(_oz(z,11,e,s,gg)){oBG.wxVkey=1
var xKG=_n('a')
_rz(z,xKG,'customStyle',12,e,s,gg)
_(oBG,xKG)
}
var cCG=_v()
_(f9F,cCG)
if(_oz(z,13,e,s,gg)){cCG.wxVkey=1
var oLG=_n('m')
_rz(z,oLG,'rmId',14,e,s,gg)
_(cCG,oLG)
}
var fMG=_v()
_(f9F,fMG)
var cNG=function(oPG,hOG,cQG,gg){
var lSG=_n('view')
var aTG=_v()
_(lSG,aTG)
if(_oz(z,16,oPG,hOG,gg)){aTG.wxVkey=1
var bWG=_v()
_(aTG,bWG)
if(_oz(z,17,oPG,hOG,gg)){bWG.wxVkey=1
var oXG=_n('k')
_rz(z,oXG,'rmId',18,oPG,hOG,gg)
_(bWG,oXG)
}
bWG.wxXCkey=1
bWG.wxXCkey=3
}
var tUG=_v()
_(lSG,tUG)
if(_oz(z,19,oPG,hOG,gg)){tUG.wxVkey=1
var xYG=_v()
_(tUG,xYG)
if(_oz(z,20,oPG,hOG,gg)){xYG.wxVkey=1
var oZG=_n('i')
_rz(z,oZG,'rmId',21,oPG,hOG,gg)
_(xYG,oZG)
}
xYG.wxXCkey=1
xYG.wxXCkey=3
}
var eVG=_v()
_(lSG,eVG)
if(_oz(z,22,oPG,hOG,gg)){eVG.wxVkey=1
var f1G=_v()
_(eVG,f1G)
if(_oz(z,23,oPG,hOG,gg)){f1G.wxVkey=1
var c2G=_n('h')
_rz(z,c2G,'rmId',24,oPG,hOG,gg)
_(f1G,c2G)
}
f1G.wxXCkey=1
f1G.wxXCkey=3
}
aTG.wxXCkey=1
aTG.wxXCkey=3
tUG.wxXCkey=1
tUG.wxXCkey=3
eVG.wxXCkey=1
eVG.wxXCkey=3
_(cQG,lSG)
return cQG
}
fMG.wxXCkey=4
_2z(z,15,cNG,e,s,gg,fMG,'item','index','')
var h3G=_n('a')
_rz(z,h3G,'customStyle',25,e,s,gg)
_(f9F,h3G)
var oDG=_v()
_(f9F,oDG)
if(_oz(z,26,e,s,gg)){oDG.wxVkey=1
var o4G=_n('e')
_rz(z,o4G,'rmId',27,e,s,gg)
_(oDG,o4G)
}
var lEG=_v()
_(f9F,lEG)
if(_oz(z,28,e,s,gg)){lEG.wxVkey=1
var c5G=_n('d')
_rz(z,c5G,'rmId',29,e,s,gg)
_(lEG,c5G)
}
var aFG=_v()
_(f9F,aFG)
if(_oz(z,30,e,s,gg)){aFG.wxVkey=1
var o6G=_n('f')
_rz(z,o6G,'rmId',31,e,s,gg)
_(aFG,o6G)
}
c0F.wxXCkey=1
c0F.wxXCkey=3
hAG.wxXCkey=1
hAG.wxXCkey=3
oBG.wxXCkey=1
oBG.wxXCkey=3
cCG.wxXCkey=1
cCG.wxXCkey=3
oDG.wxXCkey=1
oDG.wxXCkey=3
lEG.wxXCkey=1
lEG.wxXCkey=3
aFG.wxXCkey=1
aFG.wxXCkey=3
_(b5F,f9F)
}
var o6F=_v()
_(e4F,o6F)
if(_oz(z,32,e,s,gg)){o6F.wxVkey=1
var l7G=_v()
_(o6F,l7G)
if(_oz(z,33,e,s,gg)){l7G.wxVkey=1
var a8G=_n('c')
_rz(z,a8G,'rmId',34,e,s,gg)
_(l7G,a8G)
}
l7G.wxXCkey=1
l7G.wxXCkey=3
}
var t9G=_n('p')
_rz(z,t9G,'id',35,e,s,gg)
_(e4F,t9G)
var x7F=_v()
_(e4F,x7F)
if(_oz(z,36,e,s,gg)){x7F.wxVkey=1
var e0G=_n('l')
_rz(z,e0G,'rmId',37,e,s,gg)
_(x7F,e0G)
}
var bAH=_mz(z,'b',['needBindRelation',38,'pageQuery',1],[],e,s,gg)
_(e4F,bAH)
var o8F=_v()
_(e4F,o8F)
if(_oz(z,40,e,s,gg)){o8F.wxVkey=1
var oBH=_n('n')
_rz(z,oBH,'rmId',41,e,s,gg)
_(o8F,oBH)
}
b5F.wxXCkey=1
b5F.wxXCkey=3
o6F.wxXCkey=1
o6F.wxXCkey=3
x7F.wxXCkey=1
x7F.wxXCkey=3
o8F.wxXCkey=1
o8F.wxXCkey=3
_(r,e4F)
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx31_24()
var oDH=_v()
_(r,oDH)
if(_oz(z,0,e,s,gg)){oDH.wxVkey=1
var fEH=_mz(z,'b',['bind:buy',1,'bind:sku-close',1,'bind:sku-selected',2,'buyText',3,'class',4,'extraData',5,'goods',7,'quota',8,'quotaUsed',9,'show',10,'showAddCartBtn',11,'sku',12,'startSaleNum',13],['wx-sku-header-price',6],e,s,gg)
_(oDH,fEH)
}
oDH.wxXCkey=1
oDH.wxXCkey=3
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx31_25()
var hGH=_v()
_(r,hGH)
if(_oz(z,0,e,s,gg)){hGH.wxVkey=1
var oHH=_mz(z,'b',['bind:click',1,'class',1,'isLink',2],[],e,s,gg)
_(hGH,oHH)
}
var cIH=_mz(z,'a',['bind:close',4,'closeable',1,'customClass',2,'position',3,'show',4,'zIndex',5],[],e,s,gg)
var oJH=_n('view')
_rz(z,oJH,'class',10,e,s,gg)
var lKH=_n('view')
_rz(z,lKH,'class',11,e,s,gg)
var aLH=_mz(z,'c',['class',12,'name',1,'size',2],[],e,s,gg)
_(lKH,aLH)
var tMH=_mz(z,'c',['class',15,'name',1,'size',2],[],e,s,gg)
_(lKH,tMH)
_(oJH,lKH)
var eNH=_mz(z,'d',['bind:click',18,'customClass',1],[],e,s,gg)
_(oJH,eNH)
_(cIH,oJH)
_(r,cIH)
hGH.wxXCkey=1
hGH.wxXCkey=3
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx31_26()
var oPH=_v()
_(r,oPH)
if(_oz(z,0,e,s,gg)){oPH.wxVkey=1
var xQH=_n('view')
_rz(z,xQH,'class',1,e,s,gg)
var oRH=_v()
_(xQH,oRH)
if(_oz(z,2,e,s,gg)){oRH.wxVkey=1
}
var fSH=_n('a')
_rz(z,fSH,'customStyle',3,e,s,gg)
_(xQH,fSH)
oRH.wxXCkey=1
_(oPH,xQH)
}
oPH.wxXCkey=1
oPH.wxXCkey=3
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx31_27()
var hUH=_v()
_(r,hUH)
if(_oz(z,0,e,s,gg)){hUH.wxVkey=1
var oVH=_mz(z,'a',['bind:click',1,'class',1,'isLink',2],[],e,s,gg)
_(hUH,oVH)
}
hUH.wxXCkey=1
hUH.wxXCkey=3
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx31_28()
var oXH=_v()
_(r,oXH)
if(_oz(z,0,e,s,gg)){oXH.wxVkey=1
}
oXH.wxXCkey=1
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx31_29()
var aZH=_mz(z,'b',['bind:click',0,'class',1,'isLink',1],[],e,s,gg)
_(r,aZH)
var t1H=_mz(z,'a',['bind:close',3,'closeable',1,'customClass',2,'position',3,'show',4,'zIndex',5],[],e,s,gg)
var e2H=_n('view')
_rz(z,e2H,'class',9,e,s,gg)
var b3H=_n('d')
_rz(z,b3H,'content',10,e,s,gg)
_(e2H,b3H)
var o4H=_mz(z,'c',['bind:click',11,'customClass',1],[],e,s,gg)
_(e2H,o4H)
_(t1H,e2H)
_(r,t1H)
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx31_30()
var o6H=_mz(z,'a',['bind:click-overlay',0,'customClass',1,'show',1,'zIndex',2],[],e,s,gg)
var f7H=_v()
_(o6H,f7H)
if(_oz(z,4,e,s,gg)){f7H.wxVkey=1
var h9H=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var o0H=_n('e')
_rz(z,o0H,'name',7,e,s,gg)
_(h9H,o0H)
_(f7H,h9H)
}
var c8H=_v()
_(o6H,c8H)
if(_oz(z,8,e,s,gg)){c8H.wxVkey=1
var cAI=_mz(z,'b',['bindtap',9,'customClass',1,'type',2],[],e,s,gg)
_(c8H,cAI)
}
else{c8H.wxVkey=2
}
f7H.wxXCkey=1
f7H.wxXCkey=3
c8H.wxXCkey=1
c8H.wxXCkey=3
_(r,o6H)
var oBI=_mz(z,'c',['bind:close',13,'bind:select',1,'options',2,'show',3,'zIndex',4],[],e,s,gg)
var lCI=_n('view')
_rz(z,lCI,'slot',18,e,s,gg)
var aDI=_mz(z,'d',['cls',19,'fontWidth',1,'time',2],[],e,s,gg)
_(lCI,aDI)
_(oBI,lCI)
_(r,oBI)
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx31_31()
var eFI=_v()
_(r,eFI)
if(_oz(z,0,e,s,gg)){eFI.wxVkey=1
var bGI=_mz(z,'a',['cls',1,'fontWidth',1,'time',2],[],e,s,gg)
_(eFI,bGI)
}
else if(_oz(z,4,e,s,gg)){eFI.wxVkey=2
var oHI=_mz(z,'a',['cls',5,'fontWidth',1,'time',2],[],e,s,gg)
_(eFI,oHI)
}
else{eFI.wxVkey=3
}
eFI.wxXCkey=1
eFI.wxXCkey=3
eFI.wxXCkey=3
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx31_32()
var oJI=_v()
_(r,oJI)
if(_oz(z,0,e,s,gg)){oJI.wxVkey=1
var fKI=_n('view')
_rz(z,fKI,'class',1,e,s,gg)
var hMI=_v()
_(fKI,hMI)
var oNI=function(oPI,cOI,lQI,gg){
var tSI=_v()
_(lQI,tSI)
if(_oz(z,5,oPI,cOI,gg)){tSI.wxVkey=1
}
tSI.wxXCkey=1
return lQI
}
hMI.wxXCkey=2
_2z(z,3,oNI,e,s,gg,hMI,'tradeRecord','index','payTime')
var cLI=_v()
_(fKI,cLI)
if(_oz(z,6,e,s,gg)){cLI.wxVkey=1
}
cLI.wxXCkey=1
_(oJI,fKI)
}
oJI.wxXCkey=1
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx31_33()
var bUI=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var oVI=_n('view')
_rz(z,oVI,'style',2,e,s,gg)
var xWI=_n('view')
_rz(z,xWI,'class',3,e,s,gg)
var cZI=_n('view')
_rz(z,cZI,'class',4,e,s,gg)
var h1I=_v()
_(cZI,h1I)
if(_oz(z,5,e,s,gg)){h1I.wxVkey=1
var c3I=_mz(z,'e',['bind:_init',6,'nr',1,'rmId',2],[],e,s,gg)
_(h1I,c3I)
}
var o2I=_v()
_(cZI,o2I)
if(_oz(z,9,e,s,gg)){o2I.wxVkey=1
var o4I=_mz(z,'a',['bind:_init',10,'nr',1,'rmId',2],[],e,s,gg)
_(o2I,o4I)
}
h1I.wxXCkey=1
h1I.wxXCkey=3
o2I.wxXCkey=1
o2I.wxXCkey=3
_(xWI,cZI)
var oXI=_v()
_(xWI,oXI)
if(_oz(z,13,e,s,gg)){oXI.wxVkey=1
var l5I=_mz(z,'b',['bind:_init',14,'nr',1,'rmId',2],[],e,s,gg)
_(oXI,l5I)
}
var fYI=_v()
_(xWI,fYI)
if(_oz(z,17,e,s,gg)){fYI.wxVkey=1
var a6I=_mz(z,'f',['bind:_init',18,'nr',1,'rmId',2],[],e,s,gg)
_(fYI,a6I)
}
oXI.wxXCkey=1
oXI.wxXCkey=3
fYI.wxXCkey=1
fYI.wxXCkey=3
_(oVI,xWI)
var t7I=_mz(z,'g',['bind:_init',21,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(oVI,t7I)
var e8I=_mz(z,'h',['bind:_init',24,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(oVI,e8I)
var b9I=_mz(z,'c',['bind:_init',27,'id',1],[],e,s,gg)
_(oVI,b9I)
var o0I=_mz(z,'d',['bind:_init',29,'id',1],[],e,s,gg)
_(oVI,o0I)
_(bUI,oVI)
_(r,bUI)
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx31_34()
var oBJ=_n('a')
_rz(z,oBJ,'src',0,e,s,gg)
_(r,oBJ)
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx31_35()
var cDJ=_mz(z,'b',['customClass',0,'show',1],[],e,s,gg)
var hEJ=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var oFJ=_mz(z,'c',['name',4,'slot',1],[],e,s,gg)
_(hEJ,oFJ)
_(cDJ,hEJ)
_(r,cDJ)
var cGJ=_mz(z,'a',['show',6,'zIndex',1],[],e,s,gg)
_(r,cGJ)
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx31_36()
var lIJ=_n('view')
_rz(z,lIJ,'class',0,e,s,gg)
var aJJ=_mz(z,'a',['color',1,'customClass',1],[],e,s,gg)
_(lIJ,aJJ)
var tKJ=_mz(z,'a',['bg',3,'color',1,'customClass',2,'opacity',3],[],e,s,gg)
_(lIJ,tKJ)
_(r,lIJ)
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx31_37()
var bMJ=_n('a')
_rz(z,bMJ,'pageContainerClass',0,e,s,gg)
var oNJ=_mz(z,'b',['countdown',1,'goods',1,'isGrouponFailed',2],[],e,s,gg)
var xOJ=_mz(z,'k',['bind:click',4,'border',1,'customClass',2,'isLink',3],[],e,s,gg)
_(oNJ,xOJ)
_(bMJ,oNJ)
var oPJ=_mz(z,'c',['bindclick',8,'bindgetuserinfo',1,'btns',2,'businessModule',3,'collageTitle',4,'countdown',5,'isGrouping',6,'isJoinedGroup',7,'mainDesc',8,'participants',9,'remainNum',10,'scene',11,'statusString',12,'subDesc',13,'subscribeScene',14],[],e,s,gg)
_(bMJ,oPJ)
var fQJ=_n('d')
_rz(z,fQJ,'recommendGoods',23,e,s,gg)
_(bMJ,fQJ)
var cRJ=_mz(z,'g',['bind:buy',24,'bind:sku-close',1,'buyText',2,'extraData',3,'goods',5,'hideStock',6,'isPriceCalendar',7,'isVirtualTicket',8,'priceCalendarData',9,'quota',10,'quotaUsed',11,'resetStepperOnHide',12,'show',13,'showAddCartBtn',14,'sku',15],['wx-sku-header-price',4],e,s,gg)
_(bMJ,cRJ)
var hSJ=_mz(z,'view',['bindtap',40,'catchtouchmove',1,'class',2],[],e,s,gg)
var oTJ=_n('view')
_rz(z,oTJ,'class',43,e,s,gg)
var cUJ=_n('l')
_rz(z,cUJ,'name',44,e,s,gg)
_(oTJ,cUJ)
var oVJ=_mz(z,'h',['bindtap',45,'class',1,'hoverClass',2,'type',3],[],e,s,gg)
_(oTJ,oVJ)
_(hSJ,oTJ)
_(bMJ,hSJ)
var lWJ=_n('m')
_rz(z,lWJ,'id',49,e,s,gg)
_(bMJ,lWJ)
_(r,bMJ)
var aXJ=_mz(z,'i',['customClass',50,'position',1,'round',2,'show',3],[],e,s,gg)
var tYJ=_n('view')
_rz(z,tYJ,'class',54,e,s,gg)
var b1J=_n('view')
_rz(z,b1J,'class',55,e,s,gg)
var o2J=_v()
_(b1J,o2J)
if(_oz(z,56,e,s,gg)){o2J.wxVkey=1
}
var x3J=_v()
_(b1J,x3J)
if(_oz(z,57,e,s,gg)){x3J.wxVkey=1
var o4J=_v()
_(x3J,o4J)
if(_oz(z,58,e,s,gg)){o4J.wxVkey=1
}
o4J.wxXCkey=1
}
o2J.wxXCkey=1
x3J.wxXCkey=1
_(tYJ,b1J)
var eZJ=_v()
_(tYJ,eZJ)
if(_oz(z,59,e,s,gg)){eZJ.wxVkey=1
}
eZJ.wxXCkey=1
_(aXJ,tYJ)
var f5J=_mz(z,'view',['bindtap',60,'class',1],[],e,s,gg)
var c6J=_v()
_(f5J,c6J)
if(_oz(z,62,e,s,gg)){c6J.wxVkey=1
}
c6J.wxXCkey=1
_(aXJ,f5J)
_(r,aXJ)
var h7J=_mz(z,'e',['bindclose',63,'goods',1,'pageQuery',2,'pageUrl',3,'shopLogo',4,'shopName',5,'showPopup',6,'umpAlias',7,'userInfo',8],[],e,s,gg)
_(r,h7J)
var o8J=_mz(z,'j',['bind:close',72,'btnText',1,'extraData',2,'show',3,'title',4],[],e,s,gg)
_(r,o8J)
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx31_38()
var o0J=_n('a')
var aBK=_mz(z,'b',['customClass',0,'goods',1,'goodsClass',1,'title',2],[],e,s,gg)
_(o0J,aBK)
var lAK=_v()
_(o0J,lAK)
if(_oz(z,4,e,s,gg)){lAK.wxVkey=1
}
var tCK=_n('c')
_rz(z,tCK,'recommendGoods',5,e,s,gg)
_(o0J,tCK)
lAK.wxXCkey=1
_(r,o0J)
var eDK=_mz(z,'d',['bind:close',6,'catchtouchmove',1,'customClass',2,'show',3],[],e,s,gg)
var bEK=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var oFK=_n('e')
_rz(z,oFK,'name',12,e,s,gg)
_(bEK,oFK)
_(eDK,bEK)
_(r,eDK)
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx31_39()
var oHK=_mz(z,'a',['bind:_init',0,'bind:set-height',1,'data-t',1,'navigationbarConfigData',2,'openCustomNav',3,'titleText',4],[],e,s,gg)
_(r,oHK)
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/collage/@vant/weapp/dist/action-sheet/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/@vant/weapp/dist/popup/index","c":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/@vant/weapp/dist/action-sheet/index.wxml'] = [$gwx31, './packages/collage/@vant/weapp/dist/action-sheet/index.wxml'];else __wxAppCode__['packages/collage/@vant/weapp/dist/action-sheet/index.wxml'] = $gwx31( './packages/collage/@vant/weapp/dist/action-sheet/index.wxml' );
		__wxAppCode__['packages/collage/@vant/weapp/dist/button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","b":"/packages/async-main/@vant/weapp/dist/loading/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/@vant/weapp/dist/button/index.wxml'] = [$gwx31, './packages/collage/@vant/weapp/dist/button/index.wxml'];else __wxAppCode__['packages/collage/@vant/weapp/dist/button/index.wxml'] = $gwx31( './packages/collage/@vant/weapp/dist/button/index.wxml' );
		__wxAppCode__['packages/collage/@vant/weapp/dist/cell/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/@vant/weapp/dist/cell/index.wxml'] = [$gwx31, './packages/collage/@vant/weapp/dist/cell/index.wxml'];else __wxAppCode__['packages/collage/@vant/weapp/dist/cell/index.wxml'] = $gwx31( './packages/collage/@vant/weapp/dist/cell/index.wxml' );
		__wxAppCode__['packages/collage/@vant/weapp/dist/count-down/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/@vant/weapp/dist/count-down/index.wxml'] = [$gwx31, './packages/collage/@vant/weapp/dist/count-down/index.wxml'];else __wxAppCode__['packages/collage/@vant/weapp/dist/count-down/index.wxml'] = $gwx31( './packages/collage/@vant/weapp/dist/count-down/index.wxml' );
		__wxAppCode__['packages/collage/@vant/weapp/dist/image/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/@vant/weapp/dist/image/index.wxml'] = [$gwx31, './packages/collage/@vant/weapp/dist/image/index.wxml'];else __wxAppCode__['packages/collage/@vant/weapp/dist/image/index.wxml'] = $gwx31( './packages/collage/@vant/weapp/dist/image/index.wxml' );
		__wxAppCode__['packages/collage/@vant/weapp/dist/share-sheet/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"./options","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/@vant/weapp/dist/share-sheet/index.wxml'] = [$gwx31, './packages/collage/@vant/weapp/dist/share-sheet/index.wxml'];else __wxAppCode__['packages/collage/@vant/weapp/dist/share-sheet/index.wxml'] = $gwx31( './packages/collage/@vant/weapp/dist/share-sheet/index.wxml' );
		__wxAppCode__['packages/collage/@vant/weapp/dist/share-sheet/options.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/@vant/weapp/dist/share-sheet/options.wxml'] = [$gwx31, './packages/collage/@vant/weapp/dist/share-sheet/options.wxml'];else __wxAppCode__['packages/collage/@vant/weapp/dist/share-sheet/options.wxml'] = $gwx31( './packages/collage/@vant/weapp/dist/share-sheet/options.wxml' );
		__wxAppCode__['packages/collage/common/components/subscribe-message/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/common/components/subscribe-message/index.wxml'] = [$gwx31, './packages/collage/common/components/subscribe-message/index.wxml'];else __wxAppCode__['packages/collage/common/components/subscribe-message/index.wxml'] = $gwx31( './packages/collage/common/components/subscribe-message/index.wxml' );
		__wxAppCode__['packages/collage/common/components/theme-view/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/common/components/theme-view/index.wxml'] = [$gwx31, './packages/collage/common/components/theme-view/index.wxml'];else __wxAppCode__['packages/collage/common/components/theme-view/index.wxml'] = $gwx31( './packages/collage/common/components/theme-view/index.wxml' );
		__wxAppCode__['packages/collage/components/avatar-wrap/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/components/avatar-wrap/index.wxml'] = [$gwx31, './packages/collage/components/avatar-wrap/index.wxml'];else __wxAppCode__['packages/collage/components/avatar-wrap/index.wxml'] = $gwx31( './packages/collage/components/avatar-wrap/index.wxml' );
		__wxAppCode__['packages/collage/components/follow-popup/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/components/follow-popup/index.wxml'] = [$gwx31, './packages/collage/components/follow-popup/index.wxml'];else __wxAppCode__['packages/collage/components/follow-popup/index.wxml'] = $gwx31( './packages/collage/components/follow-popup/index.wxml' );
		__wxAppCode__['packages/collage/components/goods-wrap/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/components/goods-wrap/index.wxml'] = [$gwx31, './packages/collage/components/goods-wrap/index.wxml'];else __wxAppCode__['packages/collage/components/goods-wrap/index.wxml'] = $gwx31( './packages/collage/components/goods-wrap/index.wxml' );
		__wxAppCode__['packages/collage/components/group-wrap/index.json'] = {"component":true,"usingComponents":{"a":"../avatar-wrap/index","b":"../../../async-main/common/components/form-view/index","c":"../../common/components/subscribe-message/index","d":"../../../async-main/components/account/user-authorize/index","e":"../../@vant/weapp/dist/button/index","_":"../../../../components/_/index"},"componentPlaceholder":{"b":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/components/group-wrap/index.wxml'] = [$gwx31, './packages/collage/components/group-wrap/index.wxml'];else __wxAppCode__['packages/collage/components/group-wrap/index.wxml'] = $gwx31( './packages/collage/components/group-wrap/index.wxml' );
		__wxAppCode__['packages/collage/components/product-feature/index.json'] = {"component":true,"usingComponents":{"_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/components/product-feature/index.wxml'] = [$gwx31, './packages/collage/components/product-feature/index.wxml'];else __wxAppCode__['packages/collage/components/product-feature/index.wxml'] = $gwx31( './packages/collage/components/product-feature/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/components/count-down/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../@vant/weapp/dist/count-down/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/components/count-down/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/components/count-down/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/components/count-down/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/components/count-down/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/components/qa-block/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/components/qa-block/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/components/qa-block/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/components/qa-block/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/components/qa-block/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/components/sku-header-price/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../common/components/theme-view/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/components/sku-header-price/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/components/sku-header-price/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/components/sku-header-price/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/components/sku-header-price/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/avatar-wrap/rt/index.json'] = {"component":true,"usingComponents":{"a":"/packages/collage/@vant/weapp/dist/cell/index","_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/avatar-wrap/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/avatar-wrap/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/avatar-wrap/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/avatar-wrap/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/btns-wrap/rt/index.json'] = {"component":true,"usingComponents":{"a":"/packages/collage/@vant/weapp/dist/button/index","b":"/packages/collage/common/components/subscribe-message/index","c":"../../going-list/rt/index","d":"/packages/async-main/components/account/user-authorize/index","_":"../../../../../../../../../components/_/index"},"componentPlaceholder":{"d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/btns-wrap/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/btns-wrap/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/btns-wrap/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/btns-wrap/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/fission-tips/rt/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/fission-tips/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/fission-tips/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/fission-tips/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/fission-tips/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/going-list/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/count-down/index","b":"/packages/collage/common/components/subscribe-message/index","_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/going-list/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/going-list/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/going-list/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/going-list/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/goods-wrap/rt/index.json'] = {"component":true,"usingComponents":{"a":"/packages/collage/@vant/weapp/dist/image/index","_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/goods-wrap/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/goods-wrap/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/goods-wrap/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/goods-wrap/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-block/rt/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/divider/index","b":"/packages/async-main/components/showcase/components/salesman-cube/index","c":"../../fission-tips/rt/index","d":"../../header-receive-block/rt/index","e":"../../order-block/rt/index","f":"../../rules-block/rt/index","g":"../../trade-carousel/rt/index","h":"../../avatar-wrap/rt/index","i":"../../btns-wrap/rt/index","j":"../../goods-wrap/rt/index","k":"../../status-title/rt/index","l":"../../groupon-sku/rt/index","m":"../../membercard-rights/rt/index","n":"../../share-poster/rt/index","o":"/common/components/theme-provider/index","p":"/packages/async-main/@vant/weapp/dist/dialog/index","_":"../../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_","p":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-block/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-block/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-block/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-block/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-sku/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/sku-header-price/index","b":"/packages/async-main/common/components/base-sku/index","_":"../../../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-sku/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-sku/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-sku/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-sku/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/header-receive-block/rt/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"/packages/collage/@vant/weapp/dist/cell/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","d":"/packages/collage/@vant/weapp/dist/button/index","_":"../../../../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/header-receive-block/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/header-receive-block/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/header-receive-block/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/header-receive-block/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/membercard-rights/rt/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/divider/index","_":"../../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/membercard-rights/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/membercard-rights/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/membercard-rights/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/membercard-rights/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/order-block/rt/index.json'] = {"component":true,"usingComponents":{"a":"/packages/collage/@vant/weapp/dist/cell/index","_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/order-block/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/order-block/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/order-block/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/order-block/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/recommend-block/rt/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/recommend-block/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/recommend-block/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/recommend-block/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/recommend-block/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/rules-block/rt/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"/packages/collage/@vant/weapp/dist/cell/index","c":"/packages/collage/@vant/weapp/dist/button/index","d":"../../../components/qa-block/index","_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/rules-block/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/rules-block/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/rules-block/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/rules-block/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/share-poster/rt/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"/packages/collage/@vant/weapp/dist/button/index","c":"/packages/collage/@vant/weapp/dist/share-sheet/index","d":"../../../components/count-down/index","e":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../../../components/_/index"},"componentPlaceholder":{"e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/share-poster/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/share-poster/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/share-poster/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/share-poster/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/status-title/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../components/count-down/index","_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/status-title/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/status-title/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/status-title/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/status-title/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/trade-carousel/rt/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/trade-carousel/rt/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/extensions/groupon-block/widgets/trade-carousel/rt/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/extensions/groupon-block/widgets/trade-carousel/rt/index.wxml'] = $gwx31( './packages/collage/groupon/detail/extensions/groupon-block/widgets/trade-carousel/rt/index.wxml' );
		__wxAppCode__['packages/collage/groupon/detail/index.json'] = {"navigationBarTitleText":"拼团详情","navigationBarTextStyle":"white","enablePullDownRefresh":true,"backgroundTextStyle":"light","navigationStyle":"custom","usingComponents":{"a":"/packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-block/rt/index","b":"/packages/collage/groupon/detail/extensions/groupon-block/widgets/recommend-block/rt/index","c":"/packages/async-main/@vant/weapp/dist/toast/index","d":"/packages/async-main/@vant/weapp/dist/dialog/index","e":"./../../rt/wsc-tee-dc-navigation-bar-local/rt/NavigationBar","f":"/packages/async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main","g":"/packages/async-tee/@y-open/vt/dist/toast/index","h":"/packages/async-tee/@y-open/vt/dist/dialog/index","_":"../../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_","f":"_","g":"_","h":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/detail/index.wxml'] = [$gwx31, './packages/collage/groupon/detail/index.wxml'];else __wxAppCode__['packages/collage/groupon/detail/index.wxml'] = $gwx31( './packages/collage/groupon/detail/index.wxml' );
		__wxAppCode__['packages/collage/groupon/join-groups/index.json'] = {"navigationBarTitleText":"懒人凑团","navigationBarBackgroundColor":"#FFF","usingComponents":{"a":"/components/znb-web-view/index","_":"../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/groupon/join-groups/index.wxml'] = [$gwx31, './packages/collage/groupon/join-groups/index.wxml'];else __wxAppCode__['packages/collage/groupon/join-groups/index.wxml'] = $gwx31( './packages/collage/groupon/join-groups/index.wxml' );
		__wxAppCode__['packages/collage/lottery/detail/components/share-poster/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/action-sheet/index","b":"/@vant/weapp/dist/popup/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/lottery/detail/components/share-poster/index.wxml'] = [$gwx31, './packages/collage/lottery/detail/components/share-poster/index.wxml'];else __wxAppCode__['packages/collage/lottery/detail/components/share-poster/index.wxml'] = $gwx31( './packages/collage/lottery/detail/components/share-poster/index.wxml' );
		__wxAppCode__['packages/collage/lottery/detail/components/sku-header-price/index.json'] = {"component":true,"usingComponents":{"a":"../../../../common/components/theme-view/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/lottery/detail/components/sku-header-price/index.wxml'] = [$gwx31, './packages/collage/lottery/detail/components/sku-header-price/index.wxml'];else __wxAppCode__['packages/collage/lottery/detail/components/sku-header-price/index.wxml'] = $gwx31( './packages/collage/lottery/detail/components/sku-header-price/index.wxml' );
		__wxAppCode__['packages/collage/lottery/detail/index.json'] = {"navigationBarTitleText":"拼团详情","navigationBarTextStyle":"white","navigationBarBackgroundColor":"#ff5644","enablePullDownRefresh":true,"usingComponents":{"a":"/pages/common/page-container/index","b":"../../components/goods-wrap/index","c":"../../components/group-wrap/index","d":"../../components/product-feature/index","e":"./components/share-poster/index","f":"./components/sku-header-price/index","g":"../../../async-main/common/components/base-sku/index","h":"../../../async-main/common/components/form-view/index","i":"/@vant/weapp/dist/popup/index","j":"../../components/follow-popup/index","k":"../../@vant/weapp/dist/cell/index","l":"../../../async-main/@vant/weapp/dist/icon/index","m":"../../../async-main/@vant/weapp/dist/toast/index","_":"../../../../components/_/index"},"componentPlaceholder":{"g":"_","h":"_","l":"_","m":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/lottery/detail/index.wxml'] = [$gwx31, './packages/collage/lottery/detail/index.wxml'];else __wxAppCode__['packages/collage/lottery/detail/index.wxml'] = $gwx31( './packages/collage/lottery/detail/index.wxml' );
		__wxAppCode__['packages/collage/lottery/result/index.json'] = {"navigationBarTitleText":"抽奖结果","navigationBarTextStyle":"white","navigationBarBackgroundColor":"#ff5644","usingComponents":{"a":"/pages/common/page-container/index","b":"../../components/goods-wrap/index","c":"../../components/product-feature/index","d":"/@vant/weapp/dist/popup/index","e":"../../../async-main/@vant/weapp/dist/icon/index","_":"../../../../components/_/index"},"componentPlaceholder":{"e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/lottery/result/index.wxml'] = [$gwx31, './packages/collage/lottery/result/index.wxml'];else __wxAppCode__['packages/collage/lottery/result/index.wxml'] = $gwx31( './packages/collage/lottery/result/index.wxml' );
		__wxAppCode__['packages/collage/rt/wsc-tee-dc-navigation-bar-local/rt/NavigationBar.json'] = {"component":true,"usingComponents":{"a":"/components/showcase/components/navigation-bar/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/collage/rt/wsc-tee-dc-navigation-bar-local/rt/NavigationBar.wxml'] = [$gwx31, './packages/collage/rt/wsc-tee-dc-navigation-bar-local/rt/NavigationBar.wxml'];else __wxAppCode__['packages/collage/rt/wsc-tee-dc-navigation-bar-local/rt/NavigationBar.wxml'] = $gwx31( './packages/collage/rt/wsc-tee-dc-navigation-bar-local/rt/NavigationBar.wxml' );
	
	define("packages/collage/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[21],exports.modules={"4gWL":function(e,t,a){a.d(t,"a",function(){return o});var o=Behavior({pageLifetimes:{show(){this.timeRunner&&this.timeRunner()},hide(){clearInterval(this.tid),clearTimeout(this.tid)}}});Behavior({attached(){this.getThemeColor()},methods:{getThemeColor(){var e=getApp();e&&e.getShopTheme().then(e=>{var{colors:t}=e,a=t.general;this.setYZData({mainColor:a})}).catch(e=>{throw new Error(e.message)})}}})},"88p9":function(e,t,a){a.d(t,"j",function(){return g}),a.d(t,"d",function(){return s}),a.d(t,"c",function(){return r}),a.d(t,"b",function(){return n}),a.d(t,"a",function(){return c}),a.d(t,"f",function(){return d}),a.d(t,"g",function(){return u}),a.d(t,"e",function(){return l}),a.d(t,"i",function(){return h}),a.d(t,"h",function(){return p});var o=a("PbD0"),i=getApp(),s=()=>i.request({path:"/wscump/groupon/is_user_new_customer.json"}).then(e=>{var{data:t}=e;return!t}),r=e=>i.request({path:"/wscump/groupon/detail-v2.json",data:e}),n=e=>i.request({path:"/wscump/targeted-marketing/fission/detail-get.json",data:{order_no:e}}),c=e=>i.request({path:"/wscuser/membercard/groupon/detail.json",data:{goodsId:e}}),d=e=>i.request({path:"/wscump/collage/goods_sku_detail.json",data:e}),u=e=>i.request({data:e,method:"POST",path:"/wscump/groupon/poster.json"}),p=e=>i.request({path:"/wscump/common/get-message-activity-id.json",data:e,type:"GET"}),l=e=>i.request({data:e,method:"GET",path:"/wscump/groupon/recommend-goods.json"});function g(e){var{couponId:t}=e,a=t+"-"+new Date().getTime(),s=o.d;return i.request({path:"/wscump/groupon/receive-coupon.json",data:{activityId:t,bizName:s,requestId:a},method:"GET"})}var h=e=>i.request({path:"/wscgoods/poster/card/goods-v2",data:e,method:"GET"})},HMg8:function(e,t,a){},PbD0:function(e,t,a){a.d(t,"k",function(){return r}),a.d(t,"j",function(){return n}),a.d(t,"a",function(){return c}),a.d(t,"f",function(){return d}),a.d(t,"b",function(){return u}),a.d(t,"g",function(){return p}),a.d(t,"h",function(){return l}),a.d(t,"d",function(){return g}),a.d(t,"c",function(){return h}),a.d(t,"i",function(){return f}),a.d(t,"e",function(){return m});var o=a("GFa9"),i=a("wfgx"),s=getApp(),r=20,n={grouponStatus(e){var{isGroupOnSuccess:t,isGroupOnFailed:a,isEnd:o}=e;return t?1:a?2:o?3:0},pt:e=>"pay"===e?"grouponpaysuccess":"grouponactivity",spm:i.a.getSpm()},c={COMMON:4,LADDER:26,MUTLI_GOODS:27},d={COMMON:0,OLD_TO_NEW:1},u={INIT:0,FLAGSHIP:1,EXCLUSIVE:2,CHAIN:3,BOUTIQUE:4,SHOPPING:5,REJECT:99},p={1:"https://img01.yzcdn.cn/upload_files/2020/08/25/FqGqJTRVrZ_t-DIjkN103t_GYWXf.png",2:"https://img01.yzcdn.cn/upload_files/2020/08/25/FmDJUzJkUuKB3UwC0be5Xpj1ledS.png",3:"https://img01.yzcdn.cn/upload_files/2020/08/27/FpsAH_9LW0pRKNVBRYx6Y-o6QhEM.png",4:"https://img01.yzcdn.cn/upload_files/2020/08/27/Fo8sZ6LghvQMB0fmQ8Yr2iLIBL1p.png",5:"https://img01.yzcdn.cn/upload_files/2020/08/27/FvnxLlzcnAIOcvgYXWiu5-TUftWX.png",6:"https://img01.yzcdn.cn/upload_files/2020/08/27/FgqZf8rRXaomgQPenEuOlAPyxvv5.png",7:"https://img01.yzcdn.cn/upload_files/2020/08/27/Fm0I9Fc1I9NhlYQjT1lXfZNtcMNj.png",8:"https://img01.yzcdn.cn/upload_files/2020/08/27/Fl-yluz33ycUrvCLyEJ6ASshMFDh.png",9:"https://img01.yzcdn.cn/upload_files/2020/08/27/Fne4AL_YwZVqwOQ9-X6M6I07xjsF.png",10:"https://img01.yzcdn.cn/upload_files/2020/08/27/FmQIOCBjSHAYufz1L9eqkJ_tlpNC.png",11:"https://img01.yzcdn.cn/upload_files/2020/08/27/Fph7JfAuZ9A3lsmVdXz2nOvBJDQM.png",12:"https://img01.yzcdn.cn/upload_files/2020/08/27/Fl7NnqZ7SMKEix_zRfhEGRZQnGNm.png",13:"https://img01.yzcdn.cn/upload_files/2020/08/27/FhOdpvMHvxA0RvsTuHOIp6gVDiQ8.png",14:"https://img01.yzcdn.cn/upload_files/2020/08/27/FrulqKThR2U3CdVHe2DUPDyEFNPC.png",15:"https://img01.yzcdn.cn/upload_files/2020/08/27/Fr2rO6GNL8uTIl40A6Yd08vFDHcl.png",16:"https://img01.yzcdn.cn/upload_files/2020/08/27/FtAGe37MzCyS1GtpyuBhRX4g7vRp.png",17:"https://img01.yzcdn.cn/upload_files/2020/08/27/FvMedsxOQycRmqC32egg9kUwhAXD.png",18:"https://img01.yzcdn.cn/upload_files/2020/08/27/FqLp8e1W0viAaqk8SuPUurKqCavP.png",19:"https://img01.yzcdn.cn/upload_files/2020/08/27/FpQV9M0xOv_aROZ8EemqW1CNTqxs.png",20:"https://img01.yzcdn.cn/upload_files/2020/08/27/FlkGwdaGTLhlg_mzcRQllOMMvBL0.png"},l={SELLING:1,SOLDOUT:2,PARTSOLDOUT:3},g="goods_details_auto_take",h={buy:{type:"buy",text:"单独购买",checkEnable:(e,t)=>{var{isEnd:a,isGroupOnSuccess:o,isGroupOnFailed:i,isJoinedGroup:s,hasJoinedGroup:r,isAllowOpenGroup:n}=e,{soldStatus:c}=t;return(!o||!s)&&!(!(a||o&&!s||i)||c===l.SOLDOUT||r||n)},action(){o.a.navigate({url:"/packages/goods/groupon/index?alias="+this.goods.alias})}},invite:{type:"invite",text:"邀请好友拼团",checkEnable:e=>{var{isOngoing:t,isJoinedGroup:a}=e;return!(!t||!a)},action(){var{groupInfo:e}=this;this.TOGGLE_POPUP({name:"showInvitePopup",data:!0}),s.logger&&s.logger.log({et:"click",ei:"click_share",en:"点击邀请好友",pt:"groupon",params:{act_id:e.activityId,page_type:n.pt(this.from)}})}},join:{type:"join",text:"立即参团",checkEnable:e=>{var{isOngoing:t,isJoinedGroup:a}=e;return!(!t||a)},action(){s.logger&&s.logger.log({et:"click",ei:"join_click",en:"立即参团按钮点击",pt:"groupon",params:{page_type:n.pt(this.from)}}),this.createGroupon=!1,this.SET_IS_CREATE_GROUPON(!1),this.SET_IS_JOIN_OTHER_GROUPON({joinOther:!1,alias:null}),this.isOld2New?this.resolveNewCustomerGroupon({callback:()=>this.fetchGoodsDetail()}):this.fetchGoodsDetail()}},joinOther:{type:"joinOther",text:"",checkEnable:e=>{var{isEnd:t,isGroupOnSuccess:a,isGroupOnFailed:o,isJoinedGroup:i,hasJoinedGroup:s}=e;return!(t||!(a&&!i||o)||!s)},action(e){var{alias:t}=e.detail;this.SET_IS_CREATE_GROUPON(!1),this.SET_IS_JOIN_OTHER_GROUPON({joinOther:!0,alias:t}),this.goods.goodsType===r&&this.isCardTaken?wx.showToast({icon:"none",title:"你已持有该会员卡，无法参与拼团"}):this.isOld2New?this.resolveNewCustomerGroupon({callback:()=>this.fetchGoodsDetail()}):this.getSkuData()}},reopening:{type:"reopening",text:"重新开团",checkEnable:e=>{var{isEnd:t,isGroupOnSuccess:a,isGroupOnFailed:o,isJoinedGroup:i,hasJoinedGroup:s,isAllowOpenGroup:r}=e;return!(t||!(a&&!i||o)||s||!r)},action(){if(this.isLadder)return o.a.navigate({url:"/packages/goods/groupon/index?alias="+this.goods.alias});this.createGroupon=!0,this.SET_IS_CREATE_GROUPON(!0),this.SET_IS_JOIN_OTHER_GROUPON({joinOther:!1,alias:null}),this.fetchGoodsDetail()}},toShop:{type:"toShop",text:"进店逛逛",action(){o.a.switchTab({url:"/packages/home/dashboard/index"})}}},f=e=>{var t=e.split("起");return t.length>1?+t[0]+"起":""+ +t[0]};var m=2},Xc2g:function(e){e.exports=JSON.parse("{}")},dWJr:function(e,t,a){a.d(t,"b",function(){return i}),a.d(t,"a",function(){return s}),a.d(t,"e",function(){return r}),a.d(t,"d",function(){return n}),a.d(t,"c",function(){return c});var o=getApp(),i=e=>o.request({path:"/wscump/collage/lottery_result.json",data:{activityId:e},type:"GET",withCredentials:!0}),s=e=>o.request({path:"/wscump/collage/lottery_detail.json",data:e}),r=e=>o.request({path:"/wscump/collage/judge_pay_order.json",data:e}),n=e=>o.request({path:"/wscump/collage/lottery-winners.json",data:e}),c=e=>o.request({path:"/wscump/lottery-groupon/recommend-goods.json",data:e,type:"GET"})},kIbP:function(e,t,a){var o=a("Fcif"),i=(a("Xc2g"),a("esrA")),s="@wsc-tee-ump/groupon-detail-groupon-block",r="@wsc-tee-decorate/navigation-bar",n=Object(i.a)({a:{p:[{routes:["/packages/collage/groupon/detail/index"],containers:[{contentType:"container",contents:[{blockName:"groupon-block",contentType:"module",contents:["b11-1",{moduleId:"b11-0",name:"GrouponBlock"}]},{blockName:"recommend-block",contentType:"module",contents:[{moduleId:"b11-0",name:"RecommendBlock"}]},{contentType:"module",contents:["b11-2"]}]}],modules:[]}]},m:[["b11-0",s,null],["b11-1",r,null],["b11-2","@wsc-tee-shop/footer",null]],e:[[s,{d:"getCollageDate;2;title;0;openCustomNav;0;getCollageDate;6",e:"ready",el:"ready",w:"GrouponBlock;RecommendBlock;FissionTips;HeaderReceiveBlock;OrderBlock;RulesBlock;TradeCarousel;AvatarWrap;BtnsWrap;GoingList;GoodsWrap;GroupBargain;StatusTitle;GrouponSku;MemberList;MembercardRights;SharePoster",wc:"GrouponBlock;RecommendBlock;FissionTips;HeaderReceiveBlock;OrderBlock;RulesBlock;TradeCarousel;AvatarWrap;BtnsWrap;GoingList;GoodsWrap;GroupBargain;StatusTitle;GrouponSku;MemberList;MembercardRights;SharePoster",li:"beforePageMount;onPullDownRefresh;onShareAppMessage"},{framework:"weapp"}],[r,{d:"topNavHeight;2;title;4;kdtId;4;imConfig;4;openCustomNav;4;navigationBarConfigData;4",w:"Main;NavigationBar",lc:"checkIsHalfScreen;checkFromShowcase",cc:"MessageContactButton",li:""}],["@wsc-tee-shop/footer",{d:"kdtId;4;buyerId;4;isShowStoreInfo;4;pageBgColor;4;miniprogram;4;pageStyleConfig;4",e:"fullguide:show",w:"Main"}]],f:"weapp"}),c=a("9ZMt"),d=a("VmHG"),u=a("9mFz"),p=a("2wjL"),l=a("Yt9W"),g=a("OTjV"),h=a("gc3r"),f=a("WOkX"),m=a("PidN"),b=a("88p9"),_=a("y2LP"),O={showSkuModal:!1,sku:{},showMemberList:!1,memberListFrom:null,participants:[],createGroupon:!1,isCardTaken:!1,isMemberCard:!1,rightList:{},card:{},isMillionGroup:!1,joinOther:!1,joinOtherAlias:"",orderNo:"",groupAlias:"",posterImages:{},shareQuery:"",showInvitePopup:!1,shopName:"",shopLogo:"",originPicture:"",shareTitle:"",userInfo:{},goods:{},groupInfo:{},extraData:{useCustomHeaderPrice:!0,totalNum:0,skuPrice:"",skuCouponPrice:""},shopConfig:{},ongoingGroup:[],from:"",ready:!1,tradeRecordsV2:[],isSkuFetched:!1},v=a("PbD0"),T={isSoldOut(e){var{soldStatus:t}=e.goods;return t===v.h.SOLDOUT},isEnd(e){var{soldStatus:t}=e.goods,{isEnd:a}=e.groupInfo;return a||t===v.h.SOLDOUT},hasJoinedGroup(e){var{ongoingGroup:t}=e;return t.length>0},isAllowOpenGroup(e,t){var{isAllowOpenGroup:a}=e.groupInfo;return a&&!t.isEnd},isOngoing(e,t){var{isGroupOnSuccess:a,isGroupOnFailed:o}=e.groupInfo;return!a&&!o&&!t.isEnd},isJoinedGroup(e){var t;return null==(t=e.groupInfo)?void 0:t.isJoinedGroup},isOld2New(e){var{groupInfo:{groupType:t}}=e;return+t===v.f.OLD_TO_NEW},isLadder(e){var{groupInfo:{activityType:t}}=e;return+t===v.a.LADDER},grouponStatus(e,t){var{isGroupOnSuccess:a,isGroupOnFailed:o}=e.groupInfo;return v.j.grouponStatus({isGroupOnSuccess:a,isGroupOnFailed:o,isEnd:t.isEnd})}},y=a("hHpg"),S=a("NERQ"),I=a("rDSc"),E=a("8B9M"),G=a("Hhx2"),w=a("GFa9"),k=a("lRMv"),R=Object(E.a)(),A=0,j=!1,P={fetchGrouponDetail(e){var{commit:t,dispatch:a,state:i}=e;wx.showLoading();var{pageQuery:s}=i,r=Object(I.a)(s,["kdt_id"]);Object(b.c)(r).then(e=>{if(wx.hideLoading(),e.waitFlush)A<3?(A++,wx.showLoading({title:"数据加载中..."}),setTimeout(()=>{a("fetchGrouponDetail",s)},1e3)):wx.showModal({content:"获取拼团详情失败",showCancel:!1,confirmText:"返回",success:()=>{wx.navigateBack()}});else{e.alertType&&wx.showToast({title:e.alertTitle,icon:"none"}),wx.stopPullDownRefresh(),20===e.goodsInfo.goodsType&&a("fetchMembercardDetail",e.goodsInfo.goodsId);var r=s.atr_ps,n=i.shareQuery||{},c=r?{atr_ps:r}:{},d=Object(o.a)({},c,n,k.i,{type:e.groupInfo.activityType,groupAlias:e.groupInfo.groupAlias,umpAlias:e.groupInfo.activityAlias});e.shareQuery=d,t("SET_GROUPON_DETAIL",e),t("SET_SKU_EXTRA_DATA",{name:"skuPrice",data:e.goodsInfo.skuPrice}),t("SET_SKU_EXTRA_DATA",{name:"totalNum",data:e.groupInfo.totalNum}),t("SET_SKU_EXTRA_DATA",{name:"skuCouponPrice",data:e.goodsInfo.couponPrice}),a("getWeappCard",e.goodsInfo),a("loggerInit")}}).catch(e=>{wx.hideLoading(),wx.showModal({title:"获取拼团详情失败",content:e.msg,showCancel:!1,confirmText:"返回",success:()=>{wx.navigateBack()}})})},loggerInit(e){var{state:t,getters:a}=e;if(!j){var{from:o}=t,i=a.grouponStatus;R.logger&&R.logger.log({et:"display",ei:"enterpage",en:"浏览页面",pt:"groupon",params:{group_status:i,spm:v.j.spm,page_type:v.j.pt(o)}}),R.logger&&R.logger.log({et:"custom",ei:"view_activity",params:{act_id:t.groupInfo.activityId,act_type:"4",goods_id:t.goodsInfo.goodsId,spm:"groupon."+t.groupInfo.activityId},si:R.getKdtId()}),j=!0}},fetchMembercardDetail(e,t){var{commit:a}=e;void 0===t&&(t=0),Object(b.a)(t).then(e=>{a("INIT_MEMBER_CARD_DETAIL",e)})},resolveNewCustomerGroupon(e,t){var{state:a,commit:o}=e,{goods:i,groupInfo:s}=a;wx.showLoading(),Object(b.d)().then(e=>{if(wx.hideLoading(),e)t.callback();else{var{isMillionGroup:r}=a,n=r?"仅新用户可以参加此团":"仅新用户可以参加此团，你可以开个新团立享优惠哦",c=r?"知道了":"开新团";Object(S.a)({message:n,showCancelButton:!r,cancelButtonText:"知道了",confirmButtonText:c}).then(()=>{if(!r){if(s.activityType===v.a.LADDER)return w.a.navigate({url:"/packages/goods/groupon/index?alias="+i.alias});o("SET_IS_CREATE_GROUPON",!0),o("SET_IS_JOIN_OTHER_GROUPON",{joinOther:!1,alias:null}),t.callback()}})}}).catch(()=>wx.showModal({title:"提示",content:"获取参团信息失败"}))},getSkuData(e){var{state:t,commit:a}=e,{goodsId:o}=t.goods;wx.showToast({title:"加载中",icon:"loading"}),Object(b.f)({goodsId:o}).then(e=>{wx.hideToast(),a("SET_SKU_FETCHED",!0);var t=Object(G.a)(e.sku);a("SET_SKU_DATA",t),a("TOGGLE_POPUP",{name:"showSkuModal",data:!0})}).catch(()=>{wx.hideToast(),Object(y.a)("获取商品信息失败")})},getWeappCard(e,t){var{commit:a}=e,o={shareType:"groupon"},i=R.getOfflineId();o.alias=t.alias,o.timestamp=+new Date,i&&(o.offlineId=i),Object(b.i)(o).then(e=>{var{imgUrl:t,shareTitle:o}=e;a("SET_SHARE_INFO",{originPicture:t,shareTitle:o})})}},N=a("a1Mm"),x=a("5tio"),D=Object(x.a)("native_custom"),C=Object(E.a)(),M={INIT_PAGE_QUERY(e,t){var{orderNo:a="",groupAlias:o="",shareUserId:i="",shareGroupId:s="",from:r=""}=t;e.orderNo=a,e.from=r,e.groupAlias=o,e.pageQuery=t,e.shareUserId=i,e.shareGroupId=s,e.tradeCarousel.fixedTop=15},SET_GROUPON_DETAIL(e,t){var{goodsInfo:a,groupInfo:o}=t,i=20===a.goodsType,s=Object.assign(t.shareQuery,D);o.isJoinedGroup&&o.activityType!==v.a.LADDER&&(s=Object.assign(t.shareQuery,{shareUserId:C.getBuyerId(),shareGroupId:t.groupInfo.groupId})),e.originPicture=Object(N.a)(a.picture),a.picture=Object(N.a)(a.picture,"!220x0.jpg"),a.url="/packages/goods/groupon/index?alias="+a.alias,e.goods=a,e.groupInfo=o,e.participants=t.joinRecords,e.isMillionGroup=!o.isAllowOpenGroup,e.groupAlias=o.groupAlias,e.orderNo=e.orderNo||o.orderNo,e.isMemberCard=i,e.shareQuery=s,e.shopConfig=t.shopConfig,e.ongoingGroup=t.ongoingGroup,e.ready=!0},INIT_MEMBER_CARD_DETAIL(e,t){e.card=t.card,e.rightList=t.card.rightList,e.isCardTaken=t.isTaken},SET_SKU_DATA(e,t){var{perOrderLimit:a,buyNum:o}=e.groupInfo,{limit:i}=e.goods,s=a||i,r=o;if(a>0){var n=a-(i-o);r=i&&n>0?n:0}e.sku=t,e.sku.quota=s,e.sku.quotaUsed=r},SET_IS_CREATE_GROUPON(e,t){e.createGroupon=t},SET_IS_JOIN_OTHER_GROUPON(e,t){var{joinOther:a,alias:o}=t;e.joinOther=a,e.joinOtherAlias=o},SET_SKU_EXTRA_DATA(e,t){e.extraData[t.name]=t.data},SET_POSTER_IMAGE(e,t){e.posterImages=t},SET_USER_INFO(e,t){void 0===t&&(t={}),e.userInfo=t},TOGGLE_POPUP(e,t){var{name:a,data:o}=t;e[a]=o},SET_SHARE_QUERY(e,t){var{shareQuery:a}=e;e.shareQuery=Object(o.a)({},a,t,D)},SET_MEMBER_LIST_FROM(e,t){var{from:a}=t;e.memberListFrom=a},SET_SHARE_INFO(e,t){var{originPicture:a,shareTitle:o}=t;e.originPicture=a,e.shareTitle=o},SET_SKU_FETCHED(e,t){e.isSkuFetched=t}},L=0,U=1,F={showBuyRecordListStyle:(e,t)=>t.parsedGoodsDetailBuyRecord.indexOf(L)>-1,parsedGoodsDetailBuyRecord(e){var{showBuyRecord:t,goodsDetailBuyRecord:a=null}=e.shopConfig,o=t?[L,U]:[];if(a)try{o=JSON.parse(a)||o}catch(e){}return o}},B="https://img01.yzcdn.cn",q=[B+"/public_files/2019/09/18/22937c08bd4d87c2a33a339d81d5b58d.png",B+"/public_files/2019/09/18/37aeb661064b029f2b0a86e9e662cbbb.png",B+"/public_files/2019/09/18/535045098ea80c44f817c394b1ecfd10.png",B+"/public_files/2019/09/18/0791652b22657b3c20ef0a0652a2f444.png",B+"/public_files/2019/09/18/67e895423d5bdb9b59a6964dab8eb135.png",B+"/public_files/2019/09/18/a4c29bd2591feaf04b93527ada157382.png",B+"/public_files/2019/09/18/50db0df2db90833d3e11a9218be4c8d1.png",B+"/public_files/2019/09/18/ab1159007d8a8f00449dec9087273268.png",B+"/public_files/2019/09/18/0495a6dd1093f73ab38fde0aa70797de.png",B+"/public_files/2019/09/18/5861386126c55a5d9b20c6c2c20a7013.png",B+"/public_files/2019/09/18/da6c575bba1628eed578ceaaf1c1f5d4.png",B+"/public_files/2019/09/18/99f7591d776795e25d439716f4dba2ff.png",B+"/public_files/2019/09/18/0fedd48ac49d19c93303961d3255e7a5.png",B+"/public_files/2019/09/18/95173169f85f61278cbdd75701770be7.png",B+"/public_files/2019/09/18/02c643189e12d4aecb4f2a43d4c7e16e.png",B+"/public_files/2019/09/18/36119d0107c34d145afcc689b68b21c6.png",B+"/public_files/2019/09/18/da11ffc166308a8160527ecba9199ec1.png",B+"/public_files/2019/09/18/aaedf80b686fe1511195a1622c45c719.png",B+"/public_files/2019/09/18/0ccdc0f021b0a5d09b88db047dd432b4.png",B+"/public_files/2019/09/18/9101a5fe88ace0ae861e95ff34f28957.png",B+"/public_files/2019/09/18/c3998a48d5f8744b744e3e369666e63b.png",B+"/public_files/2019/09/18/a72ce0a19a7fc19a1921e891f25ee59f.png",B+"/public_files/2019/09/18/16cdb32d9829b387fe7a7ef0bb73024c.png",B+"/public_files/2019/09/18/7c49758d28f9e20de19f3e78e585563d.png",B+"/public_files/2019/09/18/650656080d028b5de05d8dccc789b278.png",B+"/public_files/2019/09/18/1f35ff9cc78049054d398e09118b8192.png",B+"/public_files/2019/09/18/8669c369899c8b804beca697ab07bdc0.png",B+"/public_files/2019/09/18/e443c5c6df53f5db7708dc4122f32dc6.png",B+"/public_files/2019/09/18/7655db43b1d509595183898b60568f09.png",B+"/public_files/2019/09/18/aae85930a06d8598146dc79c2f4f415f.png"];var z=()=>{return q[(e=q.length-1,void 0===e&&(e=0),Math.round(Math.random()*e))];var e},Q={setTradeRecords(e,t){e.tradeRecordsV2=t.map(e=>(e.show=!1,e.avatar=e.avatar||z(),e))},setTradeCarouselTop(e,t){e.tradeCarousel.fixedTop=t.top},setTradeCarouselVisible(e,t){e.tradeCarousel.visible=t}},J=a("jA1y"),H="presell",W="sellOut",X="offShelves",Y=(new Set(["normalBuy","pointsBuy","selSku","addCart"]),new Set([H,W,X]),1);var K=[{state:O,getters:T,actions:P,mutations:M},{state:{tradeCarousel:{fixedTop:34,visible:!0}},getters:F,actions:{fetchTradeRecords(e){var{state:t,commit:a}=e,o=t.goods.alias||"",i=t.shopConfig.goodsTradeMarquee;if(o&&i){var s,r=!1;try{r=+JSON.parse(i).show===Y}catch(e){}if(r)(s={alias:o},Object(J.c)({path:"/wscgoods/getItemMarqueeRecords.json",data:s})).then(e=>{a("setTradeRecords",e)}).catch(()=>{})}}},mutations:Q}].reduce((e,t)=>{return void 0===(a=e)&&(a={}),void 0===(i=t)&&(i={}),{state:Object(o.a)({},a.state,i.state),getters:Object(o.a)({},a.getters,i.getters),actions:Object(o.a)({},a.actions,i.actions),mutations:Object(o.a)({},a.mutations,i.mutations)};var a,i},{}),V=a("Q6FB"),Z=a.n(V),$=a("OAel"),ee=a.n($);class te{constructor(e){this.ctx=e.ctx}}te.widgets={Main:Z.a,NavigationBar:ee.a};var ae=a("qnge"),oe={config:n,builtinBundle:{"@wsc-tee-ump/groupon-detail-groupon-block":class{constructor(e){var{ctx:t}=e;this.store=Object(g.a)(K),this.initData=e=>{this.INIT_PAGE_QUERY(e),this.fetchGrouponDetail()},this.setSalesmanData=(e,t)=>{e||!1!==t.isNeedShareMore&&this.handleSalesmanSetShare(t)},this.handleSalesmanSetShare=e=>{e&&e.seller&&this.SET_SHARE_QUERY(Object(f.c)({sl:e.seller}))},this.doShare=e=>this.ctx.cloud.invoke("onShareClickEvent").then(t=>void 0!==(null==t?void 0:t[0])?Object(o.a)({},e,t[0]):e),this.getActivityId=()=>{var{groupId:e,endTime:t,activityType:a,isJoinedGroup:o,isOngoing:i}=this;i&&o&&Object(b.h)({activityId:""+e,activityType:a,expirationTime:t/1e3}).then(e=>{this.wxActivityId=e.wxActivityId}).catch(e=>{})},this.updateShareMenu=()=>{var e=this.wxActivityId,{endTime:t,joinNum:a,gapNum:o}=this.groupInfo,i=t-Date.now()<864e5;e&&i&&wx.updateShareMenu({withShareTicket:!0,isUpdatableMessage:!0,activityId:e,targetState:0,templateInfo:{parameterList:[{name:"member_count",value:""+a},{name:"room_limit",value:""+(a+o)}]}})},t.store=this.store,this.ctx=t,Object(u.b)(this,["getCollageDate"]);var a=Object(d.d)(this,["goods","groupInfo","rightList","isMemberCard","originPicture","shareQuery","shareTitle","isOngoing","isJoinedGroup","from"],{setSelf:!0});Object.assign(this,a),Object(d.b)(this,["fetchGrouponDetail","INIT_PAGE_QUERY","SET_SHARE_QUERY","TOGGLE_POPUP"]),this.store.watch("from",e=>{this.ctx.data.openCustomNav="pay"===e,this.ctx.data.title="pay"===e?"付款详情":""},{immediate:!0}),this.ctx.event.listen("ready",this.getActivityId)}beforePageMount(e){var{query:t,route:a}=e,{umpAlias:o=""}=t,i=p.a.add("/"+a,t);Object(m.a)(t,o,"groupOn",i,{name:"groupOn_without_ump_alias",message:"多人拼团缺少必要参数"}).then(()=>{this.initData(t)}).catch(()=>{this.initData(t)}),h.a.call(this,{sst:13,getSalesmanData:this.setSalesmanData})}onShareAppMessage(){var{goods:e,groupInfo:t,rightList:a,isMemberCard:o,originPicture:i,shareQuery:s,shareTitle:r}=this,n={spm:"groupon."+t.activityId},c=e.skuPrice&&e.skuPrice.replace("起",""),d=i,u=p.a.add("/packages/collage/groupon/detail/index",s),g=r||"【仅剩"+t.gapNum+"人】"+c+"元拼团购买"+e.title;return t.isJoinedGroup&&(g=o?Object(_.b)(c,e.title,a):g),this.updateShareMenu(),setTimeout(()=>{this.TOGGLE_POPUP({name:"showInvitePopup",data:!0})},2e3),this.doShare({title:g,path:u,imageUrl:d,loggerParams:n}).then(e=>l.b.processShareData(e))}onPullDownRefresh(){this.fetchGrouponDetail()}},"@wsc-tee-decorate/navigation-bar":te,"@wsc-tee-shop/footer":ae.a}},ie=c.default.getGlobal("ranta-app-runtime"),se=ie.getPageOptions({rantaOptions:Object(o.a)({page:"/packages/collage/groupon/detail/index"},oe),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:ie,tee:c.default,usedLifecycles:["beforePageMount","onPullDownRefresh","onShareAppMessage"]});c.default.page({mixins:[se,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},kVA8:function(e,t,a){a.d(t,"c",function(){return i}),a.d(t,"b",function(){return s}),a.d(t,"a",function(){return r});var o=getApp(),i=e=>o.request({path:"/wscump/common/get-message-activity-id.json",data:e,type:"GET"}),s=e=>o.request({data:e,method:"POST",path:"/wscump/lottery/poster.json"});function r(e){return o.request({path:"/wscump/common/check-need-follow.json",data:e})}},y2LP:function(e,t,a){a.d(t,"c",function(){return c}),a.d(t,"b",function(){return n}),a.d(t,"a",function(){return r});var o=a("Fcif"),i=a("8B9M"),s=Object(i.a)(),r={postage:{icon:"https://img01.yzcdn.cn/public_files/2018/12/13/cfaeed64cc3fa690ff03511312fdc990.png",text:"会员包邮",desc:"免运费"},discount:{icon:"https://img01.yzcdn.cn/public_files/2018/12/13/f39293ef058813802ef8ad8a935c1909.png",text:"专享折扣",desc:"立享#detail#折"},point:{icon:"https://img01.yzcdn.cn/public_files/2018/12/14/930ae6ff44be40ed899416b1a67364ed.png",text:"积分赠送",desc:"#detail#积分"},coupon:{icon:"https://img01.yzcdn.cn/public_files/2018/12/14/a8932998aca23eb6e8864440ce6a3c52.png",text:"优惠券",desc:"#detail#张"},pointfeedback:{icon:"https://img01.yzcdn.cn/public_files/2018/12/13/def8c4c521616d58eed4fad99be65bd4.png",text:"积分回馈",desc:"#detail#倍积分"},growth:{icon:"https://img01.yzcdn.cn/public_files/2018/12/14/768d71514657af3f63c076dd2218579c.png",text:"成长值",desc:"助力升级#detail#点"},paidcontent:{icon:"https://img01.yzcdn.cn/public_files/2018/12/14/8aaf19a8c62f7f4572569b6141d1367a.png",text:"知识付费",desc:"#detail#"}},n=(e,t,a)=>{var o="超值！只要"+e+"元，团购 “"+t+"”，",i=[];return a.postage.get&&i.push("包邮"),a.coupon.get&&i.push("超值优惠券"),a.discount.get&&i.push("专享"+a.discount.detail+"折"),a.paidcontent.get&&i.push("知识付费"),a.growth.get&&i.push(a.growth.detail+"点成长值"),a.pointfeedback.get&&i.push(a.pointfeedback.detail+"倍积分"),a.point.get&&i.push(a.point.detail+"积分"),o+=i.join("，")+"。"};function c(e,t,a){var i=s.logger.getGlobal()||{},r=i.user||{},n=i.context||{},c=Object(o.a)({},n,{platform:"weapp",uuid:r.uuid,userId:r.li||""}),d={type:"goods",goods_list:[{activityId:+a.id,activityType:+a.activityType||4,message:{},num:1,price:a.price,skuId:e.goodsSkuId,goodsId:e.goodsId,kdtId:s.getKdtId(),bizTracePointExt:JSON.stringify(c)}],createGroupon:t,isGroupon:!0,activityAlias:t?"":a.alias},u=s.db.set(d);wx.navigateTo({url:"/packages/order/index?orderFrom=membercard&dbid="+u})}}}; 
 			}); 
		__wxRoute = 'packages/collage/@vant/weapp/dist/action-sheet/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/@vant/weapp/dist/action-sheet/index.js';	define("packages/collage/@vant/weapp/dist/action-sheet/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("42i3",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"42i3":function(e,t,o){o.r(t);var s=o("py6f"),i=o("TzfB");Object(s.a)({classes:["list-class"],mixins:[i.a],props:{show:Boolean,title:String,cancelText:String,description:String,round:{type:Boolean,value:!0},zIndex:{type:Number,value:100},actions:{type:Array,value:[]},overlay:{type:Boolean,value:!0},closeOnClickOverlay:{type:Boolean,value:!0},closeOnClickAction:{type:Boolean,value:!0},safeAreaInsetBottom:{type:Boolean,value:!0}},methods:{onSelect(e){var{index:t}=e.currentTarget.dataset,{actions:o,closeOnClickAction:s,canIUseGetUserProfile:i}=this.data,l=o[t];l&&(this.$emit("select",l),s&&this.onClose(),"getUserInfo"===l.openType&&i&&wx.getUserProfile({desc:l.getUserProfileDesc||"  ",complete:e=>{this.$emit("getuserinfo",e)}}))},onCancel(){this.$emit("cancel")},onClose(){this.$emit("close")},onClickOverlay(){this.$emit("click-overlay"),this.onClose()}}})}})); 
 			}); 	require("packages/collage/@vant/weapp/dist/action-sheet/index.js");
 		__wxRoute = 'packages/collage/@vant/weapp/dist/button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/@vant/weapp/dist/button/index.js';	define("packages/collage/@vant/weapp/dist/button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("8LGa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"8LGa":function(e,a,i){i.r(a);var t=i("py6f"),l=i("TzfB"),o=i("ECkf"),r=[l.a];Object(o.a)()&&r.push("wx://form-field-button"),Object(t.a)({mixins:r,classes:["hover-class","loading-class"],data:{baseStyle:""},props:{formType:String,icon:String,classPrefix:{type:String,value:"van-icon"},plain:Boolean,block:Boolean,round:Boolean,square:Boolean,loading:Boolean,hairline:Boolean,disabled:Boolean,loadingText:String,customStyle:String,loadingType:{type:String,value:"circular"},type:{type:String,value:"default"},dataset:null,size:{type:String,value:"normal"},loadingSize:{type:String,value:"20px"},color:String},methods:{onClick(e){this.$emit("click",e);var{canIUseGetUserProfile:a,openType:i,getUserProfileDesc:t,lang:l}=this.data;"getUserInfo"===i&&a&&wx.getUserProfile({desc:t||"  ",lang:l||"en",complete:e=>{this.$emit("getuserinfo",e)}})}}})}})); 
 			}); 	require("packages/collage/@vant/weapp/dist/button/index.js");
 		__wxRoute = 'packages/collage/@vant/weapp/dist/cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/@vant/weapp/dist/cell/index.js';	define("packages/collage/@vant/weapp/dist/cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("tH8Z",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{tH8Z:function(e,l,i){i.r(l);var t=i("GYYO"),r=i("py6f");Object(r.a)({classes:["title-class","label-class","value-class","right-icon-class","hover-class"],mixins:[t.a],props:{title:null,value:null,icon:String,size:String,label:String,center:Boolean,isLink:Boolean,required:Boolean,clickable:Boolean,titleWidth:String,customStyle:String,arrowDirection:String,useLabelSlot:Boolean,border:{type:Boolean,value:!0},titleStyle:String},methods:{onClick(e){this.$emit("click",e.detail),this.jumpLink()}}})}})); 
 			}); 	require("packages/collage/@vant/weapp/dist/cell/index.js");
 		__wxRoute = 'packages/collage/@vant/weapp/dist/count-down/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/@vant/weapp/dist/count-down/index.js';	define("packages/collage/@vant/weapp/dist/count-down/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hLom",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{hLom:function(t,i,e){e.r(i);var s=e("py6f"),a=e("tkH8");function r(t){return setTimeout(t,30)}Object(s.a)({props:{useSlot:Boolean,millisecond:Boolean,time:{type:Number,observer:"reset"},format:{type:String,value:"HH:mm:ss"},autoStart:{type:Boolean,value:!0}},data:{timeData:Object(a.c)(0),formattedTime:"0"},destroyed(){clearTimeout(this.tid),this.tid=null},methods:{start(){this.counting||(this.counting=!0,this.endTime=Date.now()+this.remain,this.tick())},pause(){this.counting=!1,clearTimeout(this.tid)},reset(){this.pause(),this.remain=this.data.time,this.setRemain(this.remain),this.data.autoStart&&this.start()},tick(){this.data.millisecond?this.microTick():this.macroTick()},microTick(){this.tid=r(()=>{this.setRemain(this.getRemain()),0!==this.remain&&this.microTick()})},macroTick(){this.tid=r(()=>{var t=this.getRemain();Object(a.a)(t,this.remain)&&0!==t||this.setRemain(t),0!==this.remain&&this.macroTick()})},getRemain(){return Math.max(this.endTime-Date.now(),0)},setRemain(t){this.remain=t;var i=Object(a.c)(t);this.data.useSlot&&this.$emit("change",i),this.setData({formattedTime:Object(a.b)(this.data.format,i)}),0===t&&(this.pause(),this.$emit("finish"))}}})}})); 
 			}); 	require("packages/collage/@vant/weapp/dist/count-down/index.js");
 		__wxRoute = 'packages/collage/@vant/weapp/dist/image/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/@vant/weapp/dist/image/index.js';	define("packages/collage/@vant/weapp/dist/image/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("CjiW",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{CjiW:function(e,o,a){a.r(o);var r=a("py6f"),l=a("TzfB");Object(r.a)({mixins:[l.a],classes:["custom-class","loading-class","error-class","image-class"],props:{src:{type:String,observer(){this.setData({error:!1,loading:!0})}},round:Boolean,width:null,height:null,radius:null,lazyLoad:Boolean,useErrorSlot:Boolean,useLoadingSlot:Boolean,showMenuByLongpress:Boolean,fit:{type:String,value:"fill"},webp:{type:Boolean,value:!1},showError:{type:Boolean,value:!0},showLoading:{type:Boolean,value:!0}},data:{error:!1,loading:!0,viewStyle:""},methods:{onLoad(e){this.setData({loading:!1}),this.$emit("load",e.detail)},onError(e){this.setData({loading:!1,error:!0}),this.$emit("error",e.detail)},onClick(e){this.$emit("click",e.detail)}}})}})); 
 			}); 	require("packages/collage/@vant/weapp/dist/image/index.js");
 		__wxRoute = 'packages/collage/@vant/weapp/dist/share-sheet/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/@vant/weapp/dist/share-sheet/index.js';	define("packages/collage/@vant/weapp/dist/share-sheet/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("WT0k",Object.assign({},require("~/v.js").modules,{WT0k:function(e,t,l){l.r(t);var o=l("py6f");Object(o.a)({props:{show:Boolean,overlayStyle:String,zIndex:{type:Number,value:100},title:String,cancelText:{type:String,value:"取消"},description:String,options:{type:Array,value:[]},overlay:{type:Boolean,value:!0},safeAreaInsetBottom:{type:Boolean,value:!0},closeOnClickOverlay:{type:Boolean,value:!0},duration:{type:null,value:300}},methods:{onClickOverlay(){this.$emit("click-overlay")},onCancel(){this.onClose(),this.$emit("cancel")},onSelect(e){this.$emit("select",e.detail)},onClose(){this.$emit("close")}}})}})); 
 			}); 	require("packages/collage/@vant/weapp/dist/share-sheet/index.js");
 		__wxRoute = 'packages/collage/@vant/weapp/dist/share-sheet/options';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/@vant/weapp/dist/share-sheet/options.js';	define("packages/collage/@vant/weapp/dist/share-sheet/options.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("kvKh",Object.assign({},require("~/v.js").modules,{kvKh:function(e,r,t){t.r(r);var s=t("py6f");Object(s.a)({props:{options:Array,showBorder:Boolean},methods:{onSelect(e){var{index:r}=e.currentTarget.dataset,t=this.data.options[r];this.$emit("select",Object.assign(Object.assign({},t),{index:r}))}}})}})); 
 			}); 	require("packages/collage/@vant/weapp/dist/share-sheet/options.js");
 		__wxRoute = 'packages/collage/common/components/subscribe-message/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/common/components/subscribe-message/index.js';	define("packages/collage/common/components/subscribe-message/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Vxcu",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Vxcu:function(e,s,t){t.r(s);var i=t("u8kV"),r=t("8B9M"),a=Object(r.a)();Object(i.c)({externalClasses:["btn-class"],properties:{isAuthorize:Boolean,subscribeScene:{type:String,observer(e){e&&this.getTemplateIds()}},scene:String},methods:{handleBtnClick(){this.data.subscribeScene?this.tmplIds?this.handleSubscribeMessage():this.getTemplateIds().then(()=>{this.handleSubscribeMessage()}).catch(()=>{this.triggerEvent("next",!0)}):this.triggerEvent("next",!0)},getTemplateIds(){var e=this,{subscribeScene:s}=this.data;return a.request({path:"/wscump/common/get-template.json",data:{scene:s}}).then(function(s){void 0===s&&(s={}),e.tmplIds=s.templateIdList||[]})},handleSubscribeMessage(){var e=this;wx.requestSubscribeMessage&&this.tmplIds&&this.tmplIds.length?wx.requestSubscribeMessage({tmplIds:this.tmplIds,success(){e.subscribeCallback()},fail(e){},complete(){e.triggerEvent("next",!0)}}):this.triggerEvent("next",!0)},subscribeCallback(){var{subscribeScene:e}=this.data;a.request({path:"/wscump/common/subscription-callback.json",data:{scene:e,templateIdList:this.tmplIds}})}}})}})); 
 			}); 	require("packages/collage/common/components/subscribe-message/index.js");
 		__wxRoute = 'packages/collage/common/components/theme-view/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/common/components/theme-view/index.js';	define("packages/collage/common/components/theme-view/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HDmz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{HDmz:function(e,r,t){t.r(r);var a=t("u8kV"),n=t("6i0Q");Object(a.c)({properties:{bg:{type:String,observer:"generateStyle"},opacity:{type:String,value:1,observer:"generateStyle"},color:{type:String,observer:"generateStyle"},border:{type:String,observer:"generateStyle"},borderAfter:{type:String,observer:"generateStyle"},gradient:{type:Boolean,observer:"generateStyle"},reverseGradient:Boolean,gradientDeg:{type:Number,value:0},twillGradient:{type:Number},gradientStart:String,gradientEnd:String,innerStyle:String},data:{elementStyle:"",borderAfterStyle:""},_themeType:0,_colors:[],externalClasses:["custom-class","custom-after-class"],methods:{generateStyle(){if("number"==typeof this._themeType){var e=this._colors,{bg:r,opacity:t,color:a,border:i,borderAfter:o,gradient:g,gradientDeg:s,innerStyle:l,twillGradient:d,reverseGradient:c}=this.data,b=this.data.gradientEnd||e[6],y=this.data.gradientStart||e[5],S="",v="",h="",p="";if(r){var u=this.convertToStyle(r);if(S="background-color: "+u+";",1!=+t){var[m,f,T]=n.a.switchHexToRgb(u);S="background-color: rgba("+m+", "+f+", "+T+", "+t+");"}}if(a)v="color: "+this.convertToStyle(a)+";";if(i)h="border-color: "+this.convertToStyle(i)+";";if(o)p="border-color: "+this.convertToStyle(o);if(g)S="background: "+("linear-gradient("+s+"deg, "+y+", "+b+")")+";";if(c){var[x,k,_]=n.a.switchHexToRgb(e[6]),[w,D,H]=n.a.switchHexToRgb(e[5]);S="background: "+("linear-gradient("+s+"deg, rgba("+x+", "+k+", "+_+", 0.8), rgba("+w+", "+D+", "+H+", 0.8))")+";"}if(d)S="background: "+("linear-gradient(135deg, "+e[6]+" 0, "+e[6]+" 25%, transparent 25%, transparent 50%, "+e[6]+" 50%, "+e[6]+" 75%, transparent 75%, transparent)")+"; background-size: 8px 8px;";var j=S+" "+h+" "+v+" "+l;this.setYZData({elementStyle:j,borderAfterStyle:p})}},convertToStyle:e=>n.a.getThemeColorWithType(e)},created(){n.a.getTheme().then(e=>{this._themeType=+e.type;var{colors:r}=e;this._colors=[r.general,r["main-bg"],r["main-text"],r["vice-bg"],r["vice-text"],r["start-bg"],r["end-bg"]],this.generateStyle()})}})}})); 
 			}); 	require("packages/collage/common/components/theme-view/index.js");
 		__wxRoute = 'packages/collage/components/avatar-wrap/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/components/avatar-wrap/index.js';	define("packages/collage/components/avatar-wrap/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("/aMV",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"/aMV":function(r,e,s){s.r(e);var t=s("rqVN");Object(t.b)({properties:{list:{type:Array,default:[]}}})}})); 
 			}); 	require("packages/collage/components/avatar-wrap/index.js");
 		__wxRoute = 'packages/collage/components/follow-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/components/follow-popup/index.js';	define("packages/collage/components/follow-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UJZ5",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{UJZ5:function(e,t,a){a.r(t);var o=a("Fcif"),s=a("GFa9"),i=a("rqVN"),r=a("2wjL"),n=a("8B9M"),l=Object(n.a)(),c=a("dWkE"),h=Object(n.a)(),p=1,d=2,g=3,u=4,w=9,m=0,v=1;Object(i.b)({properties:{show:{type:Boolean,value:!1,observer:"handleShowPopup"},title:{type:String,value:""},subTitle:{type:String,value:"还能了解最新优惠信息"},btnText:{type:String,value:""},extraData:{type:Object,value:{}},zIndex:{type:Number,value:100}},data:{showPop:!1,messagePath:"",messageImg:"https://img01.yzcdn.cn/weapp/wsc/UJ60enB.png",newRiseFollower:!1,webViewUrl:""},methods:{onContactBack:s.a.contactBack,handleShowPopup(e){if(e){var t,{extraData:a}=this.data;(t=Object(o.a)({},a,{feature:JSON.stringify(a.feature)}),l.request({path:"/wscump/common/get-fans-article.json",data:t})).then(e=>{null!=e&&e.value?(h.logger&&h.logger.log({et:"display",ei:"enterpage",en:"浏览页面",params:{component:"zhangfen",biz_type:this.getBizType()}}),this.setYZData({newRiseFollower:!0,webViewUrl:e.value,showPop:!0})):this.handleCustomServiceMessage()}).catch(()=>{this.handleCustomServiceMessage()})}else this.setYZData({showPop:!1})},togglePopup(){this.handleReport(1),this.triggerEvent("close")},getBizType(){var{bizCode:e,bizSubCode:t}=this.data.extraData;return e===g?"benefit":e===p&&t===m?"bargain":e===p&&t===v?"helpcut":e===d?"wheel":e===u?"lottery":e===w?"luckyDrawGroup":void 0},onClick(){this.handleReport(2),this.data.newRiseFollower&&(h.logger&&h.logger.log({et:"click",ei:"click",en:"成为粉丝按钮点击",params:{component:"zhangfen",biz_type:this.getBizType(this.data.extraData)}}),Object(c.a)(this.data.webViewUrl))},handleReport(e){var t,{extraData:a}=this.data;t=Object(o.a)({},a,{followWay:e}),l.request({path:"/wscump/common/follow-report.json",method:"POST",data:t})},handleCustomServiceMessage(){var e,{extraData:t}=this.data;this.qrcode?this.getMessagePath():(e=Object(o.a)({},t,{feature:JSON.stringify(t.feature)}),l.request({path:"/wscump/common/qr-code.json",data:e})).then(e=>{this.qrcode=e.value,this.getMessagePath()}).catch(()=>{this.qrcode="",wx.showToast({title:"公众号二维码获取失败，请重试",icon:"none"})})},getMessagePath(){var e=r.a.add("https://h5.youzan.com/wscump/weapp-follow",{kdtId:h.getKdtId(),qrCodeUrl:encodeURIComponent(this.qrcode||"")}),t={yz_live_code_link:encodeURIComponent(e),yz_live_code_image:encodeURIComponent("https://img01.yzcdn.cn/weapp/wsc/1fxuP9X.png"),yz_live_code_desc:"关注公众号",yz_live_code_title:"关注公众号"},a=r.a.add("/pages/home/dashboard/index",t);this.setYZData({messagePath:a,showPop:!0,newRiseFollower:!1})}}})}})); 
 			}); 	require("packages/collage/components/follow-popup/index.js");
 		__wxRoute = 'packages/collage/components/goods-wrap/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/components/goods-wrap/index.js';	define("packages/collage/components/goods-wrap/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hkuV",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{hkuV:function(e,s,t){t.r(s);var r=t("rqVN");Object(r.b)({options:{multipleSlots:!0},externalClasses:["custom-class","goods-class"],properties:{title:{type:String,value:""},isGrouponFailed:{type:Boolean,value:!1},goods:{type:Object,value:{}},countdown:{type:Object,value:null}}})}})); 
 			}); 	require("packages/collage/components/goods-wrap/index.js");
 		__wxRoute = 'packages/collage/components/group-wrap/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/components/group-wrap/index.js';	define("packages/collage/components/group-wrap/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Nf2g",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Nf2g:function(e,t,r){r.r(t);var s=r("rqVN");Object(s.b)({options:{multipleSlots:!0},externalClasses:["custom-class"],properties:{scene:{type:String,value:""},subscribeScene:{type:String,value:""},collageTitle:{type:String,value:""},statusString:{type:String,value:""},mainDesc:{type:String,value:""},subDesc:{type:String,value:""},businessModule:{type:String,value:""},remainNum:{type:Number,value:0},isGrouping:{type:Boolean,value:!0},isJoinedGroup:{type:Boolean,value:!1},participants:{type:Array,value:[]},btns:{type:Array,value:[]},countdown:{type:Object,value:{hour:"00",minute:"00",second:"00"},observer(e){e.day&&Number(e.day)&&this.setYZData({showDay:!0})}}},data:{showDay:!1},methods:{handleClick(e){this.triggerEvent("click",e.target)},onGetUserInfo(e){this.triggerEvent("getuserinfo",e.detail)}}})}})); 
 			}); 	require("packages/collage/components/group-wrap/index.js");
 		__wxRoute = 'packages/collage/components/product-feature/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/components/product-feature/index.js';	define("packages/collage/components/product-feature/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("toAL",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{toAL:function(r,e,s){s.r(e);var t=s("rqVN");Object(t.b)({properties:{recommendGoods:{type:Array,default:[]}}})}})); 
 			}); 	require("packages/collage/components/product-feature/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/components/count-down/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/components/count-down/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/components/count-down/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Cgh/",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"Cgh/":function(t,e,i){i.r(e);var s=i("Fcif"),a=i("rqVN");Object(a.b)({options:{multipleSlots:!0},data:{timeData:{}},properties:{time:{type:Number},cls:{type:String},fontWidth:{type:Number}},methods:{onChange(t){var{days:e,hours:i,minutes:a,milliseconds:r}=this.data.timeData;t.detail.days===e&&t.detail.hours===i&&t.detail.minutes===a&&Math.floor(t.detail.milliseconds/100)===Math.floor(r/100)||this.setYZData({timeData:Object(s.a)({},t.detail,{milliseconds:Math.floor(t.detail.milliseconds/100)})})}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/components/count-down/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/components/qa-block/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/components/qa-block/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/components/qa-block/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("z+zB",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"z+zB":function(r,e,s){s.r(e);var t=s("rqVN");Object(t.b)({properties:{content:{type:Array}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/components/qa-block/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/components/sku-header-price/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/components/sku-header-price/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/components/sku-header-price/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("avk5",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{avk5:function(e,r,t){t.r(r);var a=t("rqVN");Object(a.b)({properties:{extraData:{type:Object,value:{}}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/components/sku-header-price/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/avatar-wrap/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/avatar-wrap/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/avatar-wrap/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("n+og",Object.assign({},require("~/packages/collage/c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"n+og":function(e,t,r){r.r(t);var o=r("7/pW"),i=r("VmHG"),s=r("PbD0"),a=getApp();Object(o.a)({attached(){Object(i.d)(this,["from"],{setSelf:!0}),Object(i.d)(this,["groupInfo"]),Object(i.d)(this,{head(e){var{participants:t,groupInfo:r}=e;return r.totalNum>5?t.slice(0,3):t},foot(e){var{participants:t,groupInfo:r}=e;return r.totalNum>5?t.slice(-2):[]}}),Object(i.b)(this,["SET_MEMBER_LIST_FROM","TOGGLE_POPUP"])},methods:{handleClick(){this.data.groupInfo.isJoinedGroup&&(a.logger&&a.logger.log({et:"click",ei:"member_click",en:"团成员头像点击",params:{component:"member",page_type:s.j.pt(this.from)}}),this.SET_MEMBER_LIST_FROM({from:"normal"}),this.TOGGLE_POPUP({name:"showMemberList",data:!0}))}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/avatar-wrap/rt/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/btns-wrap/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/btns-wrap/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/btns-wrap/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("N7Og",Object.assign({},require("~/packages/collage/c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{N7Og:function(e,i,t){t.r(i);var a=t("Fcif"),o=t("7/pW"),s=t("VmHG"),r=t("PbD0"),n=t("y2LP"),c=getApp();Object(o.a)({attached(){Object(s.d)(this,["groupInfo","isOngoing","card","goods","isCardTaken","isMemberCard","from","isFetchedSku"],{setSelf:!0}),Object(s.d)(this,{btns(e){var{groupInfo:i={},goods:t={},isOngoing:o,hasJoinedGroup:s,isEnd:n,isAllowOpenGroup:c,isLadder:d,isOld2New:p}=e,u=[r.c.invite,r.c.join,r.c.joinOther,r.c.reopening,r.c.buy].filter(e=>!!e.checkEnable(Object(a.a)({},i,{isOngoing:o,hasJoinedGroup:s,isEnd:n,isAllowOpenGroup:c,isLadder:d,isOld2New:p}),t));return(u.find(e=>"buy"===e.type)||0===u.length)&&u.push(r.c.toShop),u.map(e=>Object(a.a)({},e,{action:e.action.bind(this)}))}}),Object(s.b)(this,["SET_MEMBER_LIST_FROM","TOGGLE_POPUP","SET_IS_CREATE_GROUPON","SET_USER_INFO","SET_IS_JOIN_OTHER_GROUPON","resolveNewCustomerGroupon","getSkuData"])},ready(){var{isOngoing:e,groupInfo:i}=this;i.isJoinedGroup&&e&&this.TOGGLE_POPUP({name:"showInvitePopup",data:!0}),e&&!i.isJoinedGroup&&c.logger&&c.logger.log({et:"view",ei:"join_view",en:"立即参团按钮曝光",pt:"groupon",pi:i.activityId,params:{page_type:r.j.pt(this.from)}})},methods:{handleClick(e){var{type:i}=Object(a.a)({},e.target.dataset),{type:t}=Object(a.a)({},e.detail);(r.c[t]||r.c[i]).action.bind(this)(e)},fetchGoodsDetail(){var{card:e,goods:i,isCardTaken:t,isMemberCard:a,groupInfo:o}=this;if(""!==i.alias)if(a){wx.showToast({title:"加载中",icon:"loading"});var s=e.sku[0],{createGroupon:r}=this,c={id:o.activityId,price:100*i.price[0]+i.price[1],alias:o.groupAlias,activityType:o.activityType};t?wx.showToast({title:"你已持有该会员卡，无法参与拼团",icon:"none"}):Object(n.c)(s,r,c)}else this.isFetchedSku?this.TOGGLE_POPUP({name:"showSkuModal",data:!0}):this.getSkuData()},onGetUserInfo(e){var i,{detail:t}=e,a="神秘用户",o="https://img01.yzcdn.cn/public_files/2018/09/07/af3aa756277cb619b9eb6062ec46cf57.png";t.userInfo&&(t.userInfo.nickName&&(a=t.userInfo.nickName),t.userInfo.avatarUrl&&(o=t.userInfo.avatarUrl)),(i=o,c.downloadFile({url:i}).then(e=>e.tempFilePath)).then(e=>{this.SET_USER_INFO({nickName:a,avatarUrl:e})})}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/btns-wrap/rt/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/fission-tips/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/fission-tips/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/fission-tips/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("rsJC",Object.assign({},require("~/packages/collage/c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{rsJC:function(e,r,s){s.r(r);var o=s("7/pW"),t=s("VmHG"),i=s("88p9");Object(o.a)({data:{couponNum:0,showFission:!1},attached(){Object(t.d)(this,["groupInfo","orderNo"],{setSelf:!0})},ready(){this.orderNo&&this.tryCreateAndGetFission()},methods:{handleClick(){wx.navigateTo({url:"/packages/ump/fission/index?sharer=true&order_no="+this.groupInfo.orderNo})},tryCreateAndGetFission(){Object(i.b)(this.orderNo).then(e=>{this.setYZData({showFission:!!(e&&e.id>0),couponNum:e?e.quantity:0})})}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/fission-tips/rt/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/going-list/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/going-list/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/going-list/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("W5Gj",Object.assign({},require("~/packages/collage/c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{W5Gj:function(e,t,r){r.r(t);var o=r("7/pW"),s=r("VmHG"),a=r("PbD0"),i=getApp();Object(o.a)({attached(){Object(s.d)(this,["from"],{setSelf:!0}),Object(s.d)(this,["ongoingGroup"]),Object(s.d)(this,{show(e){var{ongoingGroup:t,isSoldOut:r}=e;return!r&&t&&t.length>0}})},ready(){this.data.show&&i.logger&&i.logger.log({et:"view",ei:"coutuan",en:"凑团组件曝光",params:{page_type:a.j.pt(this.from),component:"coutuan"}})},methods:{handleClick(e){this.triggerEvent("next",e.target.dataset),i.logger&&i.logger.log({et:"click",ei:"coutuan_click",en:"凑团点击",params:{component:"coutuan",page_type:a.j.pt(this.from)}})}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/going-list/rt/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/goods-wrap/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/goods-wrap/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/goods-wrap/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("65tC",Object.assign({},require("~/packages/collage/c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"65tC":function(r,e,o){o.r(e);var a=o("7/pW"),s=o("2wjL"),i=o("VmHG"),t=o("PbD0");Object(a.a)({externalClasses:["custom-class","goods-class"],properties:{goods:{type:Object,value:{}}},data:{showOfficialTag:!1,showBrandTag:!1,oldShopTagImg:""},attached(){Object(i.d)(this,["shareUserId","shareGroupId","groupInfo","shopConfig"],{setSelf:!0}),Object(i.d)(this,{url(r){var{shareUserId:e,shareGroupId:o,groupInfo:a={},goods:i}=r,{activityType:n}=a;return n===t.a.LADDER?i.url:s.a.add(i.url,{shareUserId:e,shareGroupId:o})},showPrice(r){var{couponPrice:e,price:o}=r.goods,a=(e||o.join(".")).split("起");return(""+ +a[0]).split(".").concat(a.length>1?["起"]:[])},goodsPrice(r){var{couponPrice:e,price:o}=r.goods;return Object(t.i)(e||o.join("."))},showOriginPrice:r=>Object(t.i)(r.goods.originPrice),showGroupBargin(r){var{groupInfo:e}=r,{groupId:o,groupType:a,drainageInfo:s}=e;return o&&a===t.e&&s},showOfficialTag(r){var{principalCertType:e}=r.shopConfig;return 2==+e||5==+e},showBrandTag(r){var{FLAGSHIP:e,EXCLUSIVE:o,BOUTIQUE:a,SHOPPING:s,CHAIN:i}=t.b;return[e,o,a,s,i].includes(+r.shopConfig.brandCertType)},oldShopTagImg(r){var{showOfficialTag:e,showBrandTag:o}=r,{shopOperateDurationTagSwitch:a,shopOperateDurationYears:s}=r.shopConfig;return e&&o?"":+a&&+s?t.g[Math.min(+s,20)]:""}})}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/goods-wrap/rt/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-block/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-block/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-block/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("WlAA",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{WlAA:function(t,a,s){s.r(a);var e=s("VmHG"),r=s("7/pW"),o=s("QLod"),i=Object(o.e)()||0;Object(r.a)({data:{curComps:[]},attached(){Object(e.d)(this,["ready","goods","groupInfo","from","isOngoing","isJoinedGroup","shareQuery"]),Object(e.d)(this,{topBarStyle(t){var{from:a}=t;return"margin-top: "+("pay"===a?12:i+56)+"px"}});var{goods:t,groupInfo:a}=this;this.setCollageDate(t,a)},observers:{"goods, groupInfo":function(t,a){this.setCollageDate(t,a)},ready(t){t&&(this.setCurComps(),this.ctx.event.emit("ready"))}},methods:{setCollageDate(t,a){void 0===t&&(t={}),void 0===a&&(a={});var{goodsId:s=""}=t,{gapNum:e=""}=a;this.ctx&&(this.ctx.data.getCollageDate={goodsId:s,gapNum:e})},setCurComps(){var{groupInfo:t,isOngoing:a}=this.data,{isJoinedGroup:s}=t,e=[];e=s?a&&s?["status-title","btns-wrap","avatar-wrap"]:["status-title","avatar-wrap","btns-wrap"]:["avatar-wrap","status-title","btns-wrap"],this.setData({curComps:e})}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-block/rt/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-sku/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-sku/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-sku/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+6kf",Object.assign({},require("~/packages/collage/c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"+6kf":function(e,t,i){i.r(t);var o=i("Fcif"),a=i("7/pW"),s=i("VmHG"),r=i("8B9M"),c=i("KQ2A"),u=i("PbD0"),d=i("88p9"),n=Object(r.a)();Object(a.a)({attached(){Object(s.d)(this,["sku","goods","groupInfo","showSkuModal","createGroupon","extraData"]),Object(s.d)(this,["joinOther","joinOtherAlias"],{setSelf:!0}),Object(s.b)(this,["TOGGLE_POPUP","SET_SKU_EXTRA_DATA"])},methods:{onSkuSelected(e){var{goods:t}=this.data,{selectedSkuComb:i}=e.detail,{actPrice:o,actCouponPrice:a}=this.data.extraData;if(i){o=(o=t.skuInfo[i.id]/100).toFixed(2);var s=t.skuPrices[i.id];a=s.couponActivityId?(s.unitPromotionPrice/100).toFixed(2):null}else o=t.skuPrice,a=t.couponPrice;this.SET_SKU_EXTRA_DATA({name:"skuPrice",data:o}),this.SET_SKU_EXTRA_DATA({name:"skuCouponPrice",data:a})},onSkuClose(){this.TOGGLE_POPUP({name:"showSkuModal",data:!1})},onBuy(e){var t=n.getKdtId(),{messages:i,selectedNum:a,selectedSkuValues:s,selectedSkuComb:{id:r,price:p}}=e.detail,{createGroupon:l,goods:m,groupInfo:h}=this.data,{goodsId:P}=m,{activityId:k,groupAlias:v,activityType:A,totalNum:b}=h,j=this.joinOther?this.joinOtherAlias:v,O=[Object(o.a)({kdtId:t,goodsId:P,skuId:r,num:a,price:Number(p)},i,{skuName:s,bizTracePointExt:"",activityAlias:l?"":j,activityType:A,activityId:Number(k)})],S={kdtId:t,isGroupon:!0,activityAlias:l?"":j,createGroupon:l,activityType:A,activityId:Number(k),umpStepPerson:b};return A===u.a.LADDER&&(S.umpStepPerson=b),new Promise(e=>{var{skuPrices:t}=m,i=t[r]&&t[r].couponActivityId||"";if(!i)return e();Object(d.j)({couponId:i}).then(()=>(S.preToastDesc="你已领取推荐优惠券，下单享优惠",e())).catch(function(t){void 0===t&&(t={msg:"领取失败"});var{msg:i}=t;return S.preToastDesc=i,e()})}).then(()=>{Object(c.c)({goodsList:O,extraData:S})})}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/groupon-sku/rt/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/header-receive-block/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/header-receive-block/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/header-receive-block/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("bJ4l",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{bJ4l:function(e,s,t){t.r(s);var i=t("7/pW"),o=t("VmHG");Object(i.a)({data:{showPopup:!1},attached(){Object(o.d)(this,["groupInfo","isOngoing"],{setSelf:!0}),Object(o.d)(this,{title(e){var{groupInfo:s}=e,{receiveStatus:t,isHead:i}=s;return i?1===t?"若团员选择团长代收，团员商品将发货给你":"团员购买的商品由团长代收":"你的包裹由团长代收"},enable(e){var{groupInfo:s}=e,{receiveStatus:t,isJoinedGroup:i,isChooseAgencyReceive:o,isHead:r}=s;return t&&i&&(o||r)}}),Object(o.b)(this,["SET_MEMBER_LIST_FROM","TOGGLE_POPUP"])},methods:{togglePopup(){var{isHead:e,isChooseAgencyReceive:s}=this.groupInfo;this.isOngoing&&e?this.setYZData({showPopup:!this.data.showPopup}):(this.SET_MEMBER_LIST_FROM({from:!e&&s?"member":"normal"}),this.TOGGLE_POPUP({name:"showMemberList",data:!0}))}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/header-receive-block/rt/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/membercard-rights/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/membercard-rights/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/membercard-rights/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3S1e",Object.assign({},require("~/packages/collage/c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"3S1e":function(e,t,r){r.r(t);var i=r("7/pW"),s=r("VmHG"),a=r("JQZX"),h=r("y2LP");Object(i.a)({data:{isSwipe:!1,rights:{},groupInfo:{}},observers:{rightList(e){if(Object.keys(e).length>0){var t=this.generateRightList(e),r=this.sliceArr(t,4);this.setYZData({rights:r})}}},attached(){Object(s.d)(this,["isMemberCard","groupInfo","rightList"])},methods:{generateRightList(e){var t=[],r=h.a;return Object(a.a)(e,(e,t)=>{if(e.get){if(!e.detail)return!0;r[t]&&(r[t].desc=r[t].desc.replace(/#detail#/g,e.detail))}else delete r[t]}),Object(a.a)(r,e=>{t.push(e)}),t},sliceArr(e,t){for(var r=[],i=0;i<Math.ceil(e.length/t);i++){var s=i*t,a=s+t;r.push(e.slice(s,a))}return r},onChange(){this.setYZData({isSwipe:!this.data.isSwipe})}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/membercard-rights/rt/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/order-block/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/order-block/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/order-block/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9eO5",Object.assign({},require("~/packages/collage/c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"9eO5":function(r,e,o){o.r(e);var s=o("7/pW"),d=o("VmHG"),a=o("PbD0");Object(s.a)({data:{groupInfo:{},goods:{}},attached(){Object(d.d)(this,["groupInfo","goods"]),Object(d.d)(this,{url:r=>(r.goods.goodsType===a.k&&r.card.alias,"/packages/trade/order/result/index?orderNo="+r.groupInfo.orderNo)})}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/order-block/rt/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/recommend-block/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/recommend-block/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/recommend-block/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wP4x",Object.assign({},require("~/packages/collage/c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{wP4x:function(e,t,o){o.r(t);var r=o("Fcif"),a=o("VmHG"),i=o("1Uvd"),s=o("xyw3"),d=o("a1Mm"),n=o("7/pW"),c=o("OPDa"),g=o("88p9"),m=o("PbD0"),p=getApp();Object(n.a)({data:{recommendGoods:[]},observers:{"groupInfo.recommendGoodsInfo":function(e){e&&this.getList()}},attached(){Object(a.d)(this,["from"],{setSelf:!0}),Object(a.d)(this,["ready","groupInfo"])},methods:{getBannerId:e=>c.a.getPageSpmTypeId()+"~grouponRecommend~"+e+"~"+Object(i.a)(8),getList(){var e=this,{type:t=0,goodsIdList:o=[]}=this.data.groupInfo.recommendGoodsInfo||{};if(1!==t||o.length){var a={type:t,ids:JSON.stringify(o),scene:"pay"===this.data.from?"wsc~group~ps":"wsc~group~ad"};Object(g.e)(a).then(function(o){void 0===o&&(o=[]);var a=o.filter(e=>!e.isVirtual).map(e=>Object(r.a)({},e,{price:Object(s.a)(e.price).toYuan(),imageUrl:Object(d.a)(e.imageUrl,"!340x0.jpg")}));e.setYZData({recommendGoods:a}),0===t&&(a||[]).forEach((t,o)=>{p.logger&&p.logger.log({et:"view",ei:"view",en:"商品曝光",params:{component:"recommend",page_type:m.j.pt(e.from),alg:t.algs,banenr_id:e.getBannerId(o+1),goods_id:t.id,item_type:"goods",item_id:t.id}})})})}}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/recommend-block/rt/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/rules-block/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/rules-block/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/rules-block/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("SayA",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{SayA:function(a,t,e){e.r(t);var s=e("7/pW"),r=e("VmHG");Object(s.a)({data:{popShow:!1,qaContent:[]},attached(){Object(r.d)(this,{qaContent(a){var t=[{q:"什么是多人拼团？",a:"多人拼团（以下简称：拼团）是指由多人一起拼单购买的团购活动，通过拼团买家可以享受比一般网购更低的折扣。"},{q:"怎样算拼团成功？",a:"在拼团有效期内找到满足人数的用户参加拼团，即可算拼团成功。"},{q:"拼团失败，怎样退款？",a:"若拼团有效期内没有凑齐人数，即算作拼团失败。系统会自动将所支付的货款原路退回，具体到账时间以各银行为准。"}];return a.isLadder&&(t[0]={q:"什么是阶梯拼团？",a:"阶梯拼团（以下简称：拼团）是指在团长发起拼团时，选择指定的参团人数，邀请对应数量好友拼单购买的团购活动，参团人数越多，价格折扣越低。"}),a.isOld2New&&t.push({q:"怎么算作新用户？",a:"若用户未在店铺内有进行中的订单或已成交的订单则视为新用户。"}),t},qaImage:a=>a.isOld2New?"https://img01.yzcdn.cn/upload_files/2021/07/05/FrjRmg-OkxVIVRAwecx4aAatY_cG.png":"https://img01.yzcdn.cn/upload_files/2021/07/05/FhhyamtrA1brzM8wdbW3Eu1SfF9D.png"})},methods:{togglePopup(){this.setYZData({popShow:!this.data.popShow})}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/rules-block/rt/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/share-poster/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/share-poster/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/share-poster/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("mdUF",Object.assign({},require("~/packages/collage/c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"5tio":function(e,t,s){s.d(t,"a",function(){return i});var a=s("8B9M"),o=Object(a.a)(),i=e=>{var t=(o.logger.getGlobal()||{}).user||{},s={is_share:1,share_cmpt:e};return t.uuid&&(s.from_uuid=t.uuid||""),s}},VQj9:function(e,t,s){t.a=e=>new Promise((t,s)=>{wx.getSetting({success:a=>{a.authSetting[e]?t():wx.authorize({scope:e,success:t,fail:s})},fail:s})})},mdUF:function(e,t,s){s.r(t);var a=s("Fcif"),o=s("7/pW"),i=s("VmHG"),r=s("VQj9"),c=s("fZnw"),h=s("5tio"),n=s("88p9"),g=s("PbD0"),l=getApp();Object(o.a)({data:{shareTime:0,isShowInvitePost:!1,shareImgSrc:"",actions:[{name:"微信",icon:"wechat",type:"share",openType:"share"},{name:"分享海报",icon:"poster",type:"poster"}]},observers:{showInvitePopup(e){e&&l.logger&&l.logger.log({et:"view",ei:"sharecard",en:"分享组件曝光",params:{page_type:g.j.pt(this.from),component:"sharecard"}})}},attached(){Object(i.d)(this,["showInvitePopup","isMemberCard","groupInfo"]),Object(i.d)(this,["card","shopLogo","shopName","goods","shareQuery","from"],{setSelf:!0}),this.shareParams=Object(h.a)("poster"),Object(i.b)(this,["TOGGLE_POPUP"])},methods:{getPoster(){var{isMemberCard:e}=this.data,{shopName:t,shopLogo:s,goods:o,card:i={}}=this,{price:r,originPrice:c,picture:h,title:g,alias:p}=o,d=Object(a.a)({},this.shareQuery,this.shareParams),m=+r[1][1]?r[1]:r[1][0],u={alias:p,page:"packages/collage/groupon/detail/index",isMemberCard:e,query:d,shopLogo:s,shopName:t,cardName:i.name||"",goods:{priceInYuan:r[0],priceInFen:m,originPrice:c,title:g,picture:h}};wx.showLoading({title:"正在生成"}),Object(n.g)(u).then(e=>{return e.img?(t=e.img,l.downloadFile({url:t}).then(e=>e.tempFilePath)):Promise.reject();var t}).then(e=>{wx.hideLoading(),this.setYZData({shareImgSrc:e,isShowInvitePost:!0}),this.onClose()}).catch(()=>{wx.hideLoading(),wx.showToast({title:"生成海报失败",icon:"none"})})},clickSaveImage(){var{shareImgSrc:e}=this.data;e&&(wx.showLoading({title:"保存中"}),Object(r.a)("scope.writePhotosAlbum").then(()=>{Object(c.c)(wx.saveImageToPhotosAlbum)({filePath:e}).then(()=>{wx.hideLoading(),wx.showToast({title:"保存成功",icon:"success",duration:2e3}),this.closeInvitePostModal()}).catch(()=>{wx.hideLoading(),wx.showToast({title:"保存失败",icon:"none",duration:2e3})})}).catch(()=>{wx.hideLoading(),wx.showModal({content:"需要同意将分享图片保存到相册，点击确定后跳转至设置页操作",success:e=>{e.cancel||wx.openSetting({success:e=>{var{authSetting:t}=e;t["scope.writePhotosAlbum"]&&this.clickSaveImage()}})}})}))},closeInvitePostModal(){this.setYZData({isShowInvitePost:!1})},onSelect(e){this.onClose();var{type:t}=e.detail;if("poster"===t&&(l.logger&&l.logger.log({et:"click",ei:"share",en:"分享",params:{share_cmpt:"poster"}}),l.logger&&l.logger.log({et:"click",ei:"bill_click",en:"海报点击",params:{component:"sharecard",is_first_share:this.data.shareTime>0,page_type:g.j.pt(this.from)}})),"share"===t)return l.logger&&l.logger.log({et:"click",ei:"wx_click",en:"微信好友点击",params:{component:"sharecard",is_first_share:this.data.shareTime>0,page_type:g.j.pt(this.from)}}),void this.setYZData({shareTime:1});this.getPoster()},onClose(){this.TOGGLE_POPUP({name:"showInvitePopup",data:!1})}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/share-poster/rt/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/status-title/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/status-title/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/status-title/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("63mC",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"63mC":function(r,e,i){i.r(e);var s=i("7/pW"),t=i("VmHG");Object(s.a)({attached(){Object(t.d)(this,["groupInfo","isOngoing"]),Object(t.d)(this,{title(r){var{isGroupOnSuccess:e,isGroupOnFailed:i,isJoinedGroup:s}=r.groupInfo;return e?s?"恭喜你，拼团成功":"拼团已满":r.isEnd?"活动已结束":i?"人数不足，拼团失败":void 0}})}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/status-title/rt/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/trade-carousel/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/extensions/groupon-block/widgets/trade-carousel/rt/index.js';	define("packages/collage/groupon/detail/extensions/groupon-block/widgets/trade-carousel/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hNyg",Object.assign({},require("~/packages/collage/c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{hNyg:function(e,t,s){s.r(t);var i=s("7/pW"),r=s("QLod"),a=s("4gWL"),o=s("VmHG"),d=s("Eagg"),h=Object(r.e)()||0;Object(i.a)({behaviors:[a.a],data:{tradeRecords:[],isChannels:Object(d.b)()},observers:{tradeRecordsV2(e){setTimeout(()=>{this.startAnimation(e)},20)}},attached(){Object(o.d)(this,["tradeRecordsV2"]),Object(o.d)(this,{topBarHeight:e=>e.tradeCarousel.fixedTop+h,visible:e=>e.tradeCarousel.visible}),Object(o.b)(this,["fetchTradeRecords"])},ready(){this.fetchTradeRecords&&this.fetchTradeRecords()},detached(){clearTimeout(this.tid)},methods:{startAnimation(e){void 0===e&&(e=[]);var{length:t}=e;if(t){var s=(t,i,r)=>{var a=t===i-1?0:t+1,o=e.map(e=>(e.showEnter=!1,e.showLeave=!1,e));this.setYZData({__isAnimation:!0,tradeRecords:o},()=>{this.move(o,t,r,()=>{s(a,i)})})};s(0,t,!0)}},move(e,t,s,i){var r=s?0:500;this.timeoutPromise(this.moveIn.bind(this,{tradeRecords:e,index:t}),r).then(()=>this.timeoutPromise(this.moveOut.bind(this,{tradeRecords:e,index:t}),1e3)).then(()=>{this.timeoutPromise(i,500)})},timeoutPromise(e,t){return new Promise(s=>{this.tid=setTimeout(()=>{e(),s()},t)})},moveIn(e){var{tradeRecords:t,index:s}=e,i=t[s];i.showEnter=!0,i.showLeave=!1,this.setYZData({__isAnimation:!0,["tradeRecords["+s+"]"]:i})},moveOut(e){var{tradeRecords:t,index:s}=e,i=t[s];i.showEnter=!1,i.showLeave=!0,this.setYZData({__isAnimation:!0,["tradeRecords["+s+"]"]:i})}}})}})); 
 			}); 	require("packages/collage/groupon/detail/extensions/groupon-block/widgets/trade-carousel/rt/index.js");
 		__wxRoute = 'packages/collage/lottery/detail/components/share-poster/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/lottery/detail/components/share-poster/index.js';	define("packages/collage/lottery/detail/components/share-poster/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("e3mj",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"5tio":function(e,t,o){o.d(t,"a",function(){return r});var a=o("8B9M"),s=Object(a.a)(),r=e=>{var t=(s.logger.getGlobal()||{}).user||{},o={is_share:1,share_cmpt:e};return t.uuid&&(o.from_uuid=t.uuid||""),o}},VQj9:function(e,t,o){t.a=e=>new Promise((t,o)=>{wx.getSetting({success:a=>{a.authSetting[e]?t():wx.authorize({scope:e,success:t,fail:o})},fail:o})})},e3mj:function(e,t,o){o.r(t);var a=o("Fcif"),s=o("rqVN"),r=o("VQj9"),i=o("fZnw"),l=o("kVA8"),n=o("5tio"),c=o("lRMv"),u=Object(n.a)("poster"),d=getApp();Object(s.b)({options:{multipleSlots:!0},properties:{pageUrl:{type:String,value:""},shopLogo:{type:String,value:""},shopName:{type:String,value:""},goods:{type:Object,value:{}},pageQuery:{type:Object,value:{}},userInfo:{type:Object,value:{}},showPopup:{type:Boolean,value:!1},umpAlias:{type:String,value:""}},data:{isShowInvitePost:!1,shareImgSrc:"",loadedThumbUrl:"",loadedQrCodeUrl:"",actions:[{name:"邀请好友参团",type:"share"},{name:"生成邀请海报",type:"poster"}]},methods:{closeInvitePostModal(){this.setYZData({isShowInvitePost:!1})},clickSaveImage(){var{data:{shareImgSrc:e}}=this;e&&(wx.showLoading({title:"保存中"}),Object(r.a)("scope.writePhotosAlbum").then(()=>{Object(i.c)(wx.saveImageToPhotosAlbum)({filePath:e}).then(()=>{wx.hideLoading(),wx.showToast({title:"保存成功",icon:"success",duration:2e3}),this.closeInvitePostModal()}).catch(()=>{wx.hideLoading(),wx.showToast({title:"保存失败",icon:"none",duration:2e3})})}).catch(()=>{wx.hideLoading(),wx.showModal({content:"需要同意将分享图片保存到相册，点击确定后跳转至设置页操作",success:e=>{e.cancel||wx.openSetting({success:e=>{var{authSetting:t}=e;t["scope.writePhotosAlbum"]&&this.clickSaveImage()}})}})}))},drawShareImage(){var{goods:e,userInfo:t,loadedQrCodeUrl:o,loadedThumbUrl:a}=this.data,s={ctx:wx.createCanvasContext("invitePostCanvasId",this),goods:e,userInfo:t,loadedThumbUrl:a,loadedQrCodeUrl:o,loadedBgUrl:this.loadedBgUrl,loadedGrouponIcon:this.loadedGrouponIcon};this.drawNormalPostal(s)},getPoster(){var{goods:e,pageUrl:t,pageQuery:o,umpAlias:s}=this.data,{originPrice:r,picture:i,title:n}=e,h={page:t,query:Object(a.a)({},o,u,c.i,{umpAlias:s,fromShare:1}),goods:{originPrice:r,title:n,picture:i}};wx.showLoading({title:"正在生成"}),Object(l.b)(h).then(e=>{return t=e.img,d.downloadFile({url:t}).then(e=>e.tempFilePath);var t}).then(e=>{wx.hideLoading(),this.setYZData({shareImgSrc:e,isShowInvitePost:!0})}).catch(()=>{wx.hideLoading(),wx.showToast({title:"生成海报失败",icon:"none"})})},onSelect(e){this.onClose();var{type:t}=e.currentTarget.dataset;"poster"===t&&d.logger&&d.logger.log({et:"click",ei:"share",en:"分享",params:{share_cmpt:"poster"}}),"share"!==t&&this.getPoster()},onClose(){this.triggerEvent("close",!1)}}})}})); 
 			}); 	require("packages/collage/lottery/detail/components/share-poster/index.js");
 		__wxRoute = 'packages/collage/lottery/detail/components/sku-header-price/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/lottery/detail/components/sku-header-price/index.js';	define("packages/collage/lottery/detail/components/sku-header-price/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("pe62",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{pe62:function(e,r,t){t.r(r);var s=t("rqVN");Object(s.b)({properties:{extraData:{type:Object,value:{}}}})}})); 
 			}); 	require("packages/collage/lottery/detail/components/sku-header-price/index.js");
 		__wxRoute = 'packages/collage/rt/wsc-tee-dc-navigation-bar-local/rt/NavigationBar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/rt/wsc-tee-dc-navigation-bar-local/rt/NavigationBar.js';	define("packages/collage/rt/wsc-tee-dc-navigation-bar-local/rt/NavigationBar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("QdkW",Object.assign({},require("~/v.js").modules,{QdkW:function(t,a,e){e.r(a);var i=e("YeA1"),o={data:()=>({title:"",openCustomNav:!0,navigationBarConfigData:{}}),created(){Object(i.b)(this,["title","openCustomNav","navigationBarConfigData"])},methods:{getHeight(t){this.ctx&&this.ctx.data&&(this.ctx.data.topNavHeight=t.detail)}},ud:!0},r=e("9ZMt");a.default=r.default.component(o)}})); 
 			}); 	require("packages/collage/rt/wsc-tee-dc-navigation-bar-local/rt/NavigationBar.js");
 		__wxRoute = 'packages/collage/lottery/detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/lottery/detail/index.js';	define("packages/collage/lottery/detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("YUZ+",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"5tio":function(t,e,a){a.d(e,"a",function(){return r});var i=a("8B9M"),o=Object(i.a)(),r=t=>{var e=(o.logger.getGlobal()||{}).user||{},a={is_share:1,share_cmpt:t};return e.uuid&&(a.from_uuid=e.uuid||""),a}},PidN:function(t,e,a){a.d(e,"a",function(){return s});var i=a("Fcif"),o=a("lRMv"),r=getApp();function s(t,e,a,s,n){if(void 0===t&&(t={}),void 0===n&&(n={}),!a||!e||!s)return r.logger.appError({name:u||"umpEnterShop_without_necessary_params",message:d||"调用进店方法缺少必要参数",detail:{umpType:a,umpAlias:e,redirectUrl:s,appVersion:r.getVersion(),launchOption:wx.getLaunchOptionsSync()}}),Promise.reject();var{logName:u,logMsg:d}=n;return Object(o.g)(Object(i.a)({},t,{umpAlias:e,umpType:a,redirectUrl:s}))}},"YUZ+":function(t,e,a){a.r(e);var i=a("Fcif"),o=a("qJXH"),r=a("v6dD"),s=a("2wjL"),n=a("a1Mm"),u=a("hHpg"),d=a("taYb"),l=a("RY8z"),c=a("PidN"),p=a("KQ2A"),h=a("5tio"),g=a("dWJr"),m=a("kVA8"),v=a("xyw3"),w=a("lRMv"),y=getApp(),I=Object(h.a)("native_custom"),b=0;Object(o.b)({data:{id:null,status:null,showRules:!1,showInvitePopup:!1,showSkuModal:!1,shareVisible:!1,lotteryVisible:!1,isJoinedGroup:!1,statusString:"",couponName:"",grouponTip:"",advertTip:"",loadedBgUrl:"",phone:"",prizeIcon:"",collageTitle:"拼团剩余时间",userInfo:{},messageConfig:{},activityCountdown:{day:"0",hour:"00",minute:"00",second:"00"},groupCountdown:{hour:"00",minute:"00",second:"00"},sku:{},extraData:{useCustomHeaderPrice:!0},pageQuery:{},activity:{},groupItem:{},goods:{},operationBtns:[],participants:[],recommendGoods:[],actions:[{name:"邀请好友参团",type:"share"},{name:"生成邀请海报到相册",type:"poster"}],isPriceCalendar:!1,priceCalendarData:{priceBarList:[],selected:null,activeSkuId:null},showFollowPopup:!1,followExtraData:{}},onLoad(t){var{umpAlias:e="",order_no:a="",group_alias:i="",activity_id:o=""}=t;this.$log={act_type:"23",act_id:o},this.setYZData({id:o,pageQuery:t}),this.groupAlias=i,this.orderNo=a;var r=s.a.add("/"+this.__route__,t);Object(c.a)(t,e,"luckyDrawGroup",r,{name:"luckyDrawGroup_without_ump_alias",message:"0元抽奖活动页缺少必要参数"}).then(()=>{this.initData()}).catch(()=>{this.initData()})},onShow(){var{status:t}=this.data;2===t&&wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#bcbab9"})},onHide(){clearInterval(this.activityCountdownTimer),clearInterval(this.groupCountdownTimer)},onUnload(){clearInterval(this.activityCountdownTimer),clearInterval(this.groupCountdownTimer)},onShareAppMessage(){var{pageQuery:t={},goods:e,userInfo:a,activity:o={}}=this.data,r=a.nickName||"",n=o.activityAlias||"";t.fromShare=1;var d=s.a.add("/packages/collage/lottery/detail/index",Object(i.a)({},I,t,w.i,{umpAlias:n})),l=r+"邀请你一起免费抽"+e.title+"，快来试下手气吧！",c=this.originPicture;return this.updateShareMenu(),{title:l,path:d,imageUrl:c,success(){Object(u.a)({message:"已成功发送邀请，分享到3个微信群，拼团成功率高达98%",selector:"#van-toast"})}}},onPullDownRefresh(){this.initData()},initData(){var{groupAlias:t}=this,{orderNo:e}=this;u.a.loading("数据加载中"),Object(g.a)({groupAlias:t,orderNo:e}).then(t=>{u.a.clear(),this.actionAfterInitData(t)}).catch(t=>{160701301===Number(t.code)&&b<3?(b++,setTimeout(()=>{this.initData()},500)):(wx.showToast({title:t.msg,icon:"none",duration:1e3}),setTimeout(()=>{wx.stopPullDownRefresh()},500))})},actionAfterInitData(t){var{orderNo:e}=this,{goodsItem:a={},activity:o}=t;2===t.groupItem.status&&wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#bcbab9"}),this.originPicture=Object(n.a)(a.picture),t.goodsItem=Object(i.a)({},a,{price:["0","00"],originPrice:a.price,picture:Object(n.a)(a.picture,"!220x0.jpg"),url:"/packages/goods/lucky-draw-group/index?alias="+a.alias+"&activityId="+o.id+"&type=luckyDrawGroup"}),t.groupParticipationList.forEach(t=>{t.profilePicture=Object(n.a)(t.profilePicture,"!120x120.jpg")}),t.sku&&t.sku.stock_num<1&&(t.sku.stock_num=1);var r=t.goodsItem,u=r.ecardExtra&&3==r.ecardExtra.validityType,{pageQuery:l}=this.data,c={bizCode:9,bizSubCode:0,activityKey:o.activityAlias,feature:Object(i.a)({},l,{groupAlias:this.groupAlias}),targetImg:this.originPicture,targetUrl:s.a.add("/"+this.__route__,l)};this.setYZData({phone:t.hotline,isJoinedGroup:t.isJoinedGroup,activity:o,goods:r,isPriceCalendar:u,ownParticipation:t.ownParticipation||{},participants:t.groupParticipationList,groupItem:t.groupItem,couponName:t.couponItem?t.couponItem.title:"",lotteryVisible:!!t.activity.solved&&(1===t.groupItem.status||3===t.groupItem.status)&&t.isJoinedGroup,sku:d.a.toCamelCase(t.sku),collageTitle:t.collageTitle,statusString:t.statusString,status:t.groupItem.status,advertTip:t.advertTip,grouponTip:t.grouponTip,operationBtns:t.operationBtns,orderNo:t.ownParticipation?t.ownParticipation.orderNo:e,followExtraData:c}),this.activityCountdownTimer=setInterval(()=>{var t=this.coutdown(this.data.activity.endTime,"activity");this.setYZData({activityCountdown:t})},1e3),this.groupCountdownTimer=setInterval(()=>{var t=this.coutdown(this.data.groupItem.endTime,"group");this.setYZData({groupCountdown:t})},1e3),this.fetchFeatureGoods(o.recommendGoodsInfo),this.getActivityId(t.isJoinedGroup,t.groupItem.status),setTimeout(()=>{wx.stopPullDownRefresh()},500),null!=o&&o.threshold&&this.checkShowFollow(),this.getCalendarInfo()},getActivityId(t,e){if(0===e&&t){var{id:a,endTime:i}=this.data.groupItem;Object(m.c)({activityId:a,activityType:"23",expirationTime:i/1e3}).then(t=>{this.wxActivityId=t.wxActivityId}).catch(t=>{})}},updateShareMenu(){var{remainNum:t,participantNum:e,endTime:a}=this.data.groupItem||{},i=this.wxActivityId,o=a-Date.now()<864e5;i&&o&&wx.updateShareMenu({withShareTicket:!0,isUpdatableMessage:!0,activityId:i,targetState:0,templateInfo:{parameterList:[{name:"member_count",value:""+e},{name:"room_limit",value:""+(e+t)}]}})},getCalendarInfo(t){var e;if(3==(null==(e=this.data.goods.ecardExtra)?void 0:e.validityType)){var a=new Date,i=a.getFullYear(),o=a.getMonth()+1;return new Promise(e=>{y.request({path:"wscshop/goods/list-date.json",query:{beginDate:this.getParamDate(i,o,!0),endDate:this.getParamDate(this.calEndYear(i,o,3),this.calEndMonth(o,3),!1),from:"wsc",itemId:+this.data.goods.id,itemSkuId:t||this.getVirtualSku(),kdtId:y.getKdtId(),activityType:(this.data.goods.activities&&"GROUP_ON_DRAW"===this.data.goods.activities.type?23:0)||0,itemPreOrderTime:this.data.goods.ecardExtra.itemPreOrderTime}}).then(t=>{this.setYZData({priceCalendarData:t}),e(t)}).catch(t=>{Object(u.a)(t.msg)})})}},getVirtualSku(){if(this.data.sku.none_sku)return this.data.sku.collection_id;var t=this.data.sku.tree,e={s1:0,s2:0,s3:0};t.forEach((t,a)=>{e["s"+(a+1)]=t.v[0].id});var a=this.data.sku.list.filter(t=>t.s1==e.s1&&t.s2==e.s2&&t.s3==e.s3),i={s1:a[0].s1,s2:a[0].s2,s3:a[0].s3,price:a[0].price,stockNum:a[0].stock_num,skuId:a[0].id,points:null};return this.setYZData({pcDefaultSku:i}),a[0].id},getParamDate:(t,e,a)=>t+"-"+(e>9?e:"0"+e)+"-"+(a?"01":new Date(t,e,0).getDate()),calEndYear:(t,e,a)=>e>12-a?t+1:t,calEndMonth:(t,e)=>t>12-e?t+e-12:t+e,splitPrice:t=>Number(t/100).toFixed(2).toString().split("."),fetchFeatureGoods(t){void 0===t&&(t={});var{type:e=0,goodsIdList:a=[]}=t;Object(g.c)({type:e,ids:JSON.stringify(a)}).then(t=>{var e=t.filter(t=>!t.isVirtual).map(t=>Object(i.a)({},t,{price:Object(v.a)(t.price).toYuan(),imageUrl:Object(n.a)(t.imageUrl,"!340x0.jpg")}));this.setYZData({recommendGoods:e})})},coutdown(t,e){var a=t-Date.now();a<=0&&clearInterval(this[e+"CountdownTimer"]);return r.a(a).strData},reopening(){this.createGroupon=!0,this.setYZData({showSkuModal:!0})},joinGroup(){var t,e;this.createGroupon=!1,(null==(t=this.data)||null==(e=t.activity)?void 0:e.threshold)&&this.needFollow?this.toggleFollowPopupShow():this.setYZData({showSkuModal:!0})},checkShowFollow(){var t,e;Object(m.a)({bizCode:9,bizSubCode:0,channel:1,activityKey:null==(t=this.data)||null==(e=t.activity)?void 0:e.activityAlias}).then(t=>{this.needFollow=null==t?void 0:t.value})},onBuy(t){var e=y.getKdtId(),{goodsId:a,messages:o,selectedNum:r,selectedSkuComb:{id:s}}=t.detail,{activity:n,groupItem:u,goods:d}=this.data;y.logger&&y.logger.log({et:"click",ei:"click_choujiang",en:"拼团详情页_0元参团抽奖按钮_点击",si:y.getKdtId(),params:Object(i.a)({},this.$log||{})});var l={activityAlias:this.createGroupon?"":u.alias,goodsId:a,num:r,price:Number(0),pay:Number(0),skuId:s,type:d.goodsType},c={kdtId:e,activityId:n.id,activityType:23,orderNo:this.orderNo,postage:0,goodsList:JSON.stringify([l])};Object(g.e)(c).then(t=>{if(t){var d=[Object(i.a)({kdtId:e,goodsId:a,skuId:s,num:r,price:Number(0)},o,{bizTracePointExt:"",activityType:"23",activityId:n.id})],l={kdtId:e,activityAlias:this.createGroupon?"":u.alias,isLuckDraw:!0,createGroupon:this.createGroupon,activityType:"23",activityId:n.id};Object(p.c)({goodsList:d,extraData:l})}}).catch(t=>{wx.showModal({showCancel:!1,content:t.msg,success:()=>{this.setYZData({showSkuModal:!1})}})})},showOrder(){wx.navigateTo({url:"/packages/trade/order/result/index?orderNo="+this.data.orderNo})},showResult(){l.a.navigate({url:"/packages/collage/lottery/result/index?activity_id="+this.data.activity.id})},toShop(){l.a.switchTab({url:"/packages/home/dashboard/index"})},handleClick(t){var{type:e}=t.detail.dataset,a={REOPENING:"reopening",SHOWORDER:"showOrder",SHOWRESULT:"showResult",INVITE:"togglePopupShow",TOSHOP:"toShop",JOIN:"joinGroup"}[e];a&&this[a]()},toggleRulesVisible(){var t=!this.data.showRules;this.setYZData({showRules:t})},toggleLotteryVisible(){var t=!this.data.lotteryVisible;this.setYZData({lotteryVisible:t})},togglePopupShow(){y.logger&&y.logger.log({et:"click",ei:"click_invite",en:"拼团详情页_发起拼团_邀请好友参团_点击"});var t=!this.data.showInvitePopup;this.setYZData({showInvitePopup:t})},customerService(){var t=this.data.phone;wx.makePhoneCall({phoneNumber:t})},onGetUserInfo(t){var e,{detail:a}=t,i="神秘用户",o="https://img01.yzcdn.cn/public_files/2018/09/07/af3aa756277cb619b9eb6062ec46cf57.png";this.setYZData({isNotValid:t.detail&&t.detail.isNotValid}),a.userInfo&&(a.userInfo.nickName&&(i=a.userInfo.nickName),a.userInfo.avatarUrl&&(o=a.userInfo.avatarUrl)),(e=o,y.downloadFile({url:e}).then(t=>t.tempFilePath)).then(t=>{this.setYZData({"userInfo.nickName":i,"userInfo.avatarUrl":t})})},handleSkuClose(){this.setYZData({showSkuModal:!1})},toggleFollowPopupShow(){this.setYZData({showFollowPopup:!this.data.showFollowPopup})}})}})); 
 			}); 	require("packages/collage/lottery/detail/index.js");
 		__wxRoute = 'packages/collage/lottery/result/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/lottery/result/index.js';	define("packages/collage/lottery/result/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("IVDt",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{IVDt:function(e,t,a){a.r(t);var i=a("Fcif"),o=a("qJXH"),r=a("RY8z"),s=a("2wjL"),n=a("a1Mm"),c=a("xyw3"),u=a("dWJr"),p=a("PidN");Object(o.b)({data:{page:2,pageSize:20,total:0,id:null,showCoupon:!1,hasMore:!1,title:"已开奖商品",coupon:{},goods:{},winners:[],recommendGoods:[]},onLoad(e){var{activity_id:t,umpAlias:a}=e,i=s.a.add("/"+this.__route__,e);Object(p.a)(e,a,"luckyDrawGroup",i,{name:"luckyDrawGroup_without_ump_alias",message:"抽奖结果页缺少必要参数"}).then(()=>{this.initData(t)}).catch(()=>{this.initData(t)})},initData(e){this.$log={act_type:"23",act_id:e},this.setYZData({id:e}),Object(u.b)(e).then(t=>{var a=t.isShowCoupon?t.ownParticipation.couponItem:{},{goodsItem:o={}}=t,r=t.count>t.winners.length;this.fetchFeatureGoods(t.recommendGoodsInfo),t.winners.forEach(e=>{e.profilePicture=Object(n.a)(e.profilePicture,"!60x60.jpg")}),t.goodsItem=Object(i.a)({},o,{price:["0","00"],originPrice:o.price,picture:Object(n.a)(o.picture,"!220x0.jpg"),url:"/packages/goods/lucky-draw-group/index?alias="+o.alias+"&activityId="+e+"&type=luckyDrawGroup"}),this.setYZData({coupon:a,hasMore:r,total:t.count,goods:t.goodsItem,winners:t.winners,showCoupon:t.isShowCoupon})}).catch(e=>{wx.showToast({title:e.msg,icon:"none",duration:1e3})})},fetchFeatureGoods(e){void 0===e&&(e={});var{type:t=0,goodsIdList:a=[]}=e;Object(u.c)({type:t,ids:JSON.stringify(a)}).then(e=>{var t=e.filter(e=>!e.isVirtual).map(e=>Object(i.a)({},e,{price:Object(c.a)(e.price).toYuan(),imageUrl:Object(n.a)(e.imageUrl,"!340x0.jpg")}));this.setYZData({recommendGoods:t})}).catch(e=>{})},onClose(){this.setYZData({showCoupon:!1})},showMore(){if(this.data.hasMore){var{id:e,page:t,pageSize:a,winners:i}=this.data;Object(u.d)({activityId:e,page:t,pageSize:a}).then(e=>{e.list.forEach(e=>{e.profilePicture=Object(n.a)(e.profilePicture,"!60x60.jpg")}),i=this.data.winners.concat(e.list),this.setYZData({winners:i,total:e.count,page:t+1,hasMore:e.count>i.length})}).catch(e=>{e&&wx.showToast({title:e,icon:"none",duration:1e3})})}},handleGoHomePage(){r.a.switchTab({url:"/packages/home/dashboard/index"})}})},PidN:function(e,t,a){a.d(t,"a",function(){return s});var i=a("Fcif"),o=a("lRMv"),r=getApp();function s(e,t,a,s,n){if(void 0===e&&(e={}),void 0===n&&(n={}),!a||!t||!s)return r.logger.appError({name:c||"umpEnterShop_without_necessary_params",message:u||"调用进店方法缺少必要参数",detail:{umpType:a,umpAlias:t,redirectUrl:s,appVersion:r.getVersion(),launchOption:wx.getLaunchOptionsSync()}}),Promise.reject();var{logName:c,logMsg:u}=n;return Object(o.g)(Object(i.a)({},e,{umpAlias:t,umpType:a,redirectUrl:s}))}}})); 
 			}); 	require("packages/collage/lottery/result/index.js");
 		__wxRoute = 'packages/collage/groupon/detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/detail/index.js';	define("packages/collage/groupon/detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hlYS",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"5tio":function(e,t,r){r.d(t,"a",function(){return c});var n=r("8B9M"),s=Object(n.a)(),c=e=>{var t=(s.logger.getGlobal()||{}).user||{},r={is_share:1,share_cmpt:e};return t.uuid&&(r.from_uuid=t.uuid||""),r}},GZxp:function(e,t){},NERQ:function(e,t,r){var n=[],s={show:!1,title:"",width:null,theme:"default",message:"",zIndex:100,overlay:!0,selector:"#van-dialog",className:"",asyncClose:!1,beforeClose:null,transition:"scale",customStyle:"",messageAlign:"",overlayStyle:"",confirmButtonText:"确认",cancelButtonText:"取消",showConfirmButton:!0,showCancelButton:!1,closeOnClickOverlay:!1,confirmButtonOpenType:""},c=Object.assign({},s);var a=e=>(e=Object.assign(Object.assign({},c),e),new Promise((t,r)=>{var s,c=(("function"==typeof e.context?e.context():e.context)||(s=getCurrentPages())[s.length-1]).selectComponent(e.selector);delete e.context,delete e.selector,c&&(c.setData(Object.assign({callback:(e,n)=>{"confirm"===e?t(n):r(n)}},e)),wx.nextTick(()=>{c.setData({show:!0})}),n.push(c))}));a.alert=e=>a(e),a.confirm=e=>a(Object.assign({showCancelButton:!0},e)),a.close=()=>{n.forEach(e=>{e.close()}),n=[]},a.stopLoading=()=>{n.forEach(e=>{e.stopLoading()})},a.currentOptions=c,a.defaultOptions=s,a.setDefaultOptions=e=>{c=Object.assign(Object.assign({},c),e),a.currentOptions=c},a.resetDefaultOptions=()=>{c=Object.assign({},s),a.currentOptions=c},a.resetDefaultOptions(),t.a=a},OAel:function(e,t){},OTjV:function(e,t,r){r.d(t,"a",function(){return i});var n=r("Fcif"),s=r("VmHG");function c(e){return()=>e}function a(e){return Object.keys(e).reduce((t,r)=>{var n=e[r];return t[r]=function(){return n(this,this)},t},{})}function o(e){return Object.keys(e).reduce((t,r)=>{var n=e[r];return t[r]=function(){for(var e=this,t=e,r=arguments.length,s=new Array(r),c=0;c<r;c++)s[c]=arguments[c];return n(t,...s)},t},{})}function u(e){return Object.keys(e).reduce((t,r)=>{var n=e[r];return t[r]=function(){for(var e=this,t=(t,r)=>{e[t](r)},r=arguments.length,s=new Array(r),c=0;c<r;c++)s[c]=arguments[c];return n({state:e,getters:e,commit:t,dispatch:t},...s)},t},{})}function i(e){var{state:t,getters:r,actions:i,mutations:l}=e;return Object(s.a)({state:c(t),getters:a(r),actions:Object(n.a)({},u(i),o(l))})}},PidN:function(e,t,r){r.d(t,"a",function(){return a});var n=r("Fcif"),s=r("lRMv"),c=getApp();function a(e,t,r,a,o){if(void 0===e&&(e={}),void 0===o&&(o={}),!r||!t||!a)return c.logger.appError({name:u||"umpEnterShop_without_necessary_params",message:i||"调用进店方法缺少必要参数",detail:{umpType:r,umpAlias:t,redirectUrl:a,appVersion:c.getVersion(),launchOption:wx.getLaunchOptionsSync()}}),Promise.reject();var{logName:u,logMsg:i}=o;return Object(s.g)(Object(n.a)({},e,{umpAlias:t,umpType:r,redirectUrl:a}))}},Q6FB:function(e,t){},gc3r:function(e,t,r){r.d(t,"b",function(){return g}),r.d(t,"a",function(){return f});var n=r("Fcif"),s=r("jA1y"),c=r("vgcL"),a=r("2wjL"),o=r("u8kV"),u=r("rDSc"),i=r("8B9M"),l=function(e,t){e||!1!==t.isNeedShareMore&&this.setYZData({salesman:t})},g=e=>{var t=Object(u.a)(Object(n.a)({},e,{path:e.url}),"url");return Object(s.c)(t)},f=function(e){var{scene:t,sst:r,gst:s,getSalesmanData:u=l,query:f}=e,O=Object(i.a)()||{},d=O.getToken()||{},{route:m="",options:p={}}=Object(o.d)(),b=f||p,j=a.a.add(m,b),h={gst:s=s||Object(c.e)(t),sst:r,sourceUrl:j},{yzUserId:v}=d;Object(c.f)({url:j,logParams:O.logger.getLogParams&&O.logger.getLogParams(),userId:v,request:g}),Object(c.a)(Object(n.a)({},h)),Object(c.b)({},u.bind(this))}},hlYS:function(e,t,r){r.r(t);r("kIbP"),r("HMg8")}})); 
 			}); 	require("packages/collage/groupon/detail/index.js");
 		__wxRoute = 'packages/collage/groupon/join-groups/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/collage/groupon/join-groups/index.js';	define("packages/collage/groupon/join-groups/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("RoTn",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{RoTn:function(r,a,e){e.r(a);var s=e("qJXH"),o=e("2wjL");Object(s.b)({data:{pageUrl:"/wscump/collage/groupon/join-groups"},onLoad(r){var a=o.a.add(this.data.pageUrl,r);this.setYZData({pageUrl:a})}})}})); 
 			}); 	require("packages/collage/groupon/join-groups/index.js");
 	
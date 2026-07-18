$gwx62_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_15 || [];
function gz$gwx62_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([[6],[[7],[3,'classes']],[3,'root']])
Z([[7],[3,'avatar']])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_15=true;
var x=['./packages/async-tee/@y-open/vt/dist/skeleton/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_15_1()
var eRD=_n('view')
var bSD=_v()
_(eRD,bSD)
if(_oz(z,0,e,s,gg)){bSD.wxVkey=1
var oTD=_n('view')
_rz(z,oTD,'class',1,e,s,gg)
var xUD=_v()
_(oTD,xUD)
if(_oz(z,2,e,s,gg)){xUD.wxVkey=1
}
var oVD=_v()
_(oTD,oVD)
if(_oz(z,3,e,s,gg)){oVD.wxVkey=1
}
xUD.wxXCkey=1
oVD.wxXCkey=1
_(bSD,oTD)
}
else{bSD.wxVkey=2
var fWD=_n('slot')
_(bSD,fWD)
}
bSD.wxXCkey=1
_(r,eRD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_15";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-tee/@y-open/vt/dist/skeleton/index.wxml'] = [$gwx62_XC_15, './packages/async-tee/@y-open/vt/dist/skeleton/index.wxml'];else __wxAppCode__['packages/async-tee/@y-open/vt/dist/skeleton/index.wxml'] = $gwx62_XC_15( './packages/async-tee/@y-open/vt/dist/skeleton/index.wxml' );
	;__wxRoute = "packages/async-tee/@y-open/vt/dist/skeleton/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-tee/@y-open/vt/dist/skeleton/index.js";define("packages/async-tee/@y-open/vt/dist/skeleton/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("26el",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"26el":function(t,e,a){a.r(e);var r=a("m6kV"),i=a("Gy0k"),l=Object(r.a)("t-skeleton"),s=Object(r.a)("t-skeleton__avatar"),n={name:"t-skeleton",externalClasses:i.a,props:{row:{type:[String,Number],value:0},title:Boolean,avatar:Boolean,loading:{type:Boolean,default:!0},animate:{type:Boolean,default:!0},avatarSize:{type:[String,Number],default:"32px"},avatarShape:{type:String,default:"round"},titleWidth:{type:String,default:"40%"},rowWidth:{type:null,default:"100%"}},computed:{classes(){return{root:"custom-class "+l([{animate:this.animate}]),avatar:"avatar-class "+s([this.avatarShape]),content:"t-skeleton__content",title:"title-class  t-skeleton__title",row:"row-class t-skeleton__row"}},titleStyle(){return"width:"+this.titleWidth},avatarStyle(){return"number"==typeof this.avatarSize?"width:"+this.avatarSize+"px;height:"+this.avatarSize+"px":"width:"+this.avatarSize+";height:"+this.avatarSize},rowArray(){return Array.from({length:this.row})},isArray(){return this.rowWidth instanceof Array}},ud:!0},o=a("9ZMt");e.default=o.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-tee/@y-open/vt/dist/skeleton/index.js'});require("packages/async-tee/@y-open/vt/dist/skeleton/index.js");
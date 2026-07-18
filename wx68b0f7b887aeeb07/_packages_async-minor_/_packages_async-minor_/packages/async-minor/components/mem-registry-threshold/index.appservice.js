$gwx57_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_19 || [];
function gz$gwx57_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'head'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_19=true;
var x=['./packages/async-minor/components/mem-registry-threshold/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_19_1()
var aXC=_n('slot')
_rz(z,aXC,'name',0,e,s,gg)
_(r,aXC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/components/mem-registry-threshold/index.wxml'] = [$gwx57_XC_19, './packages/async-minor/components/mem-registry-threshold/index.wxml'];else __wxAppCode__['packages/async-minor/components/mem-registry-threshold/index.wxml'] = $gwx57_XC_19( './packages/async-minor/components/mem-registry-threshold/index.wxml' );
	;__wxRoute = "packages/async-minor/components/mem-registry-threshold/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-minor/components/mem-registry-threshold/index.js";define("packages/async-minor/components/mem-registry-threshold/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("awiC",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{awiC:function(e,a,r){r.r(a);var t=r("RY8z"),s=r("bdYe"),l=r.n(s),i=r("rqVN"),d=r("8zua"),h=r("2wjL"),o=getApp(),u={[d.a.GROW]:"/packages/shop/levelcenter/free/index",[d.a.CONSUME]:"/packages/shop/levelcenter/free/index",[d.a.SAVING]:"/packages/pre-card/recharge/index?entry=1&kdt_id="+o.getKdtId()};Object(i.b)({options:{multipleSlots:!0},properties:{thresholdType:{type:Number,value:null},thresholdValue:{type:Number,value:null},jumpTo:{type:String,value:"Home"}},data:{serializedThresholdValue:0},methods:{handleAction(){var e,a=h.a.add(null!=(e=u[this.data.thresholdType])?e:u[d.a.GROW],{fromScene:this.properties.jumpTo});t.a.navigate({url:a})}},observers:{thresholdValue(e){this.data.thresholdType!==d.a.SAVING?this.setYZData({serializedThresholdValue:e}):this.setYZData({serializedThresholdValue:l()(e,100)})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-minor/components/mem-registry-threshold/index.js'});require("packages/async-minor/components/mem-registry-threshold/index.js");
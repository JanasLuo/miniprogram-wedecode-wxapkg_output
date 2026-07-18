$gwx56_XC_170=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_170 || [];
function gz$gwx56_XC_170_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_170_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_170_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_170_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'exposure-wraper'])
Z([[7],[3,'exposureId']])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_170_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_170_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_170=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_170=true;
var x=['./shangou/sub-inner/refund-progress/component/exposure/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_170_1()
var tCXB=_mz(z,'view',['catchtap',0,'class',1,'id',1],[],e,s,gg)
var eDXB=_n('slot')
_(tCXB,eDXB)
_(r,tCXB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_170";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_170();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/sub-inner/refund-progress/component/exposure/index.wxml'] = [$gwx56_XC_170, './shangou/sub-inner/refund-progress/component/exposure/index.wxml'];else __wxAppCode__['shangou/sub-inner/refund-progress/component/exposure/index.wxml'] = $gwx56_XC_170( './shangou/sub-inner/refund-progress/component/exposure/index.wxml' );
	;__wxRoute = "shangou/sub-inner/refund-progress/component/exposure/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/sub-inner/refund-progress/component/exposure/index.js";define("shangou/sub-inner/refund-progress/component/exposure/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../app.js"));var e,t,i=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0});Component({properties:{groupName:{type:String,value:""},paddingTop:{type:String,value:""},paddingRight:{type:String,value:""},paddingBottom:{type:String,value:""},paddingLeft:{type:String,value:""},code:{type:String,value:""},key:{type:Number,value:0}},observers:{paddingBottom:function(e){this.isObserver=!0,this.impression({bottom:e})},paddingRight:function(e){this.isObserver=!0,this.impression({right:~~e})},key:function(){this.isObserver=!0,this.isSendImpression=!1,this.impression()}},data:{exposureId:""},methods:{onClick:function(){this.triggerEvent("clickTop",this.data.clickExtra)},impression:function(s){var r=this;this.exposureId="".concat("exposure-id-"+(new Date).valueOf().toString(16)).concat(parseInt(1e10*Math.random()).toString(16)),this.setData({exposureId:this.exposureId});var n=function(){if(e&&t)return{width:e,height:t};var s=i.getSystemInfoSync();return e=s.windowWidth,t=s.windowHeight,{width:e,height:t}}(),o=null;s&&(o={bottom:s.bottom?s.bottom-n.height:n.height,top:s.top,left:n.width-(s.left||0),right:s.right});this._observer=i.createIntersectionObserver(this),this._observer.relativeToViewport(o).observe("#".concat(this.exposureId),(function(){r.isSendImpression||(r.isSendImpression=!0,r.triggerEvent("impressionend",{code:r.data.code}))}))}},ready:function(){this.isSendImpression=!1,this.isObserver||this.impression()},created:function(){this.isSendImpression=!1},detached:function(){this.isSendImpression=!1,this._observer&&this._observer.disconnect()}});
},{isPage:false,isComponent:true,currentFile:'shangou/sub-inner/refund-progress/component/exposure/index.js'});require("shangou/sub-inner/refund-progress/component/exposure/index.js");
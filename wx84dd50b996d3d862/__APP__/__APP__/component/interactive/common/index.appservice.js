$gwx_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_58 || [];
function gz$gwx_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'canvas_'],[[7],[3,'bizType']]])
Z([3,'400'])
Z([a,[3,'wxml2canvas_'],z[0][2]])
Z([3,'500'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_58=true;
var x=['./component/interactive/common/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_58_1()
var oZL=_mz(z,'wxml-to-canvas',['canvasId',0,'height',1,'id',1,'width',2],[],e,s,gg)
_(r,oZL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/interactive/common/index.wxml'] = [$gwx_XC_58, './component/interactive/common/index.wxml'];else __wxAppCode__['component/interactive/common/index.wxml'] = $gwx_XC_58( './component/interactive/common/index.wxml' );
	;__wxRoute = "component/interactive/common/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/interactive/common/index.js";define("component/interactive/common/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),a=require("./demo.js"),t=a.style,i=a.returnWxml;Component({options:{pureDataPattern:/^_/},properties:{bizType:String,extInfo:{type:Object,value:{},observer:function(e,a){a&&e!==a&&(this.data._noRender=!0,this.initData())}}},data:{drawNums:0,_isPageHide:!1,_isHideBackDrawAgain:!1,_noRender:!0},lifetimes:{attached:function(){this.initData()},detached:function(){this.__renderTimer&&clearTimeout(this.__renderTimer)}},pageLifetimes:{show:function(){this.data._isPageHide=!1,(this.data._isHideBackDrawAgain||this.data._noRender)&&this.drawImageClick()},hide:function(){this.data._isPageHide=!0}},methods:{initData:function(){var e=this,a=this.data.drawNums;this.__renderTimer&&clearTimeout(this.__renderTimer),a>10||(this.__renderTimer=setTimeout((function(){e.setData({drawNums:a+1}),e.drawImageClick()}),1e3))},drawImageClick:function(){var e=this;if(!getApp().globalIsPc()){var a=this.data,t=a.extInfo,n=a.bizType,r={};r.renderType=n,r.extInfo=t;var s=i(r);setTimeout((function(){e.wxml2camvasDrawClick(s)}),300)}},wxml2camvasDrawClick:function(e){var a=this,i=this.selectComponent("#wxml2canvas_".concat(this.data.bizType));i.ctx&&i.canvas?i.renderToCanvas({wxml:e,style:t}).then((function(){i.canvasToTempFilePath().then((function(e){a.data._isPageHide?a.data._isHideBackDrawAgain=!0:a.handleUpdateShareImage(e.tempFilePath)}))})):this.initData()},handleUpdateShareImage:function(a){this.data._isHideBackDrawAgain=!1,this.data._noRender=!1;var t=this.data.renderName,i=getCurrentPages();t||(t="forwardInfo.imageUrlResult"),i[i.length-1].setData(e({},t,a))}}});
},{isPage:false,isComponent:true,currentFile:'component/interactive/common/index.js'});require("component/interactive/common/index.js");
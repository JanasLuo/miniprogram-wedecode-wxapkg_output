$gwx_XC_109=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_109 || [];
function gz$gwx_XC_109_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_109_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_109_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_109_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'desc']])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_109_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_109_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_109=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_109=true;
var x=['./pages/textarea-edit/textarea-edit.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_109_1()
var xY2=_v()
_(r,xY2)
if(_oz(z,0,e,s,gg)){xY2.wxVkey=1
}
var oZ2=_n('van-toast')
_rz(z,oZ2,'id',1,e,s,gg)
_(r,oZ2)
xY2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_109";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_109();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/textarea-edit/textarea-edit.wxml'] = [$gwx_XC_109, './pages/textarea-edit/textarea-edit.wxml'];else __wxAppCode__['pages/textarea-edit/textarea-edit.wxml'] = $gwx_XC_109( './pages/textarea-edit/textarea-edit.wxml' );
	;__wxRoute = "pages/textarea-edit/textarea-edit";__wxRouteBegin = true;__wxAppCurrentFile__="pages/textarea-edit/textarea-edit.js";define("pages/textarea-edit/textarea-edit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../@babel/runtime/helpers/defineProperty"),a=(e=require("../../miniprogram_npm/@vant/weapp/toast/toast"))&&e.__esModule?e:{default:e};Page({data:{barHeight:"",paddingT:"",bgHeight:"",bgHeightPx:"",field:"",value:"",title:"",desc:"",placeholder:"",max:""},onLoad:function(e){wx.hideShareMenu(),this.setData({field:e.field,value:e.value?e.value:"",title:e.title?e.title:"",desc:e.desc?e.desc:"",placeholder:e.placeholder?e.placeholder:"",max:e.max?e.max:""})},onReady:function(){var e=wx.getMenuButtonBoundingClientRect(),t=750*e.bottom/wx.getSystemInfoSync().windowWidth,a=750*e.top/wx.getSystemInfoSync().windowWidth,n=(a+88)/750*wx.getSystemInfoSync().windowWidth;this.setData({barHeight:t+26,paddingT:a+"rpx",bgHeight:a+88+"rpx",bgHeightPx:n})},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},goBack:function(){wx.navigateBack({fail:function(){wx.switchTab({url:"/pages/index/index"})}})},valueInput:function(e){this.setData({value:e.detail.value})},saveRemake:function(){if(this.data.max&&this.data.value.length>this.data.max)a.default.fail("超过字数限制");else{var e=getCurrentPages();e[e.length-1];e[e.length-2].setData(t({},"".concat(this.data.field),this.data.value)),wx.navigateBack({})}}});
},{isPage:true,isComponent:true,currentFile:'pages/textarea-edit/textarea-edit.js'});require("pages/textarea-edit/textarea-edit.js");
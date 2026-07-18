$gwx9_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_19 || [];
function gz$gwx9_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_19=true;
var x=['./car-package/components/series-top-deal-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_19_1()
var xEF=_v()
_(r,xEF)
if(_oz(z,0,e,s,gg)){xEF.wxVkey=1
}
xEF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/components/series-top-deal-popup/index.wxml'] = [$gwx9_XC_19, './car-package/components/series-top-deal-popup/index.wxml'];else __wxAppCode__['car-package/components/series-top-deal-popup/index.wxml'] = $gwx9_XC_19( './car-package/components/series-top-deal-popup/index.wxml' );
	;__wxRoute = "car-package/components/series-top-deal-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/components/series-top-deal-popup/index.js";define("car-package/components/series-top-deal-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r="xs_iOS_9999999999_XCXCXDBCCJJTC_0000_rmAQCy1G",a={},i=getApp().globalData.navigationBarHeight;Component({properties:{price:{type:String,value:""},seriesName:{type:String,value:""},seriesId:{type:String,value:"",observer:"onInit"}},data:{show:!1,title:"",navigationBarHeight:i},lifetimes:{attached:function(){},detached:function(){a.showPopup&&clearTimeout(a.showPopup),a.hidePopup&&clearTimeout(a.hidePopup)}},methods:{onInit:function(){var i=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.judgeShow();case 2:if(!e.sent){e.next=6;break}return i.triggerEvent("showSuccess",1),e.abrupt("return");case 6:getApp().ah_stat().Event.stat("evt","show","auto_link_enter_show",{seriesid:i.data.seriesId,linkid:r}),clearTimeout(a.showPopup),a.showPopup=setTimeout((function(){i.setData({title:"".concat(i.data.seriesName,"，成交价").concat(i.data.price),show:!0}),clearTimeout(a.hidePopup),a.hidePopup=setTimeout((function(){i.setData({show:!1}),i.triggerEvent("showSuccess",2)}),5e3)}),2e3);case 9:case"end":return e.stop()}}),t)})))()},judgeShow:function(){var r=this;return t(e().mark((function t(){var a,i,s,n,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=r.data.seriesId,i=new Date,s=i.toLocaleDateString(),e.prev=3,wx.getStorageSync("theDay")!==s&&(wx.setStorage({key:"theDay",data:s}),wx.removeStorageSync("checkPriceSeriesIds")),n=wx.getStorageSync("checkPriceSeriesIds"),o=Array.isArray(n)?n:[],!o.includes(a)){e.next=11;break}return e.abrupt("return",!0);case 11:if(!(o.length<2)){e.next=15;break}o.push(a),e.next=16;break;case 15:return e.abrupt("return",!0);case 16:return wx.setStorage({key:"checkPriceSeriesIds",data:o}),e.abrupt("return",!1);case 20:e.prev=20,e.t0=e.catch(3),console.log(e.t0);case 23:case"end":return e.stop()}}),t,null,[[3,20]])})))()},clickCheckPrice:function(){var e=this.data.seriesId;getApp().ah_stat().Event.stat("evt","click","auto_link_enter_click",{seriesid:e,linkid:r}),a.showPopup&&clearTimeout(a.showPopup),a.hidePopup&&clearTimeout(a.hidePopup),this.setData({show:!1}),this.triggerEvent("showSuccess",2),getApp().inquiry({windowType:"-1",seriesid:e,linkid:r})}}});
},{isPage:false,isComponent:true,currentFile:'car-package/components/series-top-deal-popup/index.js'});require("car-package/components/series-top-deal-popup/index.js");
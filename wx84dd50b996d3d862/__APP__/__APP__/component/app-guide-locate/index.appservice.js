$gwx_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_13 || [];
function gz$gwx_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_13=true;
var x=['./component/app-guide-locate/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/app-guide-locate/index.wxml'] = [$gwx_XC_13, './component/app-guide-locate/index.wxml'];else __wxAppCode__['component/app-guide-locate/index.wxml'] = $gwx_XC_13( './component/app-guide-locate/index.wxml' );
	;__wxRoute = "component/app-guide-locate/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/app-guide-locate/index.js";define("component/app-guide-locate/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../@babel/runtime/helpers/asyncToGenerator"),o=(t=require("../../service/location.js"))&&t.__esModule?t:{default:t};Component({properties:{position:{type:String,value:"static"},isStay:{type:Boolean,value:!1},bottomStyle:{type:String,value:""},autoLeft:{type:String,value:""},left:{type:String,value:""}},lifetimes:{attached:function(){this._isFirst=!0,this.checkLocation()}},pageLifetimes:{show:function(){var t=getCurrentPages();this.setData({pageLen:t.length}),!this._isFirst&&this.data.show&&this.checkAuthLocate(),this._isFirst=!1}},data:{show:!1,pageLen:1},methods:{checkLocation:function(){var t=this;o.default.getLocation().then(a(e().mark((function n(){var i;return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:i=getApp().globalData,o.default.checkFirstAuthed().then(function(){var o=a(e().mark((function a(o){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o&&-1!=i.locateInfo.errCode){e.next=5;break}return e.next=3,t.openToday();case 3:n=e.sent,t.setData({show:!n});case 5:t.triggerEvent("loaded",t.data.show);case 6:case"end":return e.stop()}}),a)})));return function(t){return o.apply(this,arguments)}}());case 2:case"end":return n.stop()}}),n)}))))},checkAuthLocate:function(){var t=this;o.default.checkFirstAuthed().then((function(e){e&&t.setData({show:!1})}))},openLocate:function(){var t=this;getApp().ah_stat().Event.stat("evt","click","autowx_guide_location_open_click");var e=getApp().globalData;e.refusePrivacySetting?getApp().privacySetting():wx.openSetting({success:function(a){a.authSetting["scope.userLocation"]&&(e.locateArea=null,t.setData({show:!1}),t.triggerEvent("close"))}})},close:function(){getApp().ah_stat().Event.stat("evt","click","autowx_guide_location_close_click");var t=new Date,e="locguide_"+(t.getMonth()+1)+"_"+t.getDate();wx.setStorage({key:e,data:!0}),this.setData({show:!1}),this.triggerEvent("close")},openToday:function(){var t=this;return new Promise((function(e,a){var o=new Date,n="locguide_"+(o.getMonth()+1)+"_"+o.getDate();wx.getStorageInfo({success:function(a){var o=!1;if(a.keys.forEach((function(t){t==n?o=!0:"locguide"==t.match("locguide")&&wx.removeStorage({key:t})})),o){var i=wx.getStorageSync(n);return t.data.isStay?void e(!!i):void e(!0)}e(!1),wx.setStorage({key:n,data:!1})},fail:function(t){e(!1)}})}))},clearCache:function(){var t=new Date,e="locguide_"+(t.getMonth()+1)+"_"+t.getDate();wx.removeStorage({key:e}),wx.removeStorage({key:"switchCityDay"}),wx.showToast({title:"已清除当天定位缓存"})}}});
},{isPage:false,isComponent:true,currentFile:'component/app-guide-locate/index.js'});require("component/app-guide-locate/index.js");
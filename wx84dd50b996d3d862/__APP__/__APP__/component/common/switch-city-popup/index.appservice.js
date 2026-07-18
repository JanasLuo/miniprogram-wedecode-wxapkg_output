$gwx_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_49 || [];
function gz$gwx_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'popupShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_49=true;
var x=['./component/common/switch-city-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_49_1()
var oFK=_v()
_(r,oFK)
if(_oz(z,0,e,s,gg)){oFK.wxVkey=1
}
oFK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/common/switch-city-popup/index.wxml'] = [$gwx_XC_49, './component/common/switch-city-popup/index.wxml'];else __wxAppCode__['component/common/switch-city-popup/index.wxml'] = $gwx_XC_49( './component/common/switch-city-popup/index.wxml' );
	;__wxRoute = "component/common/switch-city-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/common/switch-city-popup/index.js";define("component/common/switch-city-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../service/location");Component({properties:{},data:{__area:null,popupShow:!1,cityName:""},pageLifetimes:{hide:function(){this.setData({popupShow:!1})}},methods:{close:function(){this.setData({popupShow:!1}),getApp().globalData.cityVerify=!0,getApp().ah_stat().Event.stat("evt","click","change_city_window_close")},btnTap:function(){this.setData({popupShow:!1}),getApp().globalData.cityVerify=!0;try{wx.removeStorageSync("selcity")}catch(t){}a.clearArea(),this.triggerEvent("citychange",this.data.__area),getApp().ah_stat().Event.stat("evt","click","change_city_window_yes")},saveSwitchDate:function(){var t=new Date,e=t.getMonth()+1+"_"+t.getDate();wx.setStorageSync("switchCityDay",e)},checkToday:function(){return new Promise((function(t,e){var a=new Date,n=a.getMonth()+1+"_"+a.getDate();try{t(wx.getStorageSync("switchCityDay")==n)}catch(e){t(!1)}}))}},attached:function(){var n=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.checkToday();case 3:if(!t.sent){t.next=6;break}return t.abrupt("return");case 6:wx.getStorageSync("selcity")&&!getApp().globalData.cityVerify&&(a.cityVerify().then((function(t){t.cityname&&!t.verify&&(n.data.__area=t,getApp().ah_stat().Event.stat("evt","show","change_city_window"),n.setData({cityName:t.cityname,popupShow:!0}),n.saveSwitchDate())})),getApp().globalData.cityVerify=!0),t.next=12;break;case 10:t.prev=10,t.t0=t.catch(0);case 12:case"end":return t.stop()}}),e,null,[[0,10]])})))()}});
},{isPage:false,isComponent:true,currentFile:'component/common/switch-city-popup/index.js'});require("component/common/switch-city-popup/index.js");
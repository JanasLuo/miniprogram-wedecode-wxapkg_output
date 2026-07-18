$gwx14_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_41 || [];
function gz$gwx14_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSliderComponent']])
Z([3,'onSlideEnd'])
Z(z[1])
Z([3,'my-class'])
Z([3,'slider'])
Z([3,'安全验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_41=true;
var x=['./pages/showsubs/components/show-yoda/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_41_1()
var bIN=_v()
_(r,bIN)
if(_oz(z,0,e,s,gg)){bIN.wxVkey=1
var oJN=_mz(z,'yoda-slider',['bind',1,'bind:sliderEvent',1,'class',2,'id',3,'title',4],[],e,s,gg)
_(bIN,oJN)
}
bIN.wxXCkey=1
bIN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/components/show-yoda/index.wxml'] = [$gwx14_XC_41, './pages/showsubs/components/show-yoda/index.wxml'];else __wxAppCode__['pages/showsubs/components/show-yoda/index.wxml'] = $gwx14_XC_41( './pages/showsubs/components/show-yoda/index.wxml' );
	;__wxRoute = "pages/showsubs/components/show-yoda/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/components/show-yoda/index.js";define("pages/showsubs/components/show-yoda/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(o,s){try{var a=t[o](s),u=a.value}catch(e){return void n(e)}if(!a.done)return Promise.resolve(u).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(u)}("next")}))}}var t=getApp();t.MovieComponent({externalClasses:["custom-wrapper"],options:{addGlobalClass:!0},properties:{showCloseBtn:{type:Boolean,value:!0}},data:{showSliderComponent:!1},methods:{checkYoda:function(t,n){var r=this;return e(regeneratorRuntime.mark((function e(){var o,s,a,u,i;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r.projectId=t,r.successCallback=n,r.setData({showSliderComponent:!0}),o=r.data.showCloseBtn,e.prev=4,e.next=7,r.getRequestCode(t);case 7:s=e.sent,a=s.code,u=s.data,i=s.msg,200===a&&u||(r.setData({showSliderComponent:!1}),wx.showToast({title:i||"小喵提醒您！抢票人数过多，请稍后再试哈。",icon:"none",duration:3e3})),r.selectComponent("#slider").showSlider({requestCode:u,showCloseBtn:o}),e.next=20;break;case 16:e.prev=16,e.t0=e.catch(4),r.setData({showSliderComponent:!1}),wx.showToast({title:"小喵提醒您！抢票人数过多，请稍后再试哈。",icon:"none",duration:3e3});case 20:case"end":return e.stop()}}),e,r,[[4,16]])})))()},getRequestCode:function(n){var r=this;return e(regeneratorRuntime.mark((function e(){var o;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.uuid();case 2:return o=e.sent,e.abrupt("return",t.request().config("loading",1).post("/myshow/ajax/tx/yoda/orderSlider/getRequestCode").host("showApi").query({projectId:n,platform:13,sellChannel:7,uuid:o}).end().then((function(e){return e.body})));case 4:case"end":return e.stop()}}),e,r)})))()},onSlideEnd:function(n){var r=this;return e(regeneratorRuntime.mark((function e(){var o,s,a,u,i,c,d;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=n.detail,s=o.requestCode,a=o.responseCode,u=o.status,33333!==o.code){e.next=4;break}return r.stats("movie_184hbknm"),e.abrupt("return");case 4:if(u){e.next=8;break}return r.stats("movie_c1001uyo"),wx.showToast({title:"小喵提醒您！抢票人数过多，请稍后再试哈。",icon:"none",duration:3e3}),e.abrupt("return");case 8:return r.setData({showSliderComponent:!1}),e.next=11,t.request().config("loading",1).post("/myshow/ajax/tx/yoda/orderSlider/checkResponseCode").host("showApi").query({requestCode:s,responseCode:a,projectId:r.projectId}).end().then((function(e){return e.body}));case 11:if(i=e.sent,c=i.code,d=i.msg,200===c){e.next=17;break}return wx.showToast({title:d,icon:"none",duration:3e3}),e.abrupt("return");case 17:r.stats("movie_9jbvmssg"),r.successCallback instanceof Function&&r.successCallback();case 19:case"end":return e.stop()}}),e,r)})))()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/components/show-yoda/index.js'});require("pages/showsubs/components/show-yoda/index.js");
$gwx5_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_23 || [];
function gz$gwx5_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_23=true;
var x=['./package/pages/h5/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_23_1()
var x9D=_v()
_(r,x9D)
if(_oz(z,0,e,s,gg)){x9D.wxVkey=1
}
x9D.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/h5/index/index.wxml'] = [$gwx5_XC_23, './package/pages/h5/index/index.wxml'];else __wxAppCode__['package/pages/h5/index/index.wxml'] = $gwx5_XC_23( './package/pages/h5/index/index.wxml' );
	;__wxRoute = "package/pages/h5/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/h5/index/index.js";define("package/pages/h5/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=r(require("../../../../utils/aes.js")),n=require("../../../../utils/city.js"),i=r(require("../../../../service/location"));function r(e){return e&&e.__esModule?e:{default:e}}var o,c="",s=getApp().globalData.scene;function d(e){var t=e.split("?")[0],a=(t=t.replace(/.html/,"")).split("/");return a[a.length-1]}function p(e,t){var n="";try{var i=wx.getStorageSync("selcity");n=i&&i.id?i.id:t.cityid}catch(e){}var r=wx.getStorageSync("cachekey.userinfo");if(r&&r.data){var o=r.data.session,c=a.default.AES.encrypt(o,a.default.enc.Utf8.parse("_sessionFromMini"),{iv:a.default.enc.Utf8.parse("0000000000000000"),mode:a.default.mode.CBC,padding:a.default.pad.Pkcs7}).toString(),s=encodeURIComponent(c.trim().replace(/[\r\n]/g,""));return"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html?_r=".concat(Math.random().toFixed(8),"&cookieCityId=").concat(n,"&type=wxMiniprogram&sessionLogin=").concat(s,"&returnUrl=").concat(encodeURIComponent(e))}return"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html?_r=".concat(Math.random().toFixed(8),"&cookieCityId=").concat(n,"&type=wxMiniprogram&returnUrl=").concat(encodeURIComponent(e))}Page({data:{count:0,openid:"",needLoginBackReload:!1,reloadAction:!1,pcmxImpressUrls:[]},onLoad:(o=t(e().mark((function t(a){var n,i,r,o,c,l,u,h,g,m,f,x,v,y,C,U,S,I;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!getApp().globalCurrentPageStatus()){e.next=3;break}return getApp().globalCutOutShareAction(this),e.abrupt("return");case 3:return console.log(a),this.getUserOpenId(),n=a.url,i=a.sharetitle,r=a.shareimage,o=a.needlogin,c=a.hideShareMenu,l=a.pagePvId,e.next=8,this.getLocation();case 8:if(u=this.data.area,getApp().ah_stat().Page.init({webUrl:n}),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_h5_pv",{webUrl:n}),l&&getApp().AH_STAT.Event.stat("evt","pv",l,{webUrl:n}),h=decodeURIComponent(n),h=decodeURIComponent(h),!(1036===s&&h.indexOf("m.che168.com")>-1)){e.next=20;break}if(!(h.indexOf("sourcename=ahxiaochengxu")>-1&&-1===h.indexOf("caroption_0_"))){e.next=20;break}return g=d(h),m="/usedcar-package/pages/carinfo/index?id=".concat(g,"&linkid=xs_wxapp_9999999999_WXQCZJESCBY3_0000_OdLV7KSY"),wx.redirectTo({url:m}),e.abrupt("return");case 20:f=h.indexOf("quickapp-h5")>=0&&h.indexOf("/final-price")>=0,x=h.indexOf("fe.dev")>=0&&h.indexOf("/final-price")>=0,v=h.indexOf("quickapp-h5")>=0&&h.indexOf("/finalprice")>=0,y=h.indexOf("fe.dev")>=0&&h.indexOf("/finalprice")>=0,C=h.indexOf("quickapp-h5")>=0&&h.indexOf("/butie")>=0,U=h.indexOf("fe.dev")>=0&&h.indexOf("/butie")>=0,(f||x||v||y||C||U)&&((S=wx.getStorageSync("selcity"))&&S.id&&(h="".concat(h).concat(h.indexOf("?")>=0?"&":"?","cityid=").concat(S.id)),(I=wx.getStorageSync("selectCityTimestamp"))&&(h="".concat(h).concat(h.indexOf("?")>=0?"&":"?","selCityTimestamp=").concat(I))),1==c&&wx.hideShareMenu(),this.setData({url:o?p(decodeURIComponent(n),u):h,sharetitle:i||"",shareimage:r?decodeURIComponent(r):""});case 29:case"end":return e.stop()}}),t,this)}))),function(e){return o.apply(this,arguments)}),onShow:function(){this.data.reloadAction&&(this.loginBackReload(),this.data.reloadAction=!1)},onUnload:function(){clearTimeout(c)},getMessageData:function(e){var t=this;console.log(e);var a=0;try{e.detail.data&&e.detail.data.map((function(e){"makeShareInfo"===e.agreement&&(t.data.shareData=e.data),"makeCityId"===e.agreement&&(a=e.data.cityId)}))}catch(e){}if(a){var i=(0,n.retrievalCity)(a),r=getCurrentPages();if(i){var o={isCache:!0,id:a,name:i.cname,provinceid:i.pid,provincename:i.pname};r[r.length-2].setData({selcity:o}),wx.setStorageSync("selcity",o);var c=parseInt(Date.parse(new Date)/1e3);wx.setStorageSync("selectCityTimestamp",c)}}},getUserOpenId:function(){var e=this;clearTimeout(c);var t=this.data,a=t.openid,n=t.count;a||n>5||(this.data.count=n+1,this.data.openid=getApp().globalData.openid,c=setTimeout((function(){e.getUserOpenId()}),1e3))},getLocation:function(){var a=this;return t(e().mark((function t(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.default.getArea();case 2:n=e.sent,a.setData({area:n});case 4:case"end":return e.stop()}}),t)})))()},onShareAppMessage:function(e){var t=encodeURIComponent(this.data.url);this.options.needlogin&&(t=this.options.url);var a=this.data.shareimage,n=this.data.sharetitle,i=this.data.shareData;try{i&&(i.title&&(n=i.title),i.imageUrl&&(a=i.imageUrl),i.path&&(t=encodeURIComponent(i.path)))}catch(e){}return getApp().globalShareAction({title:n||"汽车之家",imageUrl:a||"",path:"/package/pages/h5/index/index?url=".concat(t,"&needlogin=").concat(this.options.needlogin?1:"","&sharetitle=").concat(n,"&shareimage=").concat(encodeURIComponent(a))})},loginBackReload:function(){var e=this,t=this.options,a=t.url,n=t.sharetitle,i=t.shareimage;this.setData({url:"",sharetitle:n||"",shareimage:i?decodeURIComponent(i):""},(function(){setTimeout((function(){e.setData({url:decodeURIComponent(a)})}),100)}))}});
},{isPage:true,isComponent:true,currentFile:'package/pages/h5/index/index.js'});require("package/pages/h5/index/index.js");
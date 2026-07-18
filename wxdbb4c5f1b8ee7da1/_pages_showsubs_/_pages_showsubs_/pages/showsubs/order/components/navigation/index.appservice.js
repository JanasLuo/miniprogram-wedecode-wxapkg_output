$gwx14_XC_92=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_92 || [];
function gz$gwx14_XC_92_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_92_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_92_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_92_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_92_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_92_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_92=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_92=true;
var x=['./pages/showsubs/order/components/navigation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_92_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_92";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_92();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/components/navigation/index.wxml'] = [$gwx14_XC_92, './pages/showsubs/order/components/navigation/index.wxml'];else __wxAppCode__['pages/showsubs/order/components/navigation/index.wxml'] = $gwx14_XC_92( './pages/showsubs/order/components/navigation/index.wxml' );
	;__wxRoute = "pages/showsubs/order/components/navigation/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/order/components/navigation/index.js";define("pages/showsubs/order/components/navigation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MovieComponent({properties:{showPoolProps:{value:{},type:Object},groupCodeUrlShowRole:{type:Boolean,value:!1},imGroupId:{value:null,type:Number}},data:{barHeight:""},ready:function(){var e=wx.getMenuButtonBoundingClientRect(),t=e.top,r=e.height,n=t+r+7;this.setData({barHeight:n,capsuleHeight:r})},methods:{back:function(){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(o,a){try{var s=t[o](a),u=s.value}catch(e){return void r(e)}if(!s.done)return Promise.resolve(u).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(u)}("next")}))}}(regeneratorRuntime.mark((function r(){var n,o,a,s,u,i,c,p,h,g,w;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=t.data,o=n.showPoolProps,a=n.groupCodeUrlShowRole,s=n.imGroupId,u=e.$user&&e.$user.userId||"",i=!1,a&&(c=wx.getStorageSync("first-need-subscribe")||[],i=!c.includes(s),c.push(s),c=Array.from(new Set(c)),wx.setStorageSync("first-need-subscribe",c)),i){r.next=7;break}return t.gotoBack(),r.abrupt("return");case 7:return r.prev=7,p=["_koT2CRDpspADw3Uwh78ge_gFcBlM4TwkcMZtj_O7Do"],h=["wechat-maoyan-start-"+s+"-"+u],g=(o||{}).showInfo,w=(g||{}).jointDetailInfoVO,1===(w||{}).jointStatus&&(p=["_koT2CRDpspADw3Uwh78ge_gFcBlM4TwkcMZtj_O7Do","JKXX7K_BbFeQPtauoG_0rgFH76XQCehfeqS8sFY4cZs"],h=["wechat-maoyan-start-"+s+"-"+u,"wechat-maoyan-status-"+s+"-"+u]),r.next=16,e.page().requestSubscribeMessage({tpls:p,biz:"other",scene:h,isShowGuide:!1,isShowReOpenGuide:!1});case 16:r.next=20;break;case 18:r.prev=18,r.t0=r.catch(7);case 20:return r.prev=20,t.gotoBack(),r.finish(20);case 23:case"end":return r.stop()}}),r,t,[[7,18,20,23]])})))()},gotoBack:function(){getCurrentPages().length<=1?wx.switchTab({url:"/pages/show/index/index"}):wx.navigateBack()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/order/components/navigation/index.js'});require("pages/showsubs/order/components/navigation/index.js");
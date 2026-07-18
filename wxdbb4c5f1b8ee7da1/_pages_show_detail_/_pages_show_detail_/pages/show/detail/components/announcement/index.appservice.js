$gwx16_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_0 || [];
function gz$gwx16_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'config']])
Z([[7],[3,'buttonDisable']])
Z([[7],[3,'showRealNameModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_0=true;
var x=['./pages/show/detail/components/announcement/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_0_1()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var cF=_v()
_(oD,cF)
if(_oz(z,1,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
}
var fE=_v()
_(r,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
var hG=_n('real-name-modal')
_(fE,hG)
}
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/announcement/index.wxml'] = [$gwx16_XC_0, './pages/show/detail/components/announcement/index.wxml'];else __wxAppCode__['pages/show/detail/components/announcement/index.wxml'] = $gwx16_XC_0( './pages/show/detail/components/announcement/index.wxml' );
	;__wxRoute = "pages/show/detail/components/announcement/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/announcement/index.js";define("pages/show/detail/components/announcement/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp(),t=function(e){return"show_announcement_projectId_"+e};e.MovieComponent({properties:{projectId:{type:Number},needRealName:Boolean,isDegradePopup:{type:Boolean,value:!1}},data:{buttonDisable:!1,config:null,showRealNameModal:!1},ready:function(){this.data.isDegradePopup?this.realNamePopFn():this.init()},methods:{init:function(){var n=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(a,o){try{var i=t[a](o),u=i.value}catch(e){return void n(e)}if(!i.done)return Promise.resolve(u).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(u)}("next")}))}}(regeneratorRuntime.mark((function r(){var a,o,i,u,s;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(r.prev=0,a=n.data.projectId){r.next=4;break}return r.abrupt("return");case 4:if(o=t(a),!e.store.get(o)){r.next=8;break}return r.abrupt("return");case 8:return r.next=10,e.request().get("/project/popup").host("showNew").query({projectId:a}).end().then((function(e){return e.body}));case 10:if(i=r.sent,u=i.code,s=i.data,200===u&&s){r.next=16;break}return n.realNamePopFn(),r.abrupt("return");case 16:n.setData({buttonDisable:!1,config:s,showRealNameModal:!1},n.checkHeight),"0"!==s.expireHour&&e.store.set(o,a,{expires:60*+s.expireHour*60}),r.next=23;break;case 20:r.prev=20,r.t0=r.catch(0),n.setData({config:null,showRealNameModal:!1});case 23:case"end":return r.stop()}}),r,n,[[0,20]])})))()},realNamePopFn:function(){var t=this.data,n=t.projectId;if(t.needRealName){var r=function(e){return"show_announcement_realname_projectId_"+e}(n);if(e.store.get(r))return;this.setData({config:null,showRealNameModal:!0}),e.store.set(r,n,{expires:(this.getNextDayTime()-Date.now())/1e3})}},handleScroll:function(){this.setData({buttonDisable:!1})},close:function(){this.data.buttonDisable||this.setData({config:null})},checkHeight:function(){var t=this;this.createSelectorQuery().select("#richContent").boundingClientRect((function(n){var r=n.height;r&&r>e.rpx2px(620)+10&&t.setData({buttonDisable:!0})})).exec()},getNextDayTime:function(){var e=Date.now(),t=new Date(e);return t.setDate(t.getDate()+1),t.setHours(0,0,0,0),t.getTime()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/announcement/index.js'});require("pages/show/detail/components/announcement/index.js");
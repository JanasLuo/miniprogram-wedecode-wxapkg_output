$gwx_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_66 || [];
function gz$gwx_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'inquiry__content inquiry__content--'],[[7],[3,'safeArea']],[3,' '],[[2,'||'],[[2,'!'],[[7],[3,'contentShow']]],[1,'inquiry__content--show']]])
Z([a,[3,'bottom: '],[[7],[3,'focusStatusBottom']],[3,'px; z-index: '],[[2,'+'],[[7],[3,'zIndex']],[1,1]],[3,';']])
Z([[2,'!'],[[7],[3,'currentDealer']]])
Z([3,'refreshTap'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_66=true;
var x=['./component/moto-dealer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_66_1()
var oNP=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cOP=_v()
_(oNP,cOP)
if(_oz(z,2,e,s,gg)){cOP.wxVkey=1
}
var oPP=_mz(z,'app-network',['bind:refresh',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(oNP,oPP)
cOP.wxXCkey=1
_(r,oNP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/moto-dealer/index.wxml'] = [$gwx_XC_66, './component/moto-dealer/index.wxml'];else __wxAppCode__['component/moto-dealer/index.wxml'] = $gwx_XC_66( './component/moto-dealer/index.wxml' );
	;__wxRoute = "component/moto-dealer/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/moto-dealer/index.js";define("component/moto-dealer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),a=r(require("../../requests/request.js"));r(require("../../utils/debounce.js")),r(require("../../service/user.js")),r(require("../../utils/util.js"));function r(e){return e&&e.__esModule?e:{default:e}}var n="";Component({properties:{closeOnClickOverlay:{type:Boolean,value:!1},safeArea:{type:Boolean,value:!0},zIndex:{type:Number,value:2e3},scrollPage:{type:Boolean,value:!1},dealerList:{type:Array,value:[]},currentDealer:{type:Boolean,value:!0},networkAwait:Boolean,networkFailed:Boolean},data:{renderShow:!1,contentShow:!1},pageLifetimes:{show:function(){this.data.contentShow}},methods:{showClick:function(e){var t=this;if(this.options=e,this.onLoadFunction(e),n&&clearTimeout(n),n=setTimeout((function(){clearTimeout(n),t.setData({renderShow:!0},(function(){var e=setTimeout((function(){t.setData({contentShow:!0}),clearTimeout(e)}),100)}))}),300),this.data.scrollPage){var a=getCurrentPages();a[a.length-1].setData({pageDisableScrollY:!0})}},hideClick:function(e){var t=this;if(e&&e.currentTarget.dataset){var a=e.currentTarget.dataset.name;if(this.data.closeOnClickOverlay&&a&&"pallet"===a)return void console.log("页面禁止点击蒙层关闭")}if(this.setData({contentShow:!1},(function(){var e=setTimeout((function(){t.setData({renderShow:!1}),clearTimeout(e)}),200)})),this.data.scrollPage){var r=getCurrentPages();r[r.length-1].setData({pageDisableScrollY:!1})}},onLoadFunction:function(r){var n=this;return t(e().mark((function t(){var o,s,i,l,u,c,d,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,o=r.seriesId,s=r.brandId,i=r.cityId,l=r.lat,u=r.lng,e.next=4,a.default.getDealerInfos({data:{cityId:i,seriesId:o,brandId:s,sortType:1,lat:l,lng:u,pageIndex:1,pageSize:10}});case 4:if(0===(c=e.sent).returncode){e.next=7;break}return e.abrupt("return");case 7:if(d=c.result.list&&c.result.list.length>0,h=[],d){e.next=13;break}return e.next=12,a.default.getDealerInfosNonlocal({data:{cityId:i,seriesId:o}});case 12:h=e.sent;case 13:n.setData({currentDealer:d,dealerList:d?c.result.list:h.result}),e.next=19;break;case 16:e.prev=16,e.t0=e.catch(0),console.error(e.t0);case 19:case"end":return e.stop()}}),t,null,[[0,16]])})))()},refreshTap:function(){this.onLoadFunction(this.options)},handleTel:function(e){if(getApp().globalIsPc())wx.showToast({icon:"none",title:"请在移动端使用该功能"});else{var t=e.currentTarget.dataset.index;e.currentTarget.dataset.phone&&(getApp().AH_STAT.Event.stat("evt","click","motor_deatail_dealer_details_call_click",{feature:"1-".concat(t+1)}),wx.makePhoneCall({phoneNumber:e.currentTarget.dataset.phone}))}}}});
},{isPage:false,isComponent:true,currentFile:'component/moto-dealer/index.js'});require("component/moto-dealer/index.js");
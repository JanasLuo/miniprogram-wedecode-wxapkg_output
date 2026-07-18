$gwx79_XC_103=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_103 || [];
function gz$gwx79_XC_103_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_103_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_103_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_103_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_103_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_103_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_103=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_103=true;
var x=['./ticketOrderDetail/pages/order/components/number-controller/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_103_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_103";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_103();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/pages/order/components/number-controller/index.wxml'] = [$gwx79_XC_103, './ticketOrderDetail/pages/order/components/number-controller/index.wxml'];else __wxAppCode__['ticketOrderDetail/pages/order/components/number-controller/index.wxml'] = $gwx79_XC_103( './ticketOrderDetail/pages/order/components/number-controller/index.wxml' );
	;__wxRoute = "ticketOrderDetail/pages/order/components/number-controller/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/pages/order/components/number-controller/index.js";define("ticketOrderDetail/pages/order/components/number-controller/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=u(require("../../../../common/utils/event-bus")),e=u(require("../../../../common/utils/event-types")),a=u(require("../../data-center/index")),n=require("../../data-center/debounce"),o=u(require("../../../../common/WXAPI")),i=u(require("../../../../common/utils/showLoginModal"));function u(t){return t&&t.__esModule?t:{default:t}}function d(){return(d=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(t[n]=a[n])}return t}).apply(this,arguments)}Component({properties:{countInfo:{type:Object,default:{},observer:function(n){var i=n||{},u=i.quantity,s=void 0===u?{}:u,l=i.count,r=void 0===l?0:l,f=i.stock,c=void 0===f?0:f,h=i.dealId,v=i.isMainDeal,C=r,m=a.default.Data,M=m.travelDate,I=m.validMode,D=m.isNewSessionTicket,p=m.currentLevelInfo;if(D||!(c<=0)){this.stock=c;var w=s.minCount,T=void 0===w?0:w,k=s.maxCount,O=void 0===k?0:k;(!D||c>0)&&(O=Math.min(c,O)),r>O&&o.default.showToast({icon:"none",title:"库存不足"}),this.realMinCount=T||0,v||(r=r||0,this.realMinCount=T||0,T=0),r=Math.max(T,r),r=Math.min(O,r),this.setData({minCount:T,maxCount:O,count:r,quantity:s,disabled:!I&&!M&&!v||D&&!(null==p?void 0:p.levelRefId)}),a.default.Data.dealInfos[h]=d({},a.default.Data.dealInfos[h],{count:r}),C!==r&&t.default.$emit(e.default.Order.CHANGE_COUNT,{dealId:h})}}},isBigFont:{type:Boolean,value:!1},isLogin:{type:Boolean,value:!1}},data:{disabled:!1,minCount:0,maxCount:0,quantity:{},count:0},stock:0,realMinCount:0,methods:{showLoginModal:function(){var e=this.data.isBigFont;(0,i.default)(e).then((function(e){e&&t.default.$emit("refreshOrder")}))},handleInputTap:function(){if(this.data.disabled){var t=a.default.Data,e=t.isNewSessionTicket,n=t.currentLevelInfo;t.travelDate?e&&!(null==n?void 0:n.levelRefId)&&o.default.showToast({icon:"none",title:"请选择场次"}):o.default.showToast({icon:"none",title:"请选择日期"})}},reduce:function(){var a=this.data||{},n=a.count,o=a.countInfo,i=void 0===o?{}:o,u=a.minCount;n-=1,!i.isMainDeal&&n<this.realMinCount&&(n=u),this.updateCount(n),t.default.$emit(e.default.Order.MC_CHANGE_COUNT,1,this.data.isBigFont)},add:function(){var a=this.data,n=a.count,o=a.countInfo;n+=1,!(void 0===o?{}:o).isMainDeal&&n<this.realMinCount&&(n=this.realMinCount),this.updateCount(n),t.default.$emit(e.default.Order.MC_CHANGE_COUNT,2,this.data.isBigFont)},inputCount:function(t){var e=a.default.Data.travelDate,n=this.data||{},o=n.countInfo,i=void 0===o?{}:o,u=n.minCount,d=t&&t.detail&&t.detail.value||0;d=Number(d)||0,e&&!i.isMainDeal&&d<this.realMinCount&&d!==u&&(d=this.realMinCount),this.updateCount(d)},updateCount:function(t){if(void 0===t&&(t=0),this.data.isLogin){var e=this.data,n=(e.count,e.minCount),i=e.maxCount,u=e.countInfo||{},d=u.isMainDeal,s=(u.dealId,a.default.Data),l=s.travelDate,r=s.validMode,f=0;if(t>=n&&t<=i&&t<=this.stock)f=t;else if(t>i||t>this.stock){f=Math.min(i,this.stock);var c=i<=this.stock?"最多可以选择"+i+"张":"库存不足";o.default.showToast({icon:"none",title:c})}if(a.default.Data.isNewSessionTicket){var h;if(!l)return void o.default.showToast({icon:"none",title:"请选择日期"});if(!(null===(h=a.default.Data.currentLevelInfo)||void 0===h?void 0:h.levelRefId))return void o.default.showToast({icon:"none",title:"请选择场次"})}if(!l&&!d)return o.default.showToast({icon:"none",title:"请选择日期"}),void this.setData({count:0});(r||d)&&t<n&&(n<this.stock?(f=n,o.default.showToast({icon:"none",title:"最少需要选择"+n+"张"})):(f=this.stock,o.default.showToast({icon:"none",title:"很抱歉，由于当前库存紧张，最多可选择"+this.stock+"张"}))),this.setData({count:f}),this.updateCountHandler(f)}else this.showLoginModal()},updateCountHandler:(0,n.debounce)((function(n){var o,i=this.data,u=i.minCount,s=(i.countInfo||{}).dealId;(null===(o=a.default.Data.dealInfos[s])||void 0===o?void 0:o.count)!==n&&(a.default.Data.dealInfos[s]=d({},a.default.Data.dealInfos[s],{count:n||u}),t.default.$emit(e.default.Order.CHANGE_COUNT,{dealId:s,showFetchLoading:!1}))}),300)}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/pages/order/components/number-controller/index.js'});require("ticketOrderDetail/pages/order/components/number-controller/index.js");
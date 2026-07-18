$gwx79_XC_93=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_93 || [];
function gz$gwx79_XC_93_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_93_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_93_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_93_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'selectHCell'])
Z([[2,'+'],[1,'horizontal-cell'],[[2,'?:'],[[7],[3,'isBigFont']],[1,' big-font'],[1,'']]])
Z([[7],[3,'showPriceCell']])
Z([[2,'+'],[1,'cell cell-price '],[[2,'?:'],[[6],[[7],[3,'cellInfo']],[3,'selected']],[1,'cell_selected'],[1,'']]])
Z([3,'tag'])
Z([[2,'&&'],[[6],[[7],[3,'cellInfo']],[3,'bestPriceGuarantee']],[[2,'||'],[[2,'!'],[[6],[[7],[3,'cellInfo']],[3,'disabled']]],[[2,'==='],[[6],[[7],[3,'cellInfo']],[3,'status']],[1,0]]]])
Z([3,'32'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'cellInfo']],[3,'status']],[1,0]],[1,'https://p0.meituan.net/ingee/37beee2d1aa8c52a5d25bcc7545bd98b1725.png'],[1,'https://p0.meituan.net/ingee/c2aa1981cecb6aac2ef0a5d4ec87faa72007.png']])
Z([[7],[3,'showLowestPriceTag']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'cellInfo']],[3,'priceSuffix']]]],[[2,'!'],[[6],[[7],[3,'cellInfo']],[3,'disabled']]]],[[2,'!'],[[7],[3,'freeTicket']]]])
Z([[7],[3,'showRemainStock']])
Z([[7],[3,'showVisitorCell']])
Z([[6],[[7],[3,'cellInfo']],[3,'selected']])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_93_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_93_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_93=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_93=true;
var x=['./ticketOrderDetail/pages/order/components/horizontal-cell/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_93_1()
var tIZ=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var eJZ=_v()
_(tIZ,eJZ)
if(_oz(z,2,e,s,gg)){eJZ.wxVkey=1
var xMZ=_n('view')
_rz(z,xMZ,'class',3,e,s,gg)
var cPZ=_n('view')
_rz(z,cPZ,'class',4,e,s,gg)
var hQZ=_v()
_(cPZ,hQZ)
if(_oz(z,5,e,s,gg)){hQZ.wxVkey=1
var oRZ=_mz(z,'ht-icon',['size',6,'src',1],[],e,s,gg)
_(hQZ,oRZ)
}
else if(_oz(z,8,e,s,gg)){hQZ.wxVkey=2
}
hQZ.wxXCkey=1
hQZ.wxXCkey=3
_(xMZ,cPZ)
var oNZ=_v()
_(xMZ,oNZ)
if(_oz(z,9,e,s,gg)){oNZ.wxVkey=1
}
var fOZ=_v()
_(xMZ,fOZ)
if(_oz(z,10,e,s,gg)){fOZ.wxVkey=1
}
oNZ.wxXCkey=1
fOZ.wxXCkey=1
_(eJZ,xMZ)
}
var bKZ=_v()
_(tIZ,bKZ)
if(_oz(z,11,e,s,gg)){bKZ.wxVkey=1
}
var oLZ=_v()
_(tIZ,oLZ)
if(_oz(z,12,e,s,gg)){oLZ.wxVkey=1
}
eJZ.wxXCkey=1
eJZ.wxXCkey=3
bKZ.wxXCkey=1
oLZ.wxXCkey=1
_(r,tIZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_93";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_93();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/pages/order/components/horizontal-cell/index.wxml'] = [$gwx79_XC_93, './ticketOrderDetail/pages/order/components/horizontal-cell/index.wxml'];else __wxAppCode__['ticketOrderDetail/pages/order/components/horizontal-cell/index.wxml'] = $gwx79_XC_93( './ticketOrderDetail/pages/order/components/horizontal-cell/index.wxml' );
	;__wxRoute = "ticketOrderDetail/pages/order/components/horizontal-cell/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/pages/order/components/horizontal-cell/index.js";define("ticketOrderDetail/pages/order/components/horizontal-cell/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=i(require("../../../../common/utils/event-bus")),t=i(require("../../../../common/utils/event-types")),a=i(require("../../data-center/index")),o=require("../../../../common/utils/formatter.js");function i(e){return e&&e.__esModule?e:{default:e}}function r(){return(r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var o in a)Object.prototype.hasOwnProperty.call(a,o)&&(e[o]=a[o])}return e}).apply(this,arguments)}Component({properties:{cellInfo:{type:Object,default:{},observer:function(e){if(this.data.showVisitorCell){var t=e.protect&&e.name&&"游客"!==e.name?(0,o.protectedName)(e.name):e.name;this.setData({visitorName:t})}}},showPriceCell:{type:Boolean,value:!1},showVisitorCell:{type:Boolean,value:!1},index:{type:Number,value:0},showRemainStock:{type:Boolean,value:!1},showLowestPriceTag:{type:Boolean,value:!1},isBigFont:{type:Boolean,value:!1}},data:{freeTicket:!1,visitorName:""},attached:function(){var a=this;this.changeFreeTicket(),e.default.$on(t.default.Order.SET_DEAL_INFO,(function(){a.changeFreeTicket()}))},methods:{changeFreeTicket:function(){var e=a.default.Data,t=e.currentDealId,o=void 0===t?"":t,i=e.dealInfos,r=void 0===i?{}:i,n=e.combinationMode,l=void 0!==n&&n,s=r&&r[o]&&r[o].freeTicket&&!l||!1;this.setData({freeTicket:s})},selectHCell:function(){var a=this,o=this.data||{},i=o.showPriceCell,n=o.showVisitorCell,l=o.index,s=o.cellInfo;this.triggerEvent("selectHCell",r({},s,{index:l})),setTimeout((function(){var o=i?t.default.Order.CHANGE_DATE:n?t.default.Order.CLICK_H_VISITOR:"";e.default.$emit(o,r({},a.data.cellInfo,{index:l}))}),10)}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/pages/order/components/horizontal-cell/index.js'});require("ticketOrderDetail/pages/order/components/horizontal-cell/index.js");
$gwx12_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_12 || [];
function gz$gwx12_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'试驾网点'])
Z([3,'onReachBottom'])
Z([3,'scroll__view'])
Z([1,true])
Z([3,'scroll__view__block'])
Z([[6],[[7],[3,'dealer']],[3,'list']])
Z([3,'index'])
Z([3,'switchDealer'])
Z([[7],[3,'item']])
Z([3,'pop'])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'dealer']],[3,'list']],[3,'length']],[1,0]],[[6],[[7],[3,'dealer']],[3,'pageEnd']]])
Z([3,'暂无试驾网点'])
Z([[2,'>'],[[6],[[6],[[7],[3,'dealer']],[3,'list']],[3,'length']],[1,5]])
Z([[6],[[7],[3,'dealer']],[3,'pageEnd']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_12=true;
var x=['./factory-package/components/select-dealers/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_12_1()
var aXC=_mz(z,'pop-up',['popupShow',0,'title',1],[],e,s,gg)
var tYC=_mz(z,'scroll-view',['bindscrolltolower',2,'class',1,'scrollY',2],[],e,s,gg)
var eZC=_n('view')
_rz(z,eZC,'class',5,e,s,gg)
var o2C=_v()
_(eZC,o2C)
var x3C=function(f5C,o4C,c6C,gg){
var o8C=_mz(z,'outlets-card',['bind:dealer',8,'item',1,'pageName',2],[],f5C,o4C,gg)
_(c6C,o8C)
return c6C
}
o2C.wxXCkey=4
_2z(z,6,x3C,e,s,gg,o2C,'item','index','index')
var b1C=_v()
_(eZC,b1C)
if(_oz(z,11,e,s,gg)){b1C.wxVkey=1
var c9C=_n('listNodata')
_rz(z,c9C,'text',12,e,s,gg)
_(b1C,c9C)
}
else if(_oz(z,13,e,s,gg)){b1C.wxVkey=2
var o0C=_n('app-load-more')
_rz(z,o0C,'loadEnd',14,e,s,gg)
_(b1C,o0C)
}
b1C.wxXCkey=1
b1C.wxXCkey=3
b1C.wxXCkey=3
_(tYC,eZC)
_(aXC,tYC)
_(r,aXC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/select-dealers/index.wxml'] = [$gwx12_XC_12, './factory-package/components/select-dealers/index.wxml'];else __wxAppCode__['factory-package/components/select-dealers/index.wxml'] = $gwx12_XC_12( './factory-package/components/select-dealers/index.wxml' );
	;__wxRoute = "factory-package/components/select-dealers/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/select-dealers/index.js";define("factory-package/components/select-dealers/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=o(t);if(r&&r.has(e))return r.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var s=n?Object.getOwnPropertyDescriptor(e,i):null;s&&(s.get||s.set)?Object.defineProperty(a,i,s):a[i]=e[i]}a.default=e,r&&r.set(e,a);return a}(require("../../utils/api")),i=(e=require("../../../utils/debounce"))&&e.__esModule?e:{default:e};function o(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(o=function(e){return e?r:t})(e)}Component({properties:{cityInfo:{type:Object,value:null},seriesId:{type:Number,value:0},factoryId:{type:Number,value:0},factoryUserId:{type:Number,value:0}},data:{dealer:{list:[],pageIndex:1,pageSize:10,orderType:0,pageEnd:!1}},methods:{showLayer:function(){var e=this;this.setData({show:!0,dealer:{list:[],pageIndex:1,pageSize:10,orderType:0,pageEnd:!1}},(function(){e.getDealerList(0)}))},hideLayer:function(){this.setData({show:!1})},onReachBottom:function(e){var t=this,n=this.data.dealer,i=n.pageEnd,o=n.pageIndex;i||this.setData({"dealer.pageEnd":!1,"dealer.pageIndex":o+1},a(r().mark((function e(){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getDealerList();case 2:case"end":return e.stop()}}),e)}))))},switchDealer:(0,i.default)((function(e){var t=e.detail;this.triggerEvent("dealer",t)}),300),getDealerList:function(){var e=arguments,i=this;return a(r().mark((function a(){var o,s,u,d,l,c,p,f,g,y,h,v,b,I,w,m,x,k,D,O,E,j,L,q,M,P;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(o=e.length>0&&void 0!==e[0]?e[0]:1,s=i.data,u=s.cityInfo,d=u.cityId,l=u.latitude,c=u.longitude,p=s.seriesId,f=s.factoryId,g=s.factoryUserId,y=s.dealer,h=y.list,v=y.pageIndex,b=y.pageSize,I=y.orderType,w=y.pageEnd,m=v,x=h,k=w,o||(m=1,x=[],k=!1),!k){r.next=8;break}return r.abrupt("return",!1);case 8:return r.prev=8,D={seriesId:p,factoryId:f,factoryUserId:g,cityId:d,orderType:I,pageIndex:m,pageSize:b},l&&c&&(D.lon=c,D.lat=l),r.next=13,n.getOpenSeriesLoveInfoListByConfig(D);case 13:if((O=r.sent).result){r.next=16;break}throw O;case 16:E=O.result,j=E.list,L=E.rowcount,q=j.map((function(e){return e.distance&&(e.distance=e.distance>1e3?"999km+":e.distance.toFixed(2)+"km"),e})),M=[].concat(t(x),t(q)),P=M.length===L,i.setData({"dealer.list":M,"dealer.pageEnd":P,networkFailed:!1}),r.next=27;break;case 23:r.prev=23,r.t0=r.catch(8),console.log("error",r.t0),i.setData({"dealer.list":m>1?h:[],"dealer.pageEnd":!0,networkFailed:!0});case 27:return r.prev=27,i.setData({networkAwait:!1}),r.finish(27);case 30:case"end":return r.stop()}}),a,null,[[8,23,27,30]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/select-dealers/index.js'});require("factory-package/components/select-dealers/index.js");
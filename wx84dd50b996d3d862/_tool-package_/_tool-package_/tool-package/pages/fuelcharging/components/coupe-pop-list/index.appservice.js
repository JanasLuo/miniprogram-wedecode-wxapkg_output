$gwx10_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_40 || [];
function gz$gwx10_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popup-myCoupon'])
Z([1,false])
Z([3,'优惠券'])
Z([3,'getMorePrize'])
Z([3,'prize-view'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'tag']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_40=true;
var x=['./tool-package/pages/fuelcharging/components/coupe-pop-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_40_1()
var eJL=_mz(z,'pop-up',['id',0,'showborder',1,'title',1],[],e,s,gg)
var bKL=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',3,'class',1],[],e,s,gg)
var oLL=_v()
_(bKL,oLL)
var xML=function(fOL,oNL,cPL,gg){
var oRL=_v()
_(cPL,oRL)
if(_oz(z,7,fOL,oNL,gg)){oRL.wxVkey=1
}
oRL.wxXCkey=1
return cPL
}
oLL.wxXCkey=2
_2z(z,5,xML,e,s,gg,oLL,'item','index','index')
_(eJL,bKL)
_(r,eJL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/fuelcharging/components/coupe-pop-list/index.wxml'] = [$gwx10_XC_40, './tool-package/pages/fuelcharging/components/coupe-pop-list/index.wxml'];else __wxAppCode__['tool-package/pages/fuelcharging/components/coupe-pop-list/index.wxml'] = $gwx10_XC_40( './tool-package/pages/fuelcharging/components/coupe-pop-list/index.wxml' );
	;__wxRoute = "tool-package/pages/fuelcharging/components/coupe-pop-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/fuelcharging/components/coupe-pop-list/index.js";define("tool-package/pages/fuelcharging/components/coupe-pop-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../../requests/request"),s=(e=require("../../../../../service/user"))&&e.__esModule?e:{default:e};Component({properties:{show:{type:Boolean,value:!0}},data:{isLast:!1,activateId:"oil-sale-2024",list:[]},methods:{show:function(){var e=this;return n(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading(),e.data.pageNo=1,e.setData({list:[]}),e.data.isLast=!1,t.next=6,e.getMorePrize();case 6:if(!(t.sent.length<=0)){t.next=11;break}return wx.hideLoading(),wx.showToast({icon:"none",title:"未找到中奖记录"}),t.abrupt("return");case 11:wx.hideLoading(),e.selectComponent("#popup-myCoupon").openPop();case 14:case"end":return t.stop()}}),t)})))()},jumpOilList:function(){wx.navigateTo({url:"/tool-package/pages/fuelcharging/index"})},viewDetail:function(e){var r=e.currentTarget.dataset.index,n=this.data.list[r];n.isopen=!n.isopen,this.setData(t({},"list[".concat(r,"]"),n))},close:function(){this.selectComponent("#popup-myCoupon").closePop()},getCoupeList:function(){var e=this;return n(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise(function(){var t=n(r().mark((function t(n,u){var i,o,c,p;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isLast){t.next=3;break}return n([]),t.abrupt("return");case 3:return t.next=6,s.default.getUser();case 6:return i=t.sent,o={data:{userId:i.userid,pageNo:e.data.pageNo,actiKey:e.data.activateId}},c=[],t.prev=9,t.next=12,(0,a.myPrizeList)(o);case 12:(p=t.sent).result&&p.result.length>0&&(p.result=p.result.map((function(e){return e.statusStr=1==e.status?"已使用":"去使用",e.isopen=!1,e})),c=p.result),t.next=18;break;case 16:t.prev=16,t.t0=t.catch(9);case 18:n(c);case 19:case"end":return t.stop()}}),t,null,[[9,16]])})));return function(e,r){return t.apply(this,arguments)}}()));case 1:case"end":return t.stop()}}),t)})))()},getMorePrize:function(){var e=this;return n(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise(function(){var t=n(r().mark((function t(n,a){var s;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getCoupeList();case 2:(s=t.sent).length>0?(e.setData({list:e.data.list.concat(s)}),e.data.pageNo++):e.data.isLast=!0,n(s),wx.stopPullDownRefresh();case 6:case"end":return t.stop()}}),t)})));return function(e,r){return t.apply(this,arguments)}}()));case 1:case"end":return t.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/fuelcharging/components/coupe-pop-list/index.js'});require("tool-package/pages/fuelcharging/components/coupe-pop-list/index.js");
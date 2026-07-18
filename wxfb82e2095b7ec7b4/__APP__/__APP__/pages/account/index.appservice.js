$gwx_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_50 || [];
function gz$gwx_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'linear-gradient(90deg, #FF9600 0%, #FF5A00 100%)'])
Z([3,'账户'])
Z([3,'container-list'])
Z([3,'onSwitchRevenueAndExpenses'])
Z([[7],[3,'revenueAndExpensesList']])
Z([3,'id'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[7],[3,'noMoreList']]])
Z([1,false])
Z([3,'end'])
Z([[7],[3,'isLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_50=true;
var x=['./pages/account/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_50_1()
var oNJ=_mz(z,'navigation-bar',['backgroundColor',0,'title',1],[],e,s,gg)
_(r,oNJ)
var xOJ=_n('view')
_rz(z,xOJ,'class',2,e,s,gg)
var cRJ=_n('switch-tab-revenue-expenses')
_rz(z,cRJ,'bind:switchRevenueAndExpenses',3,e,s,gg)
_(xOJ,cRJ)
var hSJ=_v()
_(xOJ,hSJ)
var oTJ=function(oVJ,cUJ,lWJ,gg){
var tYJ=_n('revenue-expenses-list-item')
_rz(z,tYJ,'item',6,oVJ,cUJ,gg)
_(lWJ,tYJ)
return lWJ
}
hSJ.wxXCkey=4
_2z(z,4,oTJ,e,s,gg,hSJ,'item','index','id')
var oPJ=_v()
_(xOJ,oPJ)
if(_oz(z,7,e,s,gg)){oPJ.wxVkey=1
var eZJ=_mz(z,'i-load-more',['loading',8,'tip',1],[],e,s,gg)
_(oPJ,eZJ)
}
var fQJ=_v()
_(xOJ,fQJ)
if(_oz(z,10,e,s,gg)){fQJ.wxVkey=1
var b1J=_n('i-load-more')
_(fQJ,b1J)
}
oPJ.wxXCkey=1
oPJ.wxXCkey=3
fQJ.wxXCkey=1
fQJ.wxXCkey=3
_(r,xOJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/account/index.wxml'] = [$gwx_XC_50, './pages/account/index.wxml'];else __wxAppCode__['pages/account/index.wxml'] = $gwx_XC_50( './pages/account/index.wxml' );
	;__wxRoute = "pages/account/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/account/index.js";define("pages/account/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/toConsumableArray"),t=require("../../utils/https"),a=require("../../utils/util"),s=getApp();Page({data:{balance:"",navBarHeight:s.globalData.navBarHeight,top:s.globalData.navBarHeight+20*s.globalData.localWidth/750,revenueAndExpensesList:[],isLoading:!1,noMoreList:!1},_begin:1,_totalPage:1,_lastTab:0,onLoad:function(e){this.getBalance(),this.fetchRevenueAndExpensesList()},onReachBottom:function(){this._begin<this._totalPage?(this._begin=this._begin+1,this.fetchRevenueAndExpensesList(this._lastTab)):this.setData({noMoreList:!0})},onSwitchRevenueAndExpenses:function(e){this._begin=1,this._totalPage=1,this.setData({noMoreList:!1});var t=e.detail.currentTab;this.fetchRevenueAndExpensesList(t)},showToast:function(){wx.showToast({title:"请使用APP查看，谢谢！",icon:"none",duration:2e3})},getBalance:function(){var e=this,n=wx.getStorageSync("myLocationInfo");t.requestPost({url:a.pageInfo.BSurl+"card!view",enableVisitor:!0,params:{accessToken:n.accessToken},message:"获取余额",hideModal:!0,success:function(t){1!=t.status||s.globalData.visitor?e.setData({balance:parseFloat(0)}):e.setData({balance:parseFloat(t.money)})},fail:function(e){}},!0)},fetchRevenueAndExpensesList:function(s){var n=this,i=wx.getStorageSync("myLocationInfo");n.setData({isLoading:!0}),t.requestPost({url:a.pageInfo.AppUrl+a.apiInfo.billSearch,params:{"query.type":s||"",accessToken:i.accessToken,"query.category":"用户","query.userId":i.userId,"query.begin":n._begin},success:function(t){var a=[];s==n._lastTab?a=[].concat(e(n.data.revenueAndExpensesList),e(t.billVos)):(n._lastTab=s,a=t.billVos),n._totalPage==t.totalPage?n.setData({revenueAndExpensesList:a,isLoading:!1,noMoreList:!0}):n.setData({revenueAndExpensesList:a,isLoading:!1}),n._totalPage=t.totalPage},fail:function(e){}},!0)}});
},{isPage:true,isComponent:true,currentFile:'pages/account/index.js'});require("pages/account/index.js");
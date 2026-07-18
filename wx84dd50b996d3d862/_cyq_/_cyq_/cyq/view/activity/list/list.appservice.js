$gwx8_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_13 || [];
function gz$gwx8_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([[7],[3,'noneData']])
Z([[2,'!'],[[2,'!'],[[7],[3,'userinfo']]]])
Z([[7],[3,'listData']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'tapItem'])
Z([[6],[[7],[3,'item']],[3,'memberId']])
Z(z[6])
Z([[7],[3,'item']])
Z([[7],[3,'loadingMoreVisible']])
Z([3,'arcloading'])
Z([[2,'!'],[[7],[3,'loadingPageEnd']]])
Z([[2,'&&'],[[7],[3,'loadingPageEnd']],[[2,'>'],[[6],[[7],[3,'listData']],[3,'length']],[1,8]]])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_13=true;
var x=['./cyq/view/activity/list/list.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_13_1()
var lWC=_n('view')
_rz(z,lWC,'class',0,e,s,gg)
var aXC=e_[x[0]].i
_ai(aXC,x[1],e_,x[0],1,118)
var eZC=_v()
_(lWC,eZC)
var b1C=_oz(z,2,e,s,gg)
var o2C=_gd(x[0],b1C,e_,d_)
if(o2C){
var x3C=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
eZC.wxXCkey=3
o2C(x3C,x3C,eZC,gg)
gg.f=cur_globalf
}
else _w(b1C,x[0],1,171)
var tYC=_v()
_(lWC,tYC)
if(_oz(z,3,e,s,gg)){tYC.wxVkey=1
var o4C=_n('none-data')
_rz(z,o4C,'isLogin',4,e,s,gg)
_(tYC,o4C)
}
else{tYC.wxVkey=2
var c6C=_v()
_(tYC,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_mz(z,'list-item',['bindtap',7,'data-memberid',1,'id',2,'listData',3],[],c9C,o8C,gg)
_(o0C,aBD)
return o0C
}
c6C.wxXCkey=4
_2z(z,5,h7C,e,s,gg,c6C,'item','index','{{ item.id }}')
var f5C=_v()
_(tYC,f5C)
if(_oz(z,11,e,s,gg)){f5C.wxVkey=1
var tCD=_n('view')
_rz(z,tCD,'class',12,e,s,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,13,e,s,gg)){eDD.wxVkey=1
}
var bED=_v()
_(tCD,bED)
if(_oz(z,14,e,s,gg)){bED.wxVkey=1
}
eDD.wxXCkey=1
bED.wxXCkey=1
_(f5C,tCD)
}
f5C.wxXCkey=1
}
var oFD=_n('van-toast')
_rz(z,oFD,'id',15,e,s,gg)
_(lWC,oFD)
tYC.wxXCkey=1
tYC.wxXCkey=3
tYC.wxXCkey=3
aXC.pop()
_(r,lWC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/view/activity/list/list.wxml'] = [$gwx8_XC_13, './cyq/view/activity/list/list.wxml'];else __wxAppCode__['cyq/view/activity/list/list.wxml'] = $gwx8_XC_13( './cyq/view/activity/list/list.wxml' );
	;__wxRoute = "cyq/view/activity/list/list";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/view/activity/list/list.js";define("cyq/view/activity/list/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=i(require("../../../requests/request.js")),e=i(require("../../../lib/ui/toast/toast.js"));function i(t){return t&&t.__esModule?t:{default:t}}Page({data:{needLoginBackReload:!0,networkAwait:!0,networkFailed:!1,userinfo:!1,pageNum:1,pageSize:10,listData:[],noneData:!1,loadingPageEnd:!1,loadingMoreVisible:!1,isDoingGetData:!1},onLoad:function(t){getApp().ah_stat().Event.stat("evt","show","autowx_carfriend_activity_ownerlist_show"),this.getUserInfo(),this.init()},onShow:function(){getApp().ah_stat().pvBegin("autowx_home_activity_ownerlist_pv")},onHide:function(){getApp().ah_stat().pvEnd("autowx_home_activity_ownerlist_pv")},onUnload:function(){getApp().ah_stat().pvEnd("autowx_home_activity_ownerlist_pv")},onReachBottom:function(){this.data.isDoingGetData||this.data.loadingPageEnd||(this.setData({loadingMoreVisible:!0,loadingPageEnd:!1}),this.init())},onPullDownRefresh:function(){this.setData({needLoginBackReload:1,networkAwait:!0,networkFailed:!1,pageNum:1,listData:[],noneData:!1,loadingPageEnd:!1,loadingMoreVisible:!1,isDoingGetData:!1}),this.init(),wx.stopPullDownRefresh()},init:function(t){if(t&&2==t)this.setData({loadingMoreVisible:!1,noneData:!0,networkAwait:!1,networkFailed:!1});else if(this.data.userinfo){var a={data:{uc_ticket:this.data.userinfo.data.session,memberId:this.data.userinfo.data.userid,pageIndex:this.data.pageNum,pageSize:this.data.pageSize,_appid:"app"}};this.getListData(a)}else this.setData({loadingMoreVisible:!1,noneData:!0,networkAwait:!1,networkFailed:!1})},loginBackReload:function(){this.getUserInfo(),this.init()},reloadData:function(){this.init()},getListData:function(i){var n=this;if(!this.data.isDoingGetData)try{a.default.getActivityListById(i).then((function(a){if(0===a.returncode){var i=a.result;if(!i.list.length)return void(n.data.listData.length?n.setData({loadingPageEnd:!0,loadingMoreVisible:!0}):n.setData({loadingMoreVisible:!1,noneData:!0,networkAwait:!1,networkFailed:!1}));n.setData({noneData:!1}),i.list.length<n.data.pageSize?n.setData({loadingPageEnd:!0,loadingMoreVisible:!0}):n.setData({pageNum:++n.data.pageNum,loadingMoreVisible:!1}),n.setData({listData:[].concat(t(n.data.listData),t(i.list)),networkAwait:!1,networkFailed:!1})}else n.data.listData.length?((0,e.default)("网络异常"),n.setData({loadingMoreVisible:!1,noneData:!1,networkAwait:!1,networkFailed:!1})):n.setData({loadingMoreVisible:!1,noneData:!0,networkAwait:!1,networkFailed:!1})}))}catch(t){this.setData({loadingMoreVisible:!1,noneData:!1,networkAwait:!1,networkFailed:!0})}finally{this.setData({isDoingGetData:!1})}},getUserInfo:function(){var t=wx.getStorageSync("cachekey.userinfo");t?this.setData({userinfo:t}):this.setData({userinfo:!1})},tapItem:function(t){t.currentTarget.id;wx.navigateTo({url:"/cyq/view/activity/detail/detail?id=".concat(t.currentTarget.id,"&memberId=").concat(t.currentTarget.dataset.memberid),fail:function(){(0,e.default)("网络异常")}})}});
},{isPage:true,isComponent:true,currentFile:'cyq/view/activity/list/list.js'});require("cyq/view/activity/list/list.js");
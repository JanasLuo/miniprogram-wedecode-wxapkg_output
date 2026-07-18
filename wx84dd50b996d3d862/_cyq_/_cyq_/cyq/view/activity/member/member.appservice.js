$gwx8_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_14 || [];
function gz$gwx8_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([[7],[3,'noneData']])
Z([[2,'!'],[[2,'!'],[[7],[3,'userinfo']]]])
Z([[7],[3,'listData']])
Z([[6],[[7],[3,'item']],[3,'memberId']])
Z([3,'member-info'])
Z([3,'member-name'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'role']],[1,1]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'number']],[1,1]])
Z([[7],[3,'isCreator']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'role']],[1,2]])
Z([[7],[3,'loadingMoreVisible']])
Z([3,'arcloading'])
Z([[2,'!'],[[7],[3,'loadingPageEnd']]])
Z([[2,'&&'],[[7],[3,'loadingPageEnd']],[[2,'>'],[[6],[[7],[3,'listData']],[3,'length']],[1,15]]])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_14=true;
var x=['./cyq/view/activity/member/member.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_14_1()
var oHD=_n('view')
_rz(z,oHD,'class',0,e,s,gg)
var fID=e_[x[0]].i
_ai(fID,x[1],e_,x[0],1,118)
var hKD=_v()
_(oHD,hKD)
var oLD=_oz(z,2,e,s,gg)
var cMD=_gd(x[0],oLD,e_,d_)
if(cMD){
var oND=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
hKD.wxXCkey=3
cMD(oND,oND,hKD,gg)
gg.f=cur_globalf
}
else _w(oLD,x[0],1,171)
var cJD=_v()
_(oHD,cJD)
if(_oz(z,3,e,s,gg)){cJD.wxVkey=1
var lOD=_n('none-data')
_rz(z,lOD,'isLogin',4,e,s,gg)
_(cJD,lOD)
}
else{cJD.wxVkey=2
var tQD=_v()
_(cJD,tQD)
var eRD=function(oTD,bSD,xUD,gg){
var fWD=_n('view')
_rz(z,fWD,'class',7,oTD,bSD,gg)
var hYD=_n('view')
_rz(z,hYD,'class',8,oTD,bSD,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,9,oTD,bSD,gg)){oZD.wxVkey=1
}
var c1D=_v()
_(hYD,c1D)
if(_oz(z,10,oTD,bSD,gg)){c1D.wxVkey=1
}
oZD.wxXCkey=1
c1D.wxXCkey=1
_(fWD,hYD)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,11,oTD,bSD,gg)){cXD.wxVkey=1
var o2D=_v()
_(cXD,o2D)
if(_oz(z,12,oTD,bSD,gg)){o2D.wxVkey=1
}
o2D.wxXCkey=1
}
cXD.wxXCkey=1
_(xUD,fWD)
return xUD
}
tQD.wxXCkey=2
_2z(z,5,eRD,e,s,gg,tQD,'item','index','{{ item.memberId }}')
var aPD=_v()
_(cJD,aPD)
if(_oz(z,13,e,s,gg)){aPD.wxVkey=1
var l3D=_n('view')
_rz(z,l3D,'class',14,e,s,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,15,e,s,gg)){a4D.wxVkey=1
}
var t5D=_v()
_(l3D,t5D)
if(_oz(z,16,e,s,gg)){t5D.wxVkey=1
}
a4D.wxXCkey=1
t5D.wxXCkey=1
_(aPD,l3D)
}
aPD.wxXCkey=1
}
var e6D=_n('van-toast')
_rz(z,e6D,'id',17,e,s,gg)
_(oHD,e6D)
cJD.wxXCkey=1
cJD.wxXCkey=3
fID.pop()
_(r,oHD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cyq/view/activity/member/member.wxml'] = [$gwx8_XC_14, './cyq/view/activity/member/member.wxml'];else __wxAppCode__['cyq/view/activity/member/member.wxml'] = $gwx8_XC_14( './cyq/view/activity/member/member.wxml' );
	;__wxRoute = "cyq/view/activity/member/member";__wxRouteBegin = true;__wxAppCurrentFile__="cyq/view/activity/member/member.js";define("cyq/view/activity/member/member.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=(i(require("../../../../service/user.js")),i(require("../../../requests/request.js"))),e=i(require("../../../lib/ui/toast/toast.js"));function i(t){return t&&t.__esModule?t:{default:t}}Page({data:{needLoginBackReload:!0,networkAwait:!0,networkFailed:!1,userinfo:!1,noneData:!1,isCreator:!1,pageNum:1,pageSize:20,listData:[],propData:{},loadingPageEnd:!1,loadingMoreVisible:!1,isDoingGetData:!1},onLoad:function(t){getApp().ah_stat().Event.stat("evt","show","autowx_carfriend_Regist_list_page_show");var a=this;this.getOpenerEventChannel().on("appendMemberFromDetail",(function(t){a.setData({propData:t}),a.init(a)}))},onShow:function(){getApp().ah_stat().pvBegin("autowx_home_Regist_list_page_pv")},onHide:function(){getApp().ah_stat().pvEnd("autowx_home_Regist_list_page_pv")},onUnload:function(){getApp().ah_stat().pvEnd("autowx_home_Regist_list_page_pv")},onReachBottom:function(){this.data.isDoingGetData||this.data.loadingPageEnd||(this.setData({loadingMoreVisible:!0,loadingPageEnd:!1}),this.init(this))},onPullDownRefresh:function(){this.setData({networkAwait:!0,networkFailed:!1,userinfo:!1,noneData:!1,isCreator:!1,pageNum:1,listData:[],loadingPageEnd:!1,loadingMoreVisible:!1,isDoingGetData:!1}),this.init(this),wx.stopPullDownRefresh()},init:function(t){if(t.getUserInfo(),t.data.userinfo){var a={data:{activityId:t.data.propData.id,uc_ticket:t.data.userinfo.data.session,state:t.data.propData.state,pageIndex:t.data.pageNum,pageSize:t.data.pageSize,_appid:"app"}};t.getMemeberData(a)}else t.setData({loadingMoreVisible:!1,noneData:!0,networkAwait:!1,networkFailed:!1})},loginBackReload:function(){this.getUserInfo(),this.init(this)},reloadData:function(){this.init(this)},getMemeberData:function(i){var n=this;if(!this.data.isDoingGetData){this.setData({isDoingGetData:!0});try{a.default.getActivityMemberById(i).then((function(a){if(0===a.returncode){var i=a.result,o=-1;i.list&&i.list.length||(n.data.listData.length?n.setData({loadingPageEnd:!0,loadingMoreVisible:!0}):n.setData({loadingMoreVisible:!1,noneData:!0,networkAwait:!1,networkFailed:!1})),i.list=i.list.map((function(t){return 1===t.role&&(o=t.memberId),t.createTime&&(t.createDate=t.createTime.slice(0,10),t.createHour=t.createTime.slice(11,16)),t})),o===n.data.userinfo.data.userid&&n.setData({isCreator:!0}),i.list.length<n.data.pageSize?n.setData({loadingPageEnd:!0,loadingMoreVisible:!0}):n.setData({pageNum:++n.data.pageNum,loadingMoreVisible:!1}),n.setData({listData:[].concat(t(n.data.listData),t(i.list)),networkAwait:!1,networkFailed:!1})}else n.data.listData.length?((0,e.default)("网络异常"),n.setData({loadingMoreVisible:!1,noneData:!1,networkAwait:!1,networkFailed:!1})):n.setData({loadingMoreVisible:!1,noneData:!0,networkAwait:!1,networkFailed:!1})}))}catch(t){this.setData({loadingMoreVisible:!1,noneData:!1,networkAwait:!1,networkFailed:!0})}finally{this.setData({isDoingGetData:!1})}}},getUserInfo:function(){var t=wx.getStorageSync("cachekey.userinfo");t?this.setData({userinfo:t}):this.setData({userinfo:!1})}});
},{isPage:true,isComponent:true,currentFile:'cyq/view/activity/member/member.js'});require("cyq/view/activity/member/member.js");
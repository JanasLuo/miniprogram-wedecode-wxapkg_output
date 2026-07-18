$gwx3_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_2 || [];
function gz$gwx3_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bbs-cnt'])
Z([3,'bbs-listbox'])
Z([3,'index'])
Z([[7],[3,'list']])
Z([3,'id'])
Z([3,'adIndex'])
Z([[7],[3,'adFeeds']])
Z([[2,'=='],[[7],[3,'index']],[[2,'-'],[[2,'-'],[[6],[[7],[3,'item']],[3,'SortNum']],[[7],[3,'adIndex']]],[1,1]]])
Z([[8],'item',[[7],[3,'item']]])
Z([3,'tmpl_ad'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'isvideo']],[1,1]])
Z([[10],[[7],[3,'item']]])
Z([3,'video'])
Z(z[11])
Z([3,'bbs'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_2=true;
var x=['./view/bbs/index.wxml','./tmpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_2_1()
var o6=_n('view')
_rz(z,o6,'class',0,e,s,gg)
var f7=_mz(z,'app-navigation',['back',-1,'home',-1],[],e,s,gg)
_(o6,f7)
var c8=_n('view')
_rz(z,c8,'class',1,e,s,gg)
var h9=e_[x[0]].i
_ai(h9,x[1],e_,x[0],1,599)
var o0=_v()
_(c8,o0)
var cAB=function(lCB,oBB,aDB,gg){
var bGB=_v()
_(aDB,bGB)
var oHB=function(oJB,xIB,fKB,gg){
var hMB=_v()
_(fKB,hMB)
if(_oz(z,7,oJB,xIB,gg)){hMB.wxVkey=1
var oNB=_v()
_(hMB,oNB)
var cOB=_oz(z,9,oJB,xIB,gg)
var oPB=_gd(x[0],cOB,e_,d_)
if(oPB){
var lQB=_1z(z,8,oJB,xIB,gg) || {}
var cur_globalf=gg.f
oNB.wxXCkey=3
oPB(lQB,lQB,oNB,gg)
gg.f=cur_globalf
}
else _w(cOB,x[0],1,808)
}
hMB.wxXCkey=1
return fKB
}
bGB.wxXCkey=2
_2z(z,6,oHB,lCB,oBB,gg,bGB,'item','adIndex','')
var eFB=_v()
_(aDB,eFB)
if(_oz(z,10,lCB,oBB,gg)){eFB.wxVkey=1
var aRB=_v()
_(eFB,aRB)
var tSB=_oz(z,12,lCB,oBB,gg)
var eTB=_gd(x[0],tSB,e_,d_)
if(eTB){
var bUB=_1z(z,11,lCB,oBB,gg) || {}
var cur_globalf=gg.f
aRB.wxXCkey=3
eTB(bUB,bUB,aRB,gg)
gg.f=cur_globalf
}
else _w(tSB,x[0],1,911)
}
else{eFB.wxVkey=2
var oVB=_v()
_(eFB,oVB)
var xWB=_oz(z,14,lCB,oBB,gg)
var oXB=_gd(x[0],xWB,e_,d_)
if(oXB){
var fYB=_1z(z,13,lCB,oBB,gg) || {}
var cur_globalf=gg.f
oVB.wxXCkey=3
oXB(fYB,fYB,oVB,gg)
gg.f=cur_globalf
}
else _w(xWB,x[0],1,978)
}
eFB.wxXCkey=1
return aDB
}
o0.wxXCkey=2
_2z(z,3,cAB,e,s,gg,o0,'item','index','id')
h9.pop()
_(o6,c8)
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/bbs/index.wxml'] = [$gwx3_XC_2, './view/bbs/index.wxml'];else __wxAppCode__['view/bbs/index.wxml'] = $gwx3_XC_2( './view/bbs/index.wxml' );
	;__wxRoute = "view/bbs/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/bbs/index.js";define("view/bbs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";e(require("../../utils/cache/cacheutil.js"));var t=e(require("../../utils/debounce.js"));function e(t){return t&&t.__esModule?t:{default:t}}var a=require("../../requests/request"),i=require("../../utils/util.js");require("../../service/user.js");Page({data:{clubs:[{img:"https://www2.autoimg.cn/newsdfs/g27/M01/7A/48/autohomecar__ChsEnV1DzRCAWdUXAAAB2yAUgGc694.png",text:"车系",jumpto:"/view/select/brand?type=bbs"},{img:"https://www2.autoimg.cn/newsdfs/g29/M08/79/37/autohomecar__ChsEn11DzS2AMppMAAACj3F8Gec497.png",text:"地区",jumpto:"/view/bbs/city"},{img:"https://www2.autoimg.cn/newsdfs/g3/M04/75/20/autohomecar__ChsEm11DzUSAA4NUAAABaMcehoI612.png",text:"主题",jumpto:"/view/bbs/classlist?type=theme"},{img:"https://www3.autoimg.cn/newsdfs/g1/M04/92/04/autohomecar__ChsEj11DzVOARNVWAAACsPmOM0o799.png",text:"热门",jumpto:"/view/bbs/classlist?type=hot"}],list:[],pageIndex:1,networkAwait:!0,networkFailed:!1},onLoad:function(t){getApp().ah_stat().Page.init(),getApp().ah_stat().Event.stat("evt","click","forum_click"),this.GetClubVideo(),this.getSwiperHadActivity()},onReady:function(){},onShareAppMessage:function(){return this.setData({navigationHidden:!0,navigationBarHeight:0}),getApp().globalShareAction({title:"汽车之家",path:"/view/bbs/index"})},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight})},onPullDownRefresh:function(){this.setData({recommendPageIndex:1}),this.GetClubVideo(),this.getSwiperHadActivity(),wx.stopPullDownRefresh()},tapBbs:function(t){var e=t.currentTarget.dataset.topicid;getApp().ah_stat().Event.stat("evt","click","forum_list",e),wx.navigateTo({url:"/detailpackage/pages/post-detail/index?id=".concat(e,"&type=0")})},GetClubVideo:function(){var t=this,e=this,n={data:{pageIndex:this.data.pageIndex}};a.GetClubVideo(n).then((function(e){t.setData({networkAwait:!1,networkFailed:!1}),0==e.result.list.length&&t.setData({BBSLoadingEnd:!0});var a=t.data.list.concat(e.result.list);a=a.map((function(t){if(t.imgs){var e=t.imgs.split(",");t.img=e[0]}return t})),t.setData({list:a,lowerbusy:!1})})).catch((function(t){i.error(t),e.setData({networkAwait:!1,networkFailed:!0}),wx.showToast({title:"加载失败"})}))},reloadData:function(){this.data.networkFailed&&(this.setData({networkAwait:!0,networkFailed:!1}),this.GetClubVideo(),that.getSwiperHadActivity())},onReachBottom:function(t){this.data.lowerbusy?console.log("加载正忙…"):(this.setData({pageIndex:this.data.pageIndex+1}),this.GetClubVideo())},tapHuoDong:function(){var t=encodeURIComponent("https://activity.app.autohome.com.cn/static/active_brand_car_v2/index.html?pvareaid=6832432&v=15585045661020");getApp().ah_stat().Event.stat("evt","click","auto_club_top_banner_click"),wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(t)})},jumptoClub:(0,t.default)((function(t){var e=t.currentTarget.dataset,a=e.index,i=e.jumpto;switch(a){case"0":getApp().ah_stat().Event.stat("evt","click","forum_top_series_click");break;case"1":getApp().ah_stat().Event.stat("evt","click","forum_top_area_click");break;case"2":getApp().ah_stat().Event.stat("evt","click","forum_top_topic_click");break;case"3":getApp().ah_stat().Event.stat("evt","click","forum_top_hot_click")}wx.navigateTo({url:i})}),500),getSwiperHadActivity:function(){var t=this;a.getSwiperHadActivity({data:{cid:"wxcar",clientType:105,status:0}}).then((function(e){var a=e.result;if(0!=a.slist.length){try{getApp().ah_stat().Event.stat("evt","show","auto_club_clublist_feed4_show","论坛4")}catch(t){console.warn(t)}t.setData({adFeeds:a.slist})}})).catch((function(t){console.warn(t)}))},bannerTapToNext:function(t){var e=t.currentTarget.dataset.item;try{var a=e.reportPoint,n={name:e.SweetName};getApp().ah_stat().Event.stat("evt","click",a,n)}catch(t){console.warn(t)}i.sweetJumpToNext(e)}});
},{isPage:true,isComponent:true,currentFile:'view/bbs/index.js'});require("view/bbs/index.js");
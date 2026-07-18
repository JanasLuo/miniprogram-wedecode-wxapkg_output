$gwx_XC_114=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_114 || [];
function gz$gwx_XC_114_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_114_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_114_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_114_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'formatList']])
Z([3,'index'])
Z([3,'item2'])
Z([[7],[3,'item']])
Z(z[1])
Z([[6],[[7],[3,'item2']],[3,'studyMenuId']])
Z([[6],[[7],[3,'item2']],[3,'studyFootagePackId']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_114_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_114_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_114=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_114=true;
var x=['./pages/youngcrops/youngcrops.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_114_1()
var aZ3=_v()
_(r,aZ3)
var t13=function(b33,e23,o43,gg){
var o63=_v()
_(o43,o63)
var f73=function(h93,c83,o03,gg){
var oB4=_v()
_(o03,oB4)
if(_oz(z,5,h93,c83,gg)){oB4.wxVkey=1
}
var lC4=_v()
_(o03,lC4)
if(_oz(z,6,h93,c83,gg)){lC4.wxVkey=1
}
oB4.wxXCkey=1
lC4.wxXCkey=1
return o03
}
o63.wxXCkey=2
_2z(z,3,f73,b33,e23,gg,o63,'item2','index','index')
return o43
}
aZ3.wxXCkey=2
_2z(z,0,t13,e,s,gg,aZ3,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_114";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_114();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/youngcrops/youngcrops.wxml'] = [$gwx_XC_114, './pages/youngcrops/youngcrops.wxml'];else __wxAppCode__['pages/youngcrops/youngcrops.wxml'] = $gwx_XC_114( './pages/youngcrops/youngcrops.wxml' );
	;__wxRoute = "pages/youngcrops/youngcrops";__wxRouteBegin = true;__wxAppCurrentFile__="pages/youngcrops/youngcrops.js";define("pages/youngcrops/youngcrops.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/createForOfIteratorHelper"),e=require("../../utils/util.js"),a=require("../../utils/https.js");getApp();Page({data:{masterList:[],activityList:[],formatList:[]},onLoad:function(t){},onReady:function(){},onShow:function(){this.getMyActivityInfo("06c42cba6bc9474c899f6da3b0b9395c"),this.getMaster(),this.getActivity()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"搞网球，就这么干！适合4-16岁的六个教学业务单元",imageUrl:"http://qiniu.wangqiuban.cn/FtZQSwiodmP9Cm2WPXxWVDHp1v5J"}},getMyActivityInfo:function(i){var n=this,r=wx.getStorageSync("myLocationInfo");a.requestPost({url:e.pageInfo.RenUrl+e.apiInfo.cityTennisActivityView,enableVisitor:!0,params:{id:i,accessToken:r.accessToken},message:"获取活动信息",success:function(e){var a,i=[],r=[],c=t(e.data.cityTennisActivityItemVos);try{for(c.s();!(a=c.n()).done;){var s,o=a.value,u=t(o.studyMenuSearchVos);try{for(u.s();!(s=u.n()).done;){var l=s.value;r.push(l),2==r.length&&(i.push(r),r=[])}}catch(t){u.e(t)}finally{u.f()}var f,g=t(o.studyFootagePackSearchVos);try{for(g.s();!(f=g.n()).done;){var y=f.value;y.hasFullContent||r.push(y),2==r.length&&(i.push(r),r=[])}}catch(t){g.e(t)}finally{g.f()}}}catch(t){c.e(t)}finally{c.f()}0!=r.length&&i.push(r),n.setData({formatList:i})},fail:function(t){}})},consult:function(){wx.makePhoneCall({phoneNumber:"18912380040"})},goFuhua:function(){wx.navigateTo({url:"/choiceness/pages/train-item/train-item?id=".concat("3276afbb66eb4f46979195a2ccdc11cc")})},trainerGojoin:function(){wx.navigateTo({url:"/citywide/pages/resource-list/resource-list"})},getMaster:function(){var t=this;a.requestPost({url:e.pageInfo.AppUrl+e.apiInfo.indexListMasterArticle,params:{"article1Query.begin":1},success:function(e){t.setData({masterList:e.indexmasterarticlevo.masterSearchVos})}},!0)},getActivity:function(){var t=this;wx.getStorageSync("myLocationInfo");a.requestPost({url:e.pageInfo.RenUrl+e.apiInfo.cityTennisActivitySearch,enableVisitor:!0,params:{"query.saleChannel":3,"query.begin":1},success:function(e){t.setData({activityList:e.data.rows})}},!0)},jumpStudy:function(t){var e=t.currentTarget.dataset.id;1==t.currentTarget.dataset.type?wx.navigateTo({url:"/citywide/pages/resource-jiao/resource-jiao?id=".concat(e)}):wx.navigateTo({url:"/citywide/pages/resource-su/resource-su?id=".concat(e)})},goActivity:function(t){var e=t.currentTarget.dataset.id;wx.navigateTo({url:"/choiceness/pages/train-item/train-item?id="+e})},goActivityItem:function(t){var e=t.currentTarget.dataset.id;wx.navigateTo({url:"/choiceness/pages/train-item/train-item?id=06c42cba6bc9474c899f6da3b0b9395c&itemId="+e})}});
},{isPage:true,isComponent:true,currentFile:'pages/youngcrops/youngcrops.js'});require("pages/youngcrops/youngcrops.js");
$gwx5_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_30 || [];
function gz$gwx5_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphoneX'],[1,'']]])
Z([1,true])
Z([[6],[[7],[3,'navData']],[3,'background']])
Z([3,'#000000'])
Z(z[1])
Z([[6],[[7],[3,'navData']],[3,'theme']])
Z([[6],[[7],[3,'navData']],[3,'title']])
Z([3,'content-box'])
Z([[7],[3,'topicList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'memberInfo']])
Z(z[1])
Z([3,'addLike'])
Z(z[1])
Z([3,'fujin_huatijuhe_list_img_click'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'fujin_huatijuhe_list_click'])
Z([3,'fujin_huatijuhe_list_reply_click'])
Z([3,'fujin_huatijuhe_list_zan_click'])
Z([[2,'||'],[[2,'!'],[[7],[3,'loadingPageEnd']]],[[2,'!='],[[6],[[7],[3,'topicList']],[3,'length']],[1,0]]])
Z([[7],[3,'loadingPageEnd']])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_30=true;
var x=['./package/pages/topic-aggregation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_30_1()
var c7E=_n('view')
_rz(z,c7E,'class',0,e,s,gg)
var o8E=_mz(z,'app-navigation',['back',1,'background',1,'color',2,'home',3,'iconTheme',4,'title',5],[],e,s,gg)
_(c7E,o8E)
var l9E=_n('view')
_rz(z,l9E,'class',7,e,s,gg)
var tAF=_v()
_(l9E,tAF)
var eBF=function(oDF,bCF,xEF,gg){
var fGF=_n('view')
var cHF=_mz(z,'article-author',['memberInfo',10,'unfollow',1],[],oDF,bCF,gg)
_(fGF,cHF)
var hIF=_mz(z,'topic-item',['bind:addLike',12,'hideTopicName',1,'imgEvent',2,'index',3,'item',4,'itemEvent',5,'replyEvent',6,'zanEvent',7],[],oDF,bCF,gg)
_(fGF,hIF)
_(xEF,fGF)
return xEF
}
tAF.wxXCkey=4
_2z(z,8,eBF,e,s,gg,tAF,'item','index','index')
var a0E=_v()
_(l9E,a0E)
if(_oz(z,20,e,s,gg)){a0E.wxVkey=1
var oJF=_n('app-load-more')
_rz(z,oJF,'loadEnd',21,e,s,gg)
_(a0E,oJF)
}
else{a0E.wxVkey=2
var cKF=_n('app-nodata')
_(a0E,cKF)
}
a0E.wxXCkey=1
a0E.wxXCkey=3
a0E.wxXCkey=3
_(c7E,l9E)
_(r,c7E)
var oLF=_mz(z,'app-user-login',['bind:success',22,'id',1],[],e,s,gg)
_(r,oLF)
var lMF=_n('app-privacy-setting')
_rz(z,lMF,'id',24,e,s,gg)
_(r,lMF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/topic-aggregation/index.wxml'] = [$gwx5_XC_30, './package/pages/topic-aggregation/index.wxml'];else __wxAppCode__['package/pages/topic-aggregation/index.wxml'] = $gwx5_XC_30( './package/pages/topic-aggregation/index.wxml' );
	;__wxRoute = "package/pages/topic-aggregation/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/topic-aggregation/index.js";define("package/pages/topic-aggregation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/defineProperty"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../utils/ImageCommon.js"),r=require("../../../service/like.js"),o=require("../../../requests/request"),s=require("../../../utils/util.js"),c=require("../../../service/user.js");Page({data:{isIphoneX:getApp().globalData.isIphoneX,navigationBarHeight:getApp().globalData.navigationBarHeight,narBarTheme:"",navigationHidden:!1,navData:{background:"transparent",theme:"white",title:""},bufferShow:!1,topicInfo:{},lastId:0,topicList:[],loadingPageEnd:!1,loading:!1},onLoad:function(t){t=s.handleParameters(t),getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_nearby_topic_list_pv"),this.data.id=t.id,this.getInfo(),this.getList()},onShareAppMessage:function(t){if("button"===t.from&&t.target&&t.target.dataset&&t.target.dataset.share)return getApp().globalShareAction(t.target.dataset.share);var e=this.data.topicInfo;return{title:e.name||"汽车之家",path:"/package/pages/topic-aggregation/index?id=".concat(e.id),imageUrl:e.backgroundImg}},onShow:function(){this.data.syncLike&&this.asyncLikeState()},onReachBottom:function(t){this.data.loading||this.data.loadingPageEnd||(this.data.loading=!0,this.getList())},onPageScroll:function(t){t.scrollTop>120?this.setData({"navData.background":"#FFFFFF","navData.theme":"black","navData.title":this.data.topicInfo.name}):this.setData({"navData.background":"transparent","navData.theme":"white","navData.title":""})},asyncLikeState:function(){var t=this;return n(e().mark((function n(){var i,o,s,c,u,d,l,p,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.data,o=i.topicList,s=i.syncLike,c=o.map((function(t){return t.id})),u=c.indexOf(s.id),o[u].status!=s.state){e.next=5;break}return e.abrupt("return");case 5:if(d=s.state){e.next=12;break}return e.next=9,(0,r.dislikeAction)({bizId:o[u].id,bizType:o[u].type});case 9:e.sent,e.next=15;break;case 12:return e.next=14,(0,r.likeAction)({bizId:o[u].id,bizType:o[u].type});case 14:e.sent;case 15:l="topicList[".concat(u,"].status"),p="topicList[".concat(u,"].likecount"),g=d?o[u].likecount+1:o[u].likecount-1,t.setData(a(a({},l,d),p,g));case 19:case"end":return e.stop()}}),n)})))()},getInfo:function(){var t=this;o.getAppTopicInfo({data:{_appid:"app",id:this.data.id}}).then((function(e){if(0==e.returncode){var a=e.result;a.pvCount=s.handelViewCount(a.pvCount),a.publishCount=s.handelViewCount(a.publishCount),t.setData({topicInfo:a})}}))},onPullDownRefresh:function(){this.data.lastId=0,this.data.topicList=[],this.data.loadingPageEnd=!1,this.getList(),wx.stopPullDownRefresh()},getList:function(){var e=this;o.getAdventureListByLastId({data:{_appid:"app",topicId:this.data.id,pageSize:5,lastId:this.data.lastId}}).then((function(a){if(e.data.loading=!1,0==a.returncode&&a.result){var n=a.result.list,o=0;n.forEach((function(t){if(t.content){var e=JSON.parse(t.content);try{e.imgs.length&&e.imgs.forEach((function(t,e,a){1===a.length?t.imgUrlVal=i.ImageCommon.ConvartImage(t.imgUrl,"1200x0_q100_c46_"):t.imgUrlVal=i.ImageCommon.ConvartImage(t.imgUrl,"600x0_q100_c43_")}))}catch(t){}t.content=e}else t.content={text:"",imgs:[]};t.replycount=t.replyCount?t.replyCount.replycount:0,t.likecount=t.prisedListCount?t.prisedListCount.count:0})),n=n.map((function(e){return t(t({},function(e){e.likecount=parseInt(e.likecount||0);var a=(0,r.likeQueryStatus)({bizId:e.id,bizType:e.type});return t(t({},e),{},{status:a,count:a?e.likecount+1:e.likecount})}(e)),{},{memberInfo:{identityType:"",publishtime:"".concat(e.friendlyTime).concat(e.ownerCar?"/"+e.ownerCar+"车主":""),memberId:e.memberId,avatar:e.headImage,nickname:e.memberName},shareInfo:{title:e.content.text,path:"/package/pages/topic-detail/index?id=".concat(e.id),imageUrl:e.content.imgs.length?e.content.imgs[0].imgUrl:""}})})),(n=e.data.topicList.concat(n)).length&&(o=n[n.length-1].snowflakeId),e.setData({loadingPageEnd:!a.result.isLoadMore,topicList:n,lastId:o})}else e.setData({loadingPageEnd:!0})}))},isLogin:function(){var t=c.getUser();return!(!t||2==t.userstate)||(c.authorizelogin(),!1)},addLike:function(t){var a=this;return n(e().mark((function n(){var i,o,s,u,d,l,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.detail,o=i.objectid,s=i.bizType,u=i.index,d=a.data.topicList,!(p=d[u].status)){e.next=9;break}return e.next=6,(0,r.dislikeAction)({bizId:o,bizType:s});case 6:l=e.sent,e.next=12;break;case 9:return e.next=11,(0,r.likeAction)({bizId:o,bizType:s});case 11:l=e.sent;case 12:if("toLogin"!==l){e.next=15;break}return c.appLogin({statArgv:{source:8}}),e.abrupt("return");case 15:return d[u].status=!p,d[u].likecount=p?d[u].likecount-1:d[u].likecount+1,a.setData({topicList:d}),e.abrupt("return");case 19:case"end":return e.stop()}}),n)})))()}});
},{isPage:true,isComponent:true,currentFile:'package/pages/topic-aggregation/index.js'});require("package/pages/topic-aggregation/index.js");
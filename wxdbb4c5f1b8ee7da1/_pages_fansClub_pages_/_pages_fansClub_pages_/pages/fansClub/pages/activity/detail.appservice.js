$gwx29_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_1 || [];
function gz$gwx29_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'活动详情'])
Z([3,'activity'])
Z([a,[3,'background-image: url('],[[6],[[7],[3,'activity']],[3,'imageURL']],[3,'); '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'padding-bottom: 60rpx;'],[1,'']]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'activity']],[3,'score']]]])
Z([[6],[[7],[3,'activity']],[3,'specialLabel']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_1=true;
var x=['./pages/fansClub/pages/activity/detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_1_1()
var oX=e_[x[0]].j
var lY=_n('fans-navigation')
_rz(z,lY,'navigationText',0,e,s,gg)
_(r,lY)
var aZ=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,3,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,4,e,s,gg)){e2.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
_(r,aZ)
_ic(x[1],e_,x[0],e,s,r,gg);
oX.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/activity/detail.wxml'] = [$gwx29_XC_1, './pages/fansClub/pages/activity/detail.wxml'];else __wxAppCode__['pages/fansClub/pages/activity/detail.wxml'] = $gwx29_XC_1( './pages/fansClub/pages/activity/detail.wxml' );
	;__wxRoute = "pages/fansClub/pages/activity/detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/activity/detail.js";define("pages/fansClub/pages/activity/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp(),i={0:"enroll",1:"view",2:"end",3:"end"},e=0,a=3,s=4;t.MoviePage({data:{activity:{},userId:null,time:{day:"0",hour:"00",min:"00",sec:"00"}},val_cid:"c_movie_f6dqv0k1",onLoad:function(t){wx.hideShareMenu();var i=t.activityId;this.activityId=i,this.stats("view","b_movie_w9wi0uoz_mv",{FanActivityID:this.activityId})},onShow:function(){var i=this,e=(t.getUser()||{}).userId;e&&this.setData({userId:e},(function(){i.fetchActivityDetail()}))},onShareAppMessage:function(){var t=this.data.activity;return this.stats("b_movie_kcwe8j3j_mc",{FanActivityID:this.activityId}),{title:t.name||"活动详情",path:"/pages/fansClub/pages/activity/detail?activityId="+this.activityId}},onEnroll:function(i){var e=this.data.activity,a=void 0;i&&this.collectFormId(i),"enroll"===e.status?(this.stats("b_movie_8pzftcez_mc",{FanActivityID:this.activityId}),a="/pages/fansClub/pages/activity/enroll-session?activityId="+this.activityId):"view"===e.status&&e.fanActivityItemId&&(a="/pages/fansClub/pages/activity/enroll-result?fanActivityItemId="+e.fanActivityItemId),a&&t.goto(a)},fetchActivityDetail:function(){var n=this,o=this.activityId;t.request().header({"content-type":"application/json",token:t.$user&&t.$user.token}).get("/api/planetplus/activity/details.json").query({fanActivityId:o}).proxyhost("fansclub").end().then((function(o){var c=o.body,r=c.success,l=c.data;if(r){var v=l.signUpStatus,h=l.remainTimeVO,u=l.onlineStatus,m=l.score,d=l.specialLabel;m=m&&m.split("\n"),d=d&&d.split("\n"),l.score=m,l.specialLabel=d,l.status=i[v],l.mode=u!=e?u:h.moreThan48?a:s,l.mode===s&&h.milliSecondTime>0&&(n.showRemainTime(h.milliSecondTime),n.countDownNow(h.milliSecondTime)),l.imageURL=t.img(l.imageURL,{w:750,h:320}),n.setData({activity:l})}}))},showRemainTime:function(t){var i={day:"",hour:"00",min:"00",sec:"00"};(t=Math.floor(t/1e3))>0&&(i.sec=(i.sec+t%60).substr(-2),i.min=(i.min+Math.floor((t-i.sec)/60)%60).substr(-2),i.hour=(i.hour+Math.floor((t-60*i.min-i.sec)/60/60)).substr(-2)),this.setData({time:i})},countDownNow:function(t){var i=this;this.timer&&clearInterval(this.timer),this.timer=setInterval((function(){t<1e3&&(clearInterval(i.timer),i.fetchActivityDetail()),t-=1e3,i.showRemainTime(t)}),1e3)},onUnload:function(){this.timer&&clearInterval(this.timer)},goback:function(){t.pages().length>1?t.goto(-1):t.goto("/pages/fansClub/pages/activity/list",!0)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/activity/detail.js'});require("pages/fansClub/pages/activity/detail.js");
$gwx7_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_0 || [];
function gz$gwx7_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hidePopup'])
Z([3,'cinema-subscribe-container'])
Z([[2,'&&'],[[7],[3,'oftenCinemas']],[[6],[[7],[3,'oftenCinemas']],[3,'length']]])
Z([[7],[3,'oftenCinemas']])
Z([3,'id'])
Z([[2,'<'],[[7],[3,'index']],[[7],[3,'offset']]])
Z([[10],[[7],[3,'item']]])
Z([3,'cinemaItem'])
Z([[2,'<'],[[7],[3,'offset']],[[6],[[7],[3,'oftenCinemas']],[3,'length']]])
Z([[7],[3,'nearestCinemas']])
Z([3,'cinemaId'])
Z(z[6])
Z(z[7])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_0=true;
var x=['./pages/cinema/subscribe/index.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["cinemaItem"]=function(e,s,r,gg){
var z=gz$gwx7_XC_0_1()
var b=x[0]+':cinemaItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinema/subscribe/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_0_1()
var oB=e_[x[0]].j
var xC=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
var cF=_v()
_(oD,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,5,cI,oH,gg)){aL.wxVkey=1
var tM=_v()
_(aL,tM)
var eN=_oz(z,7,cI,oH,gg)
var bO=_gd(x[0],eN,e_,d_)
if(bO){
var oP=_1z(z,6,cI,oH,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[0],1,752)
}
aL.wxXCkey=1
return oJ
}
cF.wxXCkey=2
_2z(z,3,hG,e,s,gg,cF,'item','index','id')
var fE=_v()
_(oD,fE)
if(_oz(z,8,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
}
var xQ=_v()
_(xC,xQ)
var oR=function(cT,fS,hU,gg){
var cW=_v()
_(hU,cW)
var oX=_oz(z,12,cT,fS,gg)
var lY=_gd(x[0],oX,e_,d_)
if(lY){
var aZ=_1z(z,11,cT,fS,gg) || {}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[0],1,1116)
return hU
}
xQ.wxXCkey=2
_2z(z,9,oR,e,s,gg,xQ,'item','index','cinemaId')
oD.wxXCkey=1
_(r,xC)
var t1=_n('toast')
_(r,t1)
_ic(x[1],e_,x[0],e,s,r,gg);
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinema/subscribe/index.wxml'] = [$gwx7_XC_0, './pages/cinema/subscribe/index.wxml'];else __wxAppCode__['pages/cinema/subscribe/index.wxml'] = $gwx7_XC_0( './pages/cinema/subscribe/index.wxml' );
	;__wxRoute = "pages/cinema/subscribe/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinema/subscribe/index.js";define("pages/cinema/subscribe/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../../components/toast/toast"),t=getApp();t.MoviePage({data:{isShow:!1,oftenCinemas:[],nearestCinemas:[],offset:10},onLoad:function(){var e=this;t.checkLogin((function(){e.getCinemaListData()}))},getCinemaListData:function(){var e=this,s=t.$location||{};wx.showLoading(),t.request().get("/mmcs/cinema/v1/select/cinemaSubList.json").query({cityId:s.city?s.city.id:1,lng:s.longitude||0,lat:s.latitude||0,channelId:t.channelId,userid:t.$user.userId}).header({token:t.$user.token}).proxyhost("api").end().then((function(t){wx.hideLoading(),200===t.statusCode&&t.body.success&&e.setData(t.body.data)})).catch((function(t){wx.hideLoading(),e.reportError("获取常去和附近影院列表失败",t)}))},togglePopup:function(){this.setData({isShow:!this.data.isShow})},hidePopup:function(){this.setData({isShow:!1})},toggleMore:function(){this.setData({offset:this.data.offset+10})},subscribe:function(s){var i=this,a=s.currentTarget.dataset,n=a.cinemaid;1!=a.sub?t.page().requestSubscribeMessage({tplKey:"release_notice",biz:"media",isShowGuide:!0,isShowReOpenGuide:!0}).catch((function(e){return e})).then((function(s){s.success&&s.allAccept?i.uploadSubScribe(n,1):t.get("subscribe_message_switch_off")&&e.showToast({type:"error",text:"订阅失败"})})):this.uploadSubScribe(n,0)},uploadSubScribe:function(s,i){var a=this;e.showToast({type:"loading",duration:!1}),t.request().post("/mmcs/cinema/v1/select/sub.json ").send({sub:i,cinemaId:s,userid:t.$user.userId}).header({token:t.$user.token}).proxyhost("api").end().then((function(n){var o=1===i?"订阅":"取消订阅";200===n.statusCode&&n.body.success?(e.showToast({type:"success",text:o+"成功"}),a.toggleListSub(s,i),1===i&&t.set("cinemaNoticeClosed",!0)):e.showToast({type:"error",text:o+"失败"})})).catch((function(t){e.showToast({text:"网络异常，请稍后再试"}),a.reportError("切换订阅失败",t)}))},toggleListSub:function(e,t){var s=this.data.oftenCinemas.map((function(s){return s.cinemaId===e&&(s.sub=t),s})),i=this.data.nearestCinemas.map((function(s){return s.cinemaId===e&&(s.sub=t),s}));this.setData({oftenCinemas:s,nearestCinemas:i})},onShareAppMessage:function(){return{title:"想知道常去影院什么时候上映影院吗？订阅后第一时间通知你",path:"/pages/movie/index"}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/cinema/subscribe/index.js'});require("pages/cinema/subscribe/index.js");
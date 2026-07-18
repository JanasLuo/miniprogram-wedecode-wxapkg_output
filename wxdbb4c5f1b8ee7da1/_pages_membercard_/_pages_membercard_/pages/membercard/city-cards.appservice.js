$gwx10_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_2 || [];
function gz$gwx10_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'cards']])
Z([3,'onTapNavi'])
Z([[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'from',[[7],[3,'from']]]],[[8],'card',[[7],[3,'item']]]])
Z([3,'newMembercard2'])
Z([[2,'==='],[[6],[[7],[3,'cards']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_2=true;
var x=['./pages/membercard/city-cards.wxml','_card.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_2_1()
var oPB=e_[x[0]].i
var lQB=e_[x[0]].j
_ai(oPB,x[1],e_,x[0],1,1)
var tSB=_v()
_(r,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_n('navigator')
_rz(z,fYB,'catchtap',1,oVB,bUB,gg)
var cZB=_v()
_(fYB,cZB)
var h1B=_oz(z,3,oVB,bUB,gg)
var o2B=_gd(x[0],h1B,e_,d_)
if(o2B){
var c3B=_1z(z,2,oVB,bUB,gg) || {}
var cur_globalf=gg.f
cZB.wxXCkey=3
o2B(c3B,c3B,cZB,gg)
gg.f=cur_globalf
}
else _w(h1B,x[0],1,162)
_(xWB,fYB)
return xWB
}
tSB.wxXCkey=2
_2z(z,0,eTB,e,s,gg,tSB,'item','index','')
var aRB=_v()
_(r,aRB)
if(_oz(z,4,e,s,gg)){aRB.wxVkey=1
}
_ic(x[2],e_,x[0],e,s,r,gg);
aRB.wxXCkey=1
oPB.pop()
lQB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/membercard/city-cards.wxml'] = [$gwx10_XC_2, './pages/membercard/city-cards.wxml'];else __wxAppCode__['pages/membercard/city-cards.wxml'] = $gwx10_XC_2( './pages/membercard/city-cards.wxml' );
	;__wxRoute = "pages/membercard/city-cards";__wxRouteBegin = true;__wxAppCurrentFile__="pages/membercard/city-cards.js";define("pages/membercard/city-cards.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp(),a=require("./scripts/image-base64").getAllBackgroundImage;t.MoviePage({data:{cards:void 0,from:"list"},val_cid:"c_mini_membercard_citycards",onLoad:function(){this.getCityCards()},onPullDownRefresh:function(){this.getCityCards()},getCityCards:function(){var e=this,r=t.$location,n=t.$user;this.loading(!0),t.request().get("/crystal/crystal/show/cityCardList.json").query({cityId:r.city?r.city.id:1,lat:r.latitude||0,lng:r.longitude||0,channelId:t.channelId||70001}).host("api").header({"content-type":"application/json",token:n.token}).ta().end().then((function(r){var n=r.body,c=n.success,o=n.data;200===r.statusCode&&c?a(o.cardList.map((function(t){return t.backgroundImage})),"城市影城卡列表页 - 获取背景图失败").then((function(t){t&&Object.keys(t).length&&o.cardList.forEach((function(a){a.backgroundImageUrl=t[a.backgroundImage]||"https://obj.pipi.cn/festatic/common/image/04476847724829ceba6f5ee691cd352b.png"}));var a=o.cardList;e.setData({cards:a},(function(){return e.loading(!1)})),wx.stopPullDownRefresh()})).catch((function(t){return e.reportError(t)})):(e.loading(!1),e.toast("网络异常，请稍后再试"),setTimeout((function(){t.goto(-1)}),3e3),e.reportError({message:"获取城市影城卡列表出错",res:r}))})).catch((function(t){e.data.cards?e.handleError(t):e.handleError(t,"page")}))},onShareAppMessage:function(){return{title:"影城卡，购票享会员折扣价",desc:"开卡享三大特权，低价购票 开卡礼包  特惠小吃",path:"pages/membercard/city-cards?"+t.shareParams()}},tapCard:function(a){t.goto("/pages/membercard/new-card?crystalCardId="+a.currentTarget.dataset.id)},tapHelpTips:function(){t.goto("/pages/membercard/instruction?type=2")}})}();
},{isPage:true,isComponent:true,currentFile:'pages/membercard/city-cards.js'});require("pages/membercard/city-cards.js");
$gwx10_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_1 || [];
function gz$gwx10_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'cityCinemaList']])
Z([3,'city'])
Z([3,'cinemas-section'])
Z([[2,'||'],[[2,'!'],[[7],[3,'hasCityInfo']]],[[2,'>'],[[7],[3,'index']],[1,0]]])
Z([3,'i'])
Z([3,'cinema'])
Z([[6],[[7],[3,'item']],[3,'cinemas']])
Z([3,'cinemaId'])
Z([[9],[[10],[[7],[3,'cinema']]],[[8],'isLast',[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'cinemas']],[3,'length']],[[2,'+'],[[7],[3,'i']],[1,1]]]]])
Z([3,'newcinema'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_1=true;
var x=['./pages/membercard/cinema-list.wxml','../../tpl/membercard.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_1_1()
var x5=e_[x[0]].i
var o6=e_[x[0]].j
_ai(x5,x[1],e_,x[0],1,1)
var f7=_v()
_(r,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_n('view')
_rz(z,lCB,'class',2,o0,h9,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,3,o0,h9,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
var eFB=function(oHB,bGB,xIB,gg){
var fKB=_v()
_(xIB,fKB)
var cLB=_oz(z,9,oHB,bGB,gg)
var hMB=_gd(x[0],cLB,e_,d_)
if(hMB){
var oNB=_1z(z,8,oHB,bGB,gg) || {}
var cur_globalf=gg.f
fKB.wxXCkey=3
hMB(oNB,oNB,fKB,gg)
gg.f=cur_globalf
}
else _w(cLB,x[0],1,807)
return xIB
}
tEB.wxXCkey=2
_2z(z,6,eFB,o0,h9,gg,tEB,'cinema','i','cinemaId')
aDB.wxXCkey=1
_(cAB,lCB)
return cAB
}
f7.wxXCkey=2
_2z(z,0,c8,e,s,gg,f7,'item','index','city')
_ic(x[2],e_,x[0],e,s,r,gg);
x5.pop()
o6.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/membercard/cinema-list.wxml'] = [$gwx10_XC_1, './pages/membercard/cinema-list.wxml'];else __wxAppCode__['pages/membercard/cinema-list.wxml'] = $gwx10_XC_1( './pages/membercard/cinema-list.wxml' );
	;__wxRoute = "pages/membercard/cinema-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/membercard/cinema-list.js";define("pages/membercard/cinema-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,n){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,n){var i=[],e=!0,r=!1,a=void 0;try{for(var o,c=t[Symbol.iterator]();!(e=(o=c.next()).done)&&(i.push(o.value),!n||i.length!==n);e=!0);}catch(t){r=!0,a=t}finally{try{!e&&c.return&&c.return()}finally{if(r)throw a}}return i}(t,n);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=getApp();n.MoviePage({data:{hasCityInfo:Boolean(n.$location.city&&n.$location.city.id),cityCinemaList:[],city:n.$location.city&&n.$location.city.nm||""},onLoad:function(i){var e=this,r=i.crystalCardId,a=n.$location;wx.showLoading({title:"加载中..."}),Promise.all([this.getCityCinemas(r),this.getAllCinemas(r)]).then((function(n){wx.hideLoading();var i=t(n,2),r=i[0],o=void 0===r?{}:r,c=i[1],s=void 0===c?{}:c,u=o.cinemas,l=s.cinemasByCity,d=[],y=!0,f={};if(u&&u.length?(u=e.sortFavorite(u),f.city=a.city.nm,f.cinemas=u):y=!1,l&&Object.keys(l).length)for(var h in l)d.push({city:h,cinemas:l[h]});d=d.sort((function(t,n){return t.city.localeCompare(n.city)})),y&&d.unshift(f),e.setData({hasCityInfo:y,cityCinemaList:d})}))},getCityCinemas:function(t){var i=this,e=n.$location,r=n.$user;return n.request().get("/crystal/crystal/show/cityCinemaList.json").query({crystalCardId:t,cityId:e.city?e.city.id:1,channelId:n.channelId,lat:e.latitude||-1,lng:e.longitude||-1}).header({"content-type":"application/json",token:r.token}).host("api").ta().end().then((function(t){if(200===t.statusCode&&t.body.success)return t.body.data;i.reportError("会员卡适用影院页获取城市影院失败",err)})).catch((function(t){i.reportError("会员卡适用影院页获取城市影院失败",t)}))},getAllCinemas:function(t){var i=this,e=n.$location,a=n.$user;return n.request().get("/crystal/crystal/show/nationCinemaList.json").query({crystalCardId:t,cityId:e.city?e.city.id:1,channelId:n.channelId,lat:e.latitude||-1,lng:e.longitude||-1}).header({"content-type":"application/json",token:a.token}).host("api").ta().end().then((function(t){if(200===t.statusCode&&t.body.success)return t.body.data})).catch((function(t){i.reportError("会员卡适用影院获取全部影院失败",t),r}))},sortFavorite:function(t){var n=t.filter((function(t){return!0===t.favorite})).sort((function(t,n){return t.distance-n.distance})),i=t.filter((function(t){return!1===t.favorite})).sort((function(t,n){return t.distance-n.distance}));return n.concat(i)},tapCinema:function(t){t.currentTarget.dataset.sell&&!this.data.fromShow&&n.goto("../cinemasub/cinema?cinemaId="+t.currentTarget.dataset.id)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/membercard/cinema-list.js'});require("pages/membercard/cinema-list.js");
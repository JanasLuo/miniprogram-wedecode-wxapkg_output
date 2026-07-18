$gwx28_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_13 || [];
function gz$gwx28_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'movies']],[[6],[[7],[3,'movies']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_13=true;
var x=['./pages/cinemasub/fan-meeting-list.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_13_1()
var o4H=e_[x[0]].j
var x5H=_v()
_(r,x5H)
if(_oz(z,0,e,s,gg)){x5H.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
x5H.wxXCkey=1
o4H.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/fan-meeting-list.wxml'] = [$gwx28_XC_13, './pages/cinemasub/fan-meeting-list.wxml'];else __wxAppCode__['pages/cinemasub/fan-meeting-list.wxml'] = $gwx28_XC_13( './pages/cinemasub/fan-meeting-list.wxml' );
	;__wxRoute = "pages/cinemasub/fan-meeting-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cinemasub/fan-meeting-list.js";define("pages/cinemasub/fan-meeting-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MoviePage({data:{movies:[],textFromTicketStatus:{0:"购票",1:"满座",2:"停售",3:"停售",4:"购票",5:"特惠",6:"购票",7:"购票"}},onLoad:function(e){this.cinemaId=+e.cinemaId},onShow:function(){this.getFansMeeting()},getFansMeeting:function(){var t=this,a=e.$location,n=e.$user,i={channelId:70001,ci:a.city.id||1,cinemaId:this.cinemaId,clientType:"wechat_small_program"};e.request().get("/mmcs/cinema/feature/fansmeeting.json").query(i).header("token",n.token).host("api").decrawler().then((function(e){if(t.loading(!1),200===e.statusCode&&e.body.success){var a=e.body.data;t.setData({movies:a.fansMeetings})}})).catch((function(e){t.loading(!1)}))},onTapBuy:function(t){var a=t.currentTarget.dataset,n=a.seqno,i=a.status;2!==Number(i)&&3!==Number(i)&&e.goto("/pages/cinemasub/seat?seqNo="+n)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/cinemasub/fan-meeting-list.js'});require("pages/cinemasub/fan-meeting-list.js");
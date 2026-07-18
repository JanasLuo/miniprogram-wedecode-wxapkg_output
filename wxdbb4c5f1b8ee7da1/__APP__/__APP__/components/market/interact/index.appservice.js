$gwx_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_11 || [];
function gz$gwx_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showInterct']])
Z([3,'interact-container'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'interactData']],[3,'associaTool']],[1,0]],[[7],[3,'interaction']]])
Z([[2,'>='],[[6],[[7],[3,'interaction']],[3,'totalCount']],[1,100]])
Z([[7],[3,'showEffect']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'interactData']],[3,'ifDisscuss']],[1,0]],[[6],[[7],[3,'newComments']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_11=true;
var x=['./components/market/interact/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_11_1()
var f5J=_v()
_(r,f5J)
if(_oz(z,0,e,s,gg)){f5J.wxVkey=1
var c6J=_n('view')
_rz(z,c6J,'class',1,e,s,gg)
var h7J=_v()
_(c6J,h7J)
if(_oz(z,2,e,s,gg)){h7J.wxVkey=1
var c9J=_v()
_(h7J,c9J)
if(_oz(z,3,e,s,gg)){c9J.wxVkey=1
}
var o0J=_v()
_(h7J,o0J)
if(_oz(z,4,e,s,gg)){o0J.wxVkey=1
}
c9J.wxXCkey=1
o0J.wxXCkey=1
}
var o8J=_v()
_(c6J,o8J)
if(_oz(z,5,e,s,gg)){o8J.wxVkey=1
}
h7J.wxXCkey=1
o8J.wxXCkey=1
_(f5J,c6J)
}
f5J.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/market/interact/index.wxml'] = [$gwx_XC_11, './components/market/interact/index.wxml'];else __wxAppCode__['components/market/interact/index.wxml'] = $gwx_XC_11( './components/market/interact/index.wxml' );
	;__wxRoute = "components/market/interact/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/market/interact/index.js";define("components/market/interact/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../_constant"),e=getApp();e.MovieComponent({properties:{interactData:{type:Object,value:{}},movie:{type:Object,value:null}},data:{DEFAULT_AVATAR:t.DEFAULT_AVATAR,DEFAULT_TOPIC_ICON:"https://obj.pipi.cn/festatic/common/image/175c581b2ebf2334667c01a32a8676bf.png",showInterct:!1,newComments:[],interaction:null},lifetimes:{attached:function(){var t=this.data,o=t.interactData,n=t.movie,i=o.topicId,a=o.ifDisscuss,c=n.movieId;i&&c&&(this.getTopicDetail(i,c),0===a&&this.getTopicComment(i)),e.store.get("_market_topic_comment")&&e.store.remove("_market_topic_comment")}},pageLifetimes:{show:function(){var t=this.data,o=t.newComments,n=t.current,i=e.store.get("_market_topic_comment");i&&o&&o.length&&(e.store.remove("_market_topic_comment"),i.content&&(i.content=i.content.replace(/[\n]/g,"")),o.splice(n+1,0,i),this.setData({newComments:o}))}},methods:{getTopicDetail:function(t,o){var n=this;e.request().get("/review/topic/topic.json").header({token:e.getPropSafely("$user.token",e,"")}).query({topicId:t,movieId:o}).host("api").end().then((function(t){return t.body})).then((function(t){var o=t.data;t.success&&o?n.setData({topic:o,interaction:e.getPropSafely("interaction",o,{}),showInterct:!0}):n.setData({topicReqFinish:!0})})).catch((function(t){n.setData({topicReqFinish:!0}),n.reportError(t)}))},getTopicComment:function(t){var o=this;e.request().get("/review/topic/comments.json").host("api").query({topicId:t,offset:0,limit:30}).end().then((function(t){return t.body})).then((function(t){var e=t.data;if(e&&e.newComments&&e.newComments.length){var n=e.newComments.map((function(t){return t.content&&(t.content=t.content.replace(/[\n]/g,"")),t}));o.setData({newComments:n})}})).catch((function(t){o.reportError(t)}))},given:function(){var t=this;if(!this.loading){this.loading=!0;var o=this.data,n=o.interaction,i=o.interactData,a=n.interactionId,c=n.totalCount,r=void 0===c?0:c,s=i.topicId;e.checkLogin({success:function(){e.request().post("/review/topic/interact.json").header({token:e.getPropSafely("$user.token",e,"")}).host("api").send({interactionId:a}).allowErrObj().end().then((function(t){return t.body})).then((function(e){var o=e.success,i=e.data,a=e.error,c=void 0===a?{}:a;if(o){var m=i.buttonText;n.totalCount=++r,n.buttonText=m,t.setData({showEffect:!0,interaction:n},(function(){setTimeout((function(){t.setData({showEffect:!1}),t.loading=!1}),2e3)}))}else{t.loading=!1;var u=c.message;t.toast(u||"网络异常，请稍后再试～")}t.stats("b_fb4li6os",{type:"hdbutton",topic_id:s,custom:{region:6}})})).catch((function(e){t.loading=!1,t.toast("网络异常，请稍后再试～"),t.reportError(e)}))}})}},toTopicDetail:function(t){var o=t.currentTarget.dataset,n=o.send,i=o.comment,a=void 0===i?{}:i,c=this.data,r=c.interactData,s=c.movie,m=r.topicId,u="/pages/commentsub/topic?movieId="+s.movieId+"&topicId="+m;n&&(u+="&fromMarket=true"),this.stats("b_fb4li6os",{type:n?"textbox":"comment",topic_id:m,custom:{id:a.id||"",region:7}}),e.checkLogin({success:function(){e.goto(u)}})},swiperChange:function(t){var e=t.detail,o=e.current;e.source&&this.setData({current:o})}}})}();
},{isPage:false,isComponent:true,currentFile:'components/market/interact/index.js'});require("components/market/interact/index.js");
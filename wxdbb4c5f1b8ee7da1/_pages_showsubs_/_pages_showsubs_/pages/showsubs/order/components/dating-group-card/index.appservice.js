$gwx14_XC_84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_84 || [];
function gz$gwx14_XC_84_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_84_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_84_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_84_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_84_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_84_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_84=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_84=true;
var x=['./pages/showsubs/order/components/dating-group-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_84_1()
var l54=_v()
_(r,l54)
if(_oz(z,0,e,s,gg)){l54.wxVkey=1
}
l54.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_84();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/components/dating-group-card/index.wxml'] = [$gwx14_XC_84, './pages/showsubs/order/components/dating-group-card/index.wxml'];else __wxAppCode__['pages/showsubs/order/components/dating-group-card/index.wxml'] = $gwx14_XC_84( './pages/showsubs/order/components/dating-group-card/index.wxml' );
	;__wxRoute = "pages/showsubs/order/components/dating-group-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/order/components/dating-group-card/index.js";define("pages/showsubs/order/components/dating-group-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../../../scripts/store"),a=(t=e)&&t.__esModule?t:{default:t},r=getApp();r.MovieComponent({properties:{statusTxt:{value:"",type:String},projectId:{value:0,type:Number},orderId:{value:0,type:Number}},data:{showModal:!1,avatarList:[],chatUrlParams:null},attached:function(){this.getUserList()},methods:{getUserList:function(){var t=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,a){return function r(n,s){try{var o=e[n](s),i=o.value}catch(t){return void a(t)}if(!o.done)return Promise.resolve(i).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(i)}("next")}))}}(regeneratorRuntime.mark((function e(){var n,s,o,i,u,c;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=a.default.get("chatUrlParams")){e.next=3;break}return e.abrupt("return");case 3:if(+n.projectId==+t.data.projectId){e.next=5;break}return e.abrupt("return");case 5:return a.default.set("chatUrlParams",""),t.statsVal={order_id:t.data.orderId,custom:{yb_activity_id:n.teamId}},t.setData({chatUrlParams:n}),s=n.teamId,e.next=11,r.request().get("/lbentertainment/team/members.json").host("playyard").token().header({"content-type":"application/json"}).query({teamId:s}).end().then((function(t){return t.body}));case 11:o=e.sent,i=o.success,u=o.data,i&&u.avatars&&(c=(u.avatars||[]).map((function(t){return r.img(t,{w:60,h:60,l:0})})),t.setData({avatarList:c,showModal:!0}),t.stats("view","b_movie_q3josz4o_mv",t.statsVal));case 15:case"end":return e.stop()}}),e,t)})))()},closeListModal:function(){this.triggerEvent("hideModal"),this.setData({showModal:!1})},noop:function(){},gotoChatRoom:function(){var t=this;if(this.data.chatUrlParams){var e=Object.keys(this.data.chatUrlParams).map((function(e){return e+"="+t.data.chatUrlParams[e]})).join("&"),a=getCurrentPages(),n=a.findIndex((function(t){return"pages/playyard/chat-room/index"===t.route})),s=a.length-n-1;s>0?wx.navigateBack({delta:s}):r.goto("/pages/playyard/chat-room/index?"+e),this.stats("b_movie_q3josz4o_mc",this.statsVal)}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/order/components/dating-group-card/index.js'});require("pages/showsubs/order/components/dating-group-card/index.js");
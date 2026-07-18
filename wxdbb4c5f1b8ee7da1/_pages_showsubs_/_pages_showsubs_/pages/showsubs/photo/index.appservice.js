$gwx14_XC_119=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_119 || [];
function gz$gwx14_XC_119_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_119_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_119_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_119_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'videoList']],[[2,'>'],[[6],[[7],[3,'videoList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'photoList']],[[2,'>'],[[6],[[7],[3,'photoList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[7],[3,'isErr']]],[[2,'==='],[[7],[3,'errType']],[1,'network']]])
Z([3,'reload'])
Z([3,'点击刷新'])
Z([1,true])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[7],[3,'isErr']]],[[2,'==='],[[7],[3,'errType']],[1,'server']]])
Z([3,'stand'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[7],[3,'isErr']]],[[2,'==='],[[7],[3,'errType']],[1,'unknown']]])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_119_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_119_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_119=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_119=true;
var x=['./pages/showsubs/photo/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_119_1()
var tQQB=e_[x[0]].j
var xUQB=_n('view')
var oVQB=_v()
_(xUQB,oVQB)
if(_oz(z,0,e,s,gg)){oVQB.wxVkey=1
}
var fWQB=_v()
_(xUQB,fWQB)
if(_oz(z,1,e,s,gg)){fWQB.wxVkey=1
}
oVQB.wxXCkey=1
fWQB.wxXCkey=1
_(r,xUQB)
var eRQB=_v()
_(r,eRQB)
if(_oz(z,2,e,s,gg)){eRQB.wxVkey=1
var cXQB=_mz(z,'err-page',['bind:buttonTap',3,'btnText',1,'showBtn',2],[],e,s,gg)
_(eRQB,cXQB)
}
var bSQB=_v()
_(r,bSQB)
if(_oz(z,6,e,s,gg)){bSQB.wxVkey=1
var hYQB=_n('err-page')
_rz(z,hYQB,'imgUrl',7,e,s,gg)
_(bSQB,hYQB)
}
var oTQB=_v()
_(r,oTQB)
if(_oz(z,8,e,s,gg)){oTQB.wxVkey=1
var oZQB=_n('err-page')
_rz(z,oZQB,'imgUrl',9,e,s,gg)
_(oTQB,oZQB)
}
_ic(x[1],e_,x[0],e,s,r,gg);
eRQB.wxXCkey=1
eRQB.wxXCkey=3
bSQB.wxXCkey=1
bSQB.wxXCkey=3
oTQB.wxXCkey=1
oTQB.wxXCkey=3
tQQB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_119";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_119();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/photo/index.wxml'] = [$gwx14_XC_119, './pages/showsubs/photo/index.wxml'];else __wxAppCode__['pages/showsubs/photo/index.wxml'] = $gwx14_XC_119( './pages/showsubs/photo/index.wxml' );
	;__wxRoute = "pages/showsubs/photo/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/photo/index.js";define("pages/showsubs/photo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({data:{photoList:[],videoList:[],id:null},onLoad:function(t){var r=this;return function(t){return function(){var r=t.apply(this,arguments);return new Promise((function(t,e){return function o(n,i){try{var a=r[n](i),s=a.value}catch(t){return void e(t)}if(!a.done)return Promise.resolve(s).then((function(t){o("next",t)}),(function(t){o("throw",t)}));t(s)}("next")}))}}(regeneratorRuntime.mark((function e(){var o,n,i,a;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,require.async("../../show/detail/scripts/error").then((function(t){Object.assign(r,t)}));case 2:return o=t.id,r.setData({options:t,isLoading:!0,id:o}),wx.showLoading({title:"加载中"}),e.prev=5,e.next=8,r.getPhotoStageList(o);case 8:e.next=16;break;case 10:e.prev=10,e.t0=e.catch(5),n="unknown",-1!==e.t0.message.indexOf("server")&&(n="server"),-1!==e.t0.message.indexOf("request:fail")&&(n="network"),r.setData({isErr:!0,errType:n});case 16:return e.prev=16,i=r,a=r.data.errType,r.setData({isLoading:!1},(function(){var t=void 0;"unknown"===a&&(t="loadUnknownError"),"server"===a&&(t="loadUnknownError"),"network"===a&&(t="loadNetworkError"),"noError"===a&&(t="noError"),wx.hideLoading(),i.errorHandler(t)})),e.finish(16);case 21:case"end":return e.stop()}}),e,r,[[5,10,16,21]])})))()},getPhotoStageList:function(r){var e=this;return t.request().get("https://wx.maoyan.com/maoyansh/myshow/ajax/v2/performance/getWrapList").query({projectId:r}).end().then((function(r){var o=r.body,n=o.code,i=o.data;if(200===n&&i)return i.photoStageList.forEach((function(r){r.formatPhotoUrl=t.img(r.photoUrl,{w:244,h:244})})),i.videoList.forEach((function(r){r.formatPhotoUrl=t.img(r.photoUrl,{w:244,h:244})})),e.setData({photoList:i.photoStageList||[],videoList:i.videoList||[],isErr:!1}),i;throw new Error("server error")})).catch((function(t){throw e.setData({isLoading:!1}),t}))},goToPreview:function(t){var r=t.currentTarget.dataset.index,e=this.data.photoList.map((function(t){return t.photoUrl}));void 0!==e&&wx.previewImage({current:e[r],urls:e})},goToVideo:function(r){var e=r.currentTarget.dataset.vid,o="/pages/showsubs/video/index?id="+this.data.id+"&vid="+e;t.goto(o)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/photo/index.js'});require("pages/showsubs/photo/index.js");
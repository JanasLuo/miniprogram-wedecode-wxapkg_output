$gwx_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_33 || [];
function gz$gwx_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-btn flex justify-around items-center h-30 px-12 text-center data-v-997a1c69'])
Z([3,'share'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_33=true;
var x=['./pages/main/note/components/engage-bar/engage-bar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_33_1()
var cIH=_mz(z,'button',['class',0,'openType',1],[],e,s,gg)
_(r,cIH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/main/note/components/engage-bar/engage-bar.wxml'] = [$gwx_XC_33, './pages/main/note/components/engage-bar/engage-bar.wxml'];else __wxAppCode__['pages/main/note/components/engage-bar/engage-bar.wxml'] = $gwx_XC_33( './pages/main/note/components/engage-bar/engage-bar.wxml' );
	;__wxRoute = "pages/main/note/components/engage-bar/engage-bar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/main/note/components/engage-bar/engage-bar.js";define("pages/main/note/components/engage-bar/engage-bar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../B26897A0C2DFB9CFD40EFFA786590F17.js"),n=require("../../../../../9A098844C2DFB9CFFC6FE043310A0F17.js"),o=require("../../../../../D34CE157C2DFB9CFB52A8950391B0F17.js"),t=require("../../../../../A5816B01C2DFB9CFC3E70306A14B0F17.js"),r=require("../../../../../495DF7D3C2DFB9CF2F3B9FD4023C0F17.js"),a=require("../../../../../D0123090C2DFB9CFB67458971E7B0F17.js"),c=require("../../../../../326773F6C2DFB9CF54011BF126FA0F17.js"),i=require("../../../../../5ED21626C2DFB9CF38B47E21F4CB0F17.js"),u=require("../../../../../E4C748F3C2DFB9CF82A120F4E11A0F17.js");require("../../../../../03C528E4C2DFB9CF65A340E38DAC0F17.js"),require("../../../../../A98E02C4C2DFB9CFCFE86AC3BF1A0F17.js"),require("../../../../../B1B9C4A6C2DFB9CFD7DFACA1DA9A0F17.js"),require("../../../../../7B27A596C2DFB9CF1D41CD91088A0F17.js"),require("../../../../../15E78140C2DFB9CF7381E94786D90F17.js"),require("../../../../../6F5D0DF5C2DFB9CF093B65F2C0AC0F17.js"),require("../../../../../4645BC91C2DFB9CF2023D496B68B0F17.js"),require("../../../../../B13AFDA7C2DFB9CFD75C95A031F90F17.js"),require("../../../../../C80C5347C2DFB9CFAE6A3B40B4CA0F17.js"),require("../../../../../E9D25454C2DFB9CF8FB43C53805B0F17.js"),require("../../../../../C457D354C2DFB9CFA231BB53C0CC0F17.js"),require("../../../../../9FA92405C2DFB9CFF9CF4C026F8C0F17.js"),require("../../../../../292E0573C2DFB9CF4F486D742F6B0F17.js"),require("../../../../../2E10DE91C2DFB9CF4876B696959B0F17.js"),require("../../../../../4D5626E3C2DFB9CF2B304EE4B97A0F17.js"),require("../../../../../90FF1DE0C2DFB9CFF69975E7B6890F17.js"),require("../../../../../3A66DCD5C2DFB9CF5C00B4D284E90F17.js"),require("../../../../../DDC63625C2DFB9CFBBA05E2255EA0F17.js"),require("../../../../../412F3B93C2DFB9CF2749539447BC0F17.js");var l=e.defineComponent({__name:"engage-bar",props:{noteId:{},color:{},interactInfo:{},type:{}},emits:["comment-click"],setup:function(l,s){var g=s.emit,d=o.useNoteStore(),m=t.useUserStore(),I=c.useExploreStore(),f=e.storeToRefs(m).loggedIn,v=g,p=l,k=e.ref(!1),j=e.toRefs(p),q=j.color,C=j.interactInfo,_=j.type,x=null,b=a.getBottomSafeHeight(),h=e.computed((function(){var e;return i.computedText((null==(e=C.value)?void 0:e.likedCount)||"","点赞",f.value)})),L=e.computed((function(){var e;return i.computedText((null==(e=C.value)?void 0:e.collectedCount)||"","收藏",f.value)})),N=e.computed((function(){var e;return i.computedText((null==(e=C.value)?void 0:e.commentCount)||"","评论",f.value)})),T={white:{engageWxIcon:n.Image.engageWxIcon,engageLikedIcon:n.Image.engageLikedIcon,engageUnLikedIcon:n.Image.engageUnLikedIconLight,engageCollectIcon:n.Image.engageCollectIcon,engageUnCollectIcon:n.Image.engageUnCollectIconLight,engageCommentIcon:n.Image.engageCommentIconLight},black:{engageWxIcon:n.Image.engageWxIcon,engageLikedIcon:n.Image.engageLikedIcon,engageUnLikedIcon:n.Image.engageUnLikedIconDark,engageCollectIcon:n.Image.engageCollectIconDark,engageUnCollectIcon:n.Image.engageUnCollectIconDark,engageCommentIcon:n.Image.engageCommentIconDark}},U=function(){e.index.navigateTo({url:u.Routes.Login})},S=function(){v("comment-click")},y=function(){var e,n=(null==(e=C.value)?void 0:e.liked)||!1,o=_.value;n?r.reportNoteElementClick(p.noteId,"normal"===o?"note_feed_cancel_like":"video_feed_cancel_like"):r.reportNoteElementClick(p.noteId,"normal"===o?"note_feed_like":"video_feed_like",{channelTabName:I.currentCategory,objectPosition:d.options.noteIdx?Number(d.options.noteIdx)+1:-1}),m.loggedIn?(k.value=!0,x&&clearTimeout(x),x=setTimeout((function(){k.value=!1}),500),d.handleNoteLikeStatus(!n,p.noteId)):U()},w=function(){var e,n=(null==(e=p.interactInfo)?void 0:e.collected)||!1,o=p.type;n?r.reportNoteElementClick(p.noteId,"normal"===o?"note_feed_cancel_fav":"video_feed_cancel_fav"):r.reportNoteElementClick(p.noteId,"normal"===o?"note_feed_fav":"video_feed_fav",{channelTabName:I.currentCategory,objectPosition:d.options.noteIdx?Number(d.options.noteIdx)+1:-1}),m.loggedIn?d.handleNoteCollectStatus(!n,p.noteId):U()};return function(o,t){var r,a;return{a:e.unref(n.Image).engageWxIcon,b:e.n({animating:e.unref(k)}),c:(null==(r=e.unref(C))?void 0:r.liked)?e.unref(n.Image).engageLikedIcon:T[e.unref(q)].engageUnLikedIcon,d:e.t(e.unref(h)),e:e.o(y),f:(null==(a=e.unref(C))?void 0:a.collected)?e.unref(n.Image).engageCollectIcon:T[e.unref(q)].engageUnCollectIcon,g:e.t(e.unref(L)),h:e.o(w),i:T[e.unref(q)].engageCommentIcon,j:e.t(e.unref(N)),k:e.o(S),l:"".concat(e.unref(q)),m:"black"===e.unref(q)?"#FFFFFF":"#000000",n:"black"===e.unref(q)?"1px solid var(--AlwaysDarkSeparator)":"none",o:"".concat(e.unref(b),"px")}}}}),s=e._export_sfc(l,[["__scopeId","data-v-997a1c69"]]);wx.createComponent(s);
},{isPage:false,isComponent:true,currentFile:'pages/main/note/components/engage-bar/engage-bar.js'});require("pages/main/note/components/engage-bar/engage-bar.js");
$gwx14_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_3 || [];
function gz$gwx14_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tab-comment'])
Z([[2,'&&'],[[7],[3,'loadingLogo']],[[2,'==='],[[7],[3,'commentInfo']],[1,null]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'commentInfo']],[3,'comment_score']],[1,0]],[[2,'=='],[[6],[[6],[[7],[3,'commentInfo']],[3,'comments']],[3,'length']],[1,0]]])
Z([3,'1'])
Z([3,'onScrollBottom'])
Z([3,'page-scroll-comment'])
Z([[7],[3,'topNum']])
Z([3,'true'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'commentInfo']],[3,'comment_score']],[1,0]],[[7],[3,'showSgHeader']]])
Z([[9],[[8],'sg_comment_score',[[7],[3,'sg_comment_score']]],[[8],'commentInfo',[[7],[3,'commentInfo']]]])
Z([3,'sg-tab-comment-header'])
Z([[2,'>'],[[6],[[7],[3,'commentInfo']],[3,'comment_score']],[1,0]])
Z([3,'comment-star-big'])
Z([[6],[[7],[3,'commentInfo']],[3,'comment_score']])
Z(z[3])
Z([3,'comment-info-wrap'])
Z([[6],[[7],[3,'commentInfo']],[3,'comments']])
Z([[6],[[7],[3,'item']],[3,'wm_comment_id']])
Z([3,'right-info-wrap'])
Z([3,'comment-info-sub'])
Z([3,'comment-score'])
Z([[6],[[7],[3,'item']],[3,'order_comment_score']])
Z([[2,'!=='],[[7],[3,'buzType']],[1,9]])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'comment_source_tip']],[1,'']])
Z([3,'item.comment_pics_thumbnail.length \x3e 0'])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'praise_food_list']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'comment_labels']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[7],[3,'buzType']],[1,9]],[[6],[[6],[[7],[3,'commentInfo']],[3,'comments']],[3,'length']]],[[2,'<'],[[2,'+'],[[7],[3,'poiCommentOffset']],[1,20]],[[6],[[7],[3,'commentInfo']],[3,'filter_type_num']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'buzType']],[1,9]],[[6],[[6],[[7],[3,'commentInfo']],[3,'comments']],[3,'length']]],[[7],[3,'hasMore']]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_3=true;
var x=['./sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxml','./sg-tab-comment-header.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_3_1()
var xQ=e_[x[0]].i
_ai(xQ,x[1],e_,x[0],1,1)
var oR=_n('view')
_rz(z,oR,'id',0,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,1,e,s,gg)){fS.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){fS.wxVkey=2
}
else{fS.wxVkey=3
var cT=_mz(z,'scroll-view',['bindscrolltolower',4,'class',1,'scrollTop',2,'scrollY',3],[],e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,8,e,s,gg)){hU.wxVkey=1
var cW=_v()
_(hU,cW)
var oX=_oz(z,10,e,s,gg)
var lY=_gd(x[0],oX,e_,d_)
if(lY){
var aZ=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[0],1,589)
}
else if(_oz(z,11,e,s,gg)){hU.wxVkey=2
var t1=_mz(z,'score',['myClass',12,'score',1],[],e,s,gg)
_(hU,t1)
}
else{hU.wxVkey=3
}
var e2=_n('view')
_rz(z,e2,'class',15,e,s,gg)
var o4=_v()
_(e2,o4)
var x5=function(f7,o6,c8,gg){
var o0=_n('view')
_rz(z,o0,'class',18,f7,o6,gg)
var aDB=_n('view')
_rz(z,aDB,'class',19,f7,o6,gg)
var bGB=_mz(z,'score',['myClass',20,'score',1],[],f7,o6,gg)
_(aDB,bGB)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,22,f7,o6,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,23,f7,o6,gg)){eFB.wxVkey=1
}
tEB.wxXCkey=1
eFB.wxXCkey=1
_(o0,aDB)
var cAB=_v()
_(o0,cAB)
if(_oz(z,24,f7,o6,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,25,f7,o6,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(o0,lCB)
if(_oz(z,26,f7,o6,gg)){lCB.wxVkey=1
}
cAB.wxXCkey=1
oBB.wxXCkey=1
lCB.wxXCkey=1
_(c8,o0)
return c8
}
o4.wxXCkey=4
_2z(z,16,x5,e,s,gg,o4,'item','index','{{item.wm_comment_id}}')
var b3=_v()
_(e2,b3)
if(_oz(z,27,e,s,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
_(cT,e2)
var oV=_v()
_(cT,oV)
if(_oz(z,28,e,s,gg)){oV.wxVkey=1
}
hU.wxXCkey=1
hU.wxXCkey=3
oV.wxXCkey=1
_(fS,cT)
}
fS.wxXCkey=1
fS.wxXCkey=3
_(r,oR)
xQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxml'] = [$gwx14_XC_3, './sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxml'];else __wxAppCode__['sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxml'] = $gwx14_XC_3( './sub-restaurant/restaurant-tabs/tab-comment/tab-comment.wxml' );
	;__wxRoute = "sub-restaurant/restaurant-tabs/tab-comment/tab-comment";__wxRouteBegin = true;__wxAppCurrentFile__="sub-restaurant/restaurant-tabs/tab-comment/tab-comment.js";define("sub-restaurant/restaurant-tabs/tab-comment/tab-comment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/toConsumableArray"),o=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../utils/get-poi-id.js"),a=require("../../../adapter/index.js"),i=require("../../../utils/param.js"),r=require("../../../api/index.js"),s=require("../../../utils/image-scale.js"),m=require("../../../api/analytics.js"),c=require("../../../constants.js"),_={properties:{loadComment:{type:Boolean,value:!1,observer:function(){this.loadCommentInfo(!0,!0)}},buzType:{type:Number},spuId:{type:Number,value:-999}},data:{topNum:0,commentInfo:null,poiCommentOffset:0,label_index:0,currentCategorieType:0,label_id:0,loadingLogo:!0,hasMore:!0,sg_comment_score:[]},loading:!1,created:function(){this.poiID=0,this.poi_id_str=""},detached:function(){},methods:{loadCommentInfo:function(_){var u=arguments,p=this;return o(e().mark((function o(){var l,d,g,f,h,b,v,y,C,I,D,k,x,w,T,O,j,q,L,B,N,M,S,z,A,E,G,P,Q,R,F,H,Y,J,K,U,V,W,X,Z,$,ee,te,oe;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(l=u.length>1&&void 0!==u[1]&&u[1],!p.loading){e.next=3;break}return e.abrupt("return");case 3:if(p.loading=!0,_&&p.setData({poiCommentOffset:0,topNum:0,hasMore:!0}),d=getCurrentPages()||[],g=d[d.length-1]||{},f=g.buz_type,h=9===f,null===p.data.poiCommentTotal||p.data.poiCommentOffset!==p.data.poiCommentTotal||h){e.next=11;break}return p.loading=!1,e.abrupt("return");case 11:if(!h||p.data.hasMore){e.next=13;break}return e.abrupt("return");case 13:return b=a.getStore().getState(),v=b.poi,y=v.id,C=v.poi_id_str,I=d[d.length-1]||{},D=I.options,k=D.poi_id,x=D.poi_id_str,p.poiID=y||k,p.poi_id_str=C||x,a.eventBus.fire("loading",!0),p.setData({loadingLogo:!0}),e.prev=19,w=h?r.drugPoiCommentInfo:r.poiCommentInfo,e.next=23,w({wmpoiid:p.poiID,poi_id_str:p.poi_id_str,comment_score_type:p.data.currentCategorieType,label_id:p.data.label_id,page_size:20,page_offset:p.data.poiCommentOffset});case 23:if(e.t0=e.sent,e.t0){e.next=26;break}e.t0={};case 26:for(T=e.t0,O=[],(j=Array.isArray(T.tag_scores)&&T.tag_scores.length>0&&T.tag_scores.every((function(e){return e.score>0})))&&(O=t(T.tag_scores)),p.setData({sg_comment_score:[].concat(t(O),[{tips:"配送评分",score:T.delivery_score}]),showSgHeader:!h&&j,showSgDefault:!h&&Array.isArray(T.tag_scores)&&!j}),T.comment_categories=T.comment_categories||[],q=T.comment_categories.length-1;q>-1;--q)L=T.comment_categories[q],T.comment_categories[q]={type:"",content:""},B=T.comment_score_type_infos[q].comment_score_type,N=T.comment_score_type_infos[q].total_count,M=L.replace(/\d+/g,(function(e){return"  ".concat(e)})),T.comment_categories[q].type=B,T.comment_categories[q].num=N,T.comment_categories[q].content=M,l&&(S=M.replace(/\([^\)]*\)/g,"").replace(/\+*/g,""),m.event({event_type:"view",val_bid:"b_ka54htyv",val_lab:{index:q,poi_id:n(p.poiID,p.poi_id_str),custom:{tag_type:B,tag_name:S,num:N}}}));for(z=function(e){var t=e.url;return s(t,350,350,80)},A=function(e){var t=e.url;return s(t,750,0,80)},E=(T.comments&&T.comments.length||0)-1;E>-1;--E)if((G=T.comments[E]).comment_pics_preview=G.comment_pics.map(A),G.comment_pics_thumbnail=G.comment_pics.map(z),G.comment_pics=null,P=new Date(1e3*G.comment_time),Q=P.getMonth()+1>=10?P.getMonth()+1:"0".concat(P.getMonth()+1),R=P.getDate()>=10?P.getDate():"0".concat(P.getDate()),G.comment_time="".concat(P.getFullYear(),".").concat(Q,".").concat(R),G.praise_food_list){for(F=[],H=[],Y=0;Y<G.praise_food_list.length;Y++)G.praise_food_list[Y].schema_uri&&(J=i.getQueryString(G.praise_food_list[Y].schema_uri,"spuid"),K=i.getQueryString(G.praise_food_list[Y].schema_uri,"sku_id"),F.push(J),H.push(K));G.spuidList=F,G.skuidList=H}T.comments&&T.comments.length>0&&(U=T.comment_categories[p.data.label_index],V=U.type,W=U.num,X=U.content,T.comments.forEach((function(e,t){m.event({event_type:"view",val_bid:"b_xjssk32u",val_lab:{index:t,poi_id:n(p.poiID,p.poi_id_str),custom:{tag_type:V,tag_name:X,num:W,spu_id:e.spuidList.join(","),sku_id:e.skuidList.join(","),comment_id:e.wm_comment_id||""}}})}))),p.setData({poiCommentTotal:T.filter_type_num,hasMore:T.has_more}),(Z=p.data.poiCommentOffset+20)<T.filter_type_num?p.setData({poiCommentOffset:Z}):p.setData({poiCommentOffset:T.filter_type_num}),_?(p.setData({commentInfo:T}),p.triggerEvent("postCommentsNumber",{commentsNum:T.comment_num})):($=p.data.commentInfo,ee=$.comments.concat(T.comments),$.comments=ee,p.setData({commentInfo:$})),p.setData({loadingLogo:!1}),e.next=50;break;case 44:e.prev=44,e.t1=e.catch(19),te=e.t1.code,oe=e.t1.message,p.setData({loadingLogo:!1}),te===c.CODE_GOTO_LOGIN||te===c.CODE_PRELOGIN?(a.eventBus.fire("reloadCommentInfo",(function(){a.eventBus.fire("confirm",{show:!1}),p.loadCommentInfo(_)})),a.eventBus.fire("confirm",{message:oe,textOk:"确定",textCancel:"去选购商品",ok:p.loadCommentInfo.bind(p,_),cancel:function(){wx.navigateBack({delta:1})}})):a.eventBus.fire("alert",{message:oe});case 50:p.loading=!1,a.eventBus.fire("loading",!1);case 52:case"end":return e.stop()}}),o,null,[[19,44]])})))()},onClickCommentTag:function(e){var t=e.currentTarget.dataset,o=t.index,a=t.type,i=t.num,r=t.content;this.setData({currentCategorieType:a,label_id:0,label_index:o}),this.loadCommentInfo(!0);var s=r?r.replace(/\([^\)]*\)/g,"").replace(/\+*/g,""):"",c=this.properties,_=c.buzType,u=c.spuId,p=9===_?"b_waimai_wcbdkjg8_mc":"b_k3siwzgp",l=9===_?{poi_id:n(this.poiID,this.poi_id_str),spuId:u,tag_name:s}:{index:o,poi_id:n(this.poiID,this.poi_id_str),custom:{tag_type:a,tag_name:s,num:i}};m.event({event_type:"click",val_bid:p,val_lab:l})},onClickLabelCommentTag:function(e){var t=e.currentTarget.dataset.labelid;this.setData({label_id:t,currentCategorieType:0}),this.loadCommentInfo(!0)},onScrollBottom:function(){this.loadCommentInfo()},onClickPhotos:function(e){var t=e.currentTarget.dataset,o=t.picarry,n=t.picnow;wx.previewImage({_mt:{sceneToken:"dj-d60ca6e14634d1fd"},showmenu:!1,current:o[n],urls:o})}}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component(_);
},{isPage:false,isComponent:true,currentFile:'sub-restaurant/restaurant-tabs/tab-comment/tab-comment.js'});require("sub-restaurant/restaurant-tabs/tab-comment/tab-comment.js");
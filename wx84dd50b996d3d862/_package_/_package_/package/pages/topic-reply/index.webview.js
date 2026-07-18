$gwx5_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_33 || [];
function gz$gwx5_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphoneX'],[1,'']]])
Z([1,true])
Z([3,'最新评论'])
Z([[2,'!'],[[7],[3,'isEmpty']]])
Z([3,'reply-cnt'])
Z([[2,'>'],[[6],[[7],[3,'replyList']],[3,'length']],[1,0]])
Z([3,'reply-list'])
Z([[7],[3,'replyList']])
Z([3,'index'])
Z([[7],[3,'id']])
Z([3,'likeReply'])
Z([3,'commentClick'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([1,38])
Z([3,'list-empty flex-column-center list__empty'])
Z([3,'暂无评论'])
Z(z[11])
Z([3,'commentFixClick'])
Z([3,'dislikeClick'])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z([[7],[3,'objectid']])
Z([3,'新鲜事详情'])
Z([1,false])
Z([[7],[3,'commentCount']])
Z([3,'700094'])
Z(z[1])
Z([[6],[[7],[3,'info']],[3,'status']])
Z(z[24])
Z([3,'topic-news'])
Z([[2,'?:'],[[7],[3,'replyShow']],[1,'replyShow'],[1,'']])
Z([[7],[3,'replyShow']])
Z([3,'38'])
Z([3,'closereply'])
Z([3,'reloadreply'])
Z([[7],[3,'chejiahaotypeId']])
Z([[2,'!'],[[2,'!'],[[7],[3,'replyFocus']]]])
Z(z[9])
Z([3,'2'])
Z([[7],[3,'replierName']])
Z([[7],[3,'rPlaceholder']])
Z([[7],[3,'replyContent']])
Z([[7],[3,'replyId']])
Z([[6],[[7],[3,'videoInfo']],[3,'title']])
Z([3,'submitClick'])
Z([3,'commentInputBox'])
Z([3,'userInfoClick'])
Z([3,'loginBox'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_33=true;
var x=['./package/pages/topic-reply/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_33_1()
var fWR=_n('view')
_rz(z,fWR,'class',0,e,s,gg)
var oZR=_mz(z,'app-navigation',['back',1,'title',1],[],e,s,gg)
_(fWR,oZR)
var cXR=_v()
_(fWR,cXR)
if(_oz(z,3,e,s,gg)){cXR.wxVkey=1
var c1R=_n('view')
_rz(z,c1R,'class',4,e,s,gg)
var o2R=_v()
_(c1R,o2R)
if(_oz(z,5,e,s,gg)){o2R.wxVkey=1
var l3R=_n('view')
_rz(z,l3R,'class',6,e,s,gg)
var a4R=_v()
_(l3R,a4R)
var t5R=function(b7R,e6R,o8R,gg){
var o0R=_n('view')
var fAS=_mz(z,'reply-item',['adventureId',9,'bind:likeReply',1,'bind:reply',2,'index',3,'item',4,'type',5],[],b7R,e6R,gg)
_(o0R,fAS)
_(o8R,o0R)
return o8R
}
a4R.wxXCkey=4
_2z(z,7,t5R,e,s,gg,a4R,'item','index','index')
_(o2R,l3R)
}
o2R.wxXCkey=1
o2R.wxXCkey=3
_(cXR,c1R)
}
else{cXR.wxVkey=2
var cBS=_n('view')
_rz(z,cBS,'class',15,e,s,gg)
var hCS=_n('list-empty')
_rz(z,hCS,'text',16,e,s,gg)
_(cBS,hCS)
_(cXR,cBS)
}
var oDS=_mz(z,'interactive-fixed',['comment',-1,'bind:comment',17,'bind:commentFix',1,'bind:dislike',2,'bind:like',3,'bind:share',4,'bizId',5,'bizType',6,'collect',7,'commentCount',8,'dataType',9,'dislike',10,'likeStatus',11,'share',12,'theme',13],[],e,s,gg)
_(fWR,oDS)
var cES=_n('view')
_rz(z,cES,'class',31,e,s,gg)
_(fWR,cES)
var hYR=_v()
_(fWR,hYR)
if(_oz(z,32,e,s,gg)){hYR.wxVkey=1
var oFS=_mz(z,'reply',['appid',33,'bind:closereply',1,'bind:reloadreply',2,'chejiahaotype',3,'focus',4,'objectId',5,'objectType',6,'rMemberName',7,'rPlaceholder',8,'replyContent',9,'replyId',10,'title',11],[],e,s,gg)
_(hYR,oFS)
}
cXR.wxXCkey=1
cXR.wxXCkey=3
cXR.wxXCkey=3
hYR.wxXCkey=1
hYR.wxXCkey=3
_(r,fWR)
var lGS=_mz(z,'comment-input-box',['bind:submit',45,'id',1],[],e,s,gg)
_(r,lGS)
var aHS=_mz(z,'app-user-login',['bind:userinfo',47,'id',1],[],e,s,gg)
_(r,aHS)
var tIS=_n('app-privacy-setting')
_rz(z,tIS,'id',49,e,s,gg)
_(r,tIS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_33";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/topic-reply/index.wxml'] = [$gwx5_XC_33, './package/pages/topic-reply/index.wxml'];else __wxAppCode__['package/pages/topic-reply/index.wxml'] = $gwx5_XC_33( './package/pages/topic-reply/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['package/pages/topic-reply/index.wxss'] = setCssToHead([[2,"./style/list-empty.wxss"],"body{background:#fff}\n.",[1],"list-empty__icon{margin-top:",[0,150],"}\n.",[1],"cnt{background:#fff;position:relative}\n.",[1],"reply-cnt{padding:",[0,40]," ",[0,0],"}\n.",[1],"reply-list{padding:",[0,8]," ",[0,40]," ",[0,0],"}\n.",[1],"title{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,0]," ",[0,40],"}\n.",[1],"title-left{color:#111e36;font-size:",[0,40],";font-weight:700}\n.",[1],"title-right{color:#111e36;font-size:",[0,28],"}\n.",[1],"user-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;padding:",[0,32]," ",[0,40],"}\n.",[1],"user-img{margin-right:",[0,16],";position:relative}\n.",[1],"headimg,.",[1],"user-img{height:",[0,64],";width:",[0,64],"}\n.",[1],"headimg{border-radius:50%}\n.",[1],"gender{bottom:",[0,0],";height:",[0,28],";position:absolute;right:",[0,0],";width:",[0,28],"}\n.",[1],"user-text{-webkit-flex:1;flex:1}\n.",[1],"name{color:#111e36;font-size:",[0,28],";font-weight:700}\n.",[1],"u-text{-webkit-align-items:center;align-items:center;color:#7e8da6;display:-webkit-flex;display:flex;font-size:",[0,24],";padding-top:",[0,10],"}\n.",[1],"u-text wx-text{color:#c5cad4;margin:",[0,0]," ",[0,5],"}\n.",[1],"image-box{position:relative}\n.",[1],"image-box-item{height:",[0,750],";width:100%}\n.",[1],"image-swiper{height:",[0,750],"}\n.",[1],"image-num{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.7);border-radius:",[0,18],";bottom:",[0,20],";color:#fff;display:-webkit-flex;display:flex;font-size:",[0,24],";font-weight:700;height:",[0,36],";-webkit-justify-content:center;justify-content:center;padding:",[0,0]," ",[0,12],";position:absolute;right:",[0,20],"}\n.",[1],"contant-box{padding:",[0,32]," ",[0,40],"}\n.",[1],"contant-text{-webkit-box-orient:vertical;-webkit-line-clamp:3;box-sizing:border-box;color:#111e36;display:-webkit-box;font-size:",[0,36],";line-height:",[0,56],";overflow:hidden}\n.",[1],"contant-text wx-text{color:#2873ff}\n.",[1],"city{-webkit-align-items:center;align-items:center;color:#7e8da6;display:-webkit-flex;display:flex;font-size:",[0,24],";padding-top:",[0,24],"}\n.",[1],"city .",[1],"icon-city{height:",[0,24],";margin-right:",[0,4],";width:",[0,24],"}\n.",[1],"replyShow{background:#fff;height:",[0,3800],"}\n.",[1],"list__empty{-webkit-flex:1;flex:1;height:80vh}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./package/pages/topic-reply/index.wxss:1:1615)",{path:"./package/pages/topic-reply/index.wxss"});
}
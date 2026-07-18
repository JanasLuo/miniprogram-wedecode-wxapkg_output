$gwx64_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_2 || [];
function gz$gwx64_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'comments']],[[2,'>'],[[6],[[7],[3,'comments']],[3,'length']],[1,3]]])
Z([3,'clickComment'])
Z([3,'comment-container'])
Z([3,'comment-mask'])
Z([[6],[[7],[3,'swiperData']],[3,'autoplay']])
Z([3,'onSwiperChange'])
Z([[6],[[7],[3,'swiperData']],[3,'circular']])
Z([3,'comment-swiper'])
Z([1,3])
Z([[6],[[7],[3,'swiperData']],[3,'interval']])
Z([[6],[[7],[3,'swiperData']],[3,'vertical']])
Z([3,'idx'])
Z([[7],[3,'comments']])
Z(z[11])
Z([a,[3,'comment-swiper-item '],[[2,'&&'],[[2,'==='],[[7],[3,'current']],[[7],[3,'idx']]],[1,'active']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,0]],[1,'short-comment'],[1,'']],[3,' '],[[2,'&&'],[[2,'&&'],[[2,'!=='],[[7],[3,'type']],[1,0]],[[2,'==='],[[2,'+'],[[7],[3,'current']],[1,2]],[[7],[3,'idx']]]],[1,'three']]])
Z([a,[3,'comment-image '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'current']],[[7],[3,'idx']]],[[2,'==='],[[7],[3,'type']],[1,0]]],[1,'user-image'],[1,'']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'current']],[[7],[3,'idx']]],[[6],[[7],[3,'item']],[3,'userImageUrl']]])
Z([[6],[[7],[3,'item']],[3,'userImageUrl']])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'current']],[[7],[3,'idx']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'userImageUrl']]]],[[2,'!=='],[[7],[3,'type']],[1,0]]])
Z([[7],[3,'defaultUserImg']])
Z([[2,'!=='],[[7],[3,'type']],[1,0]])
Z([3,'comment-text'])
Z([a,[[6],[[7],[3,'item']],[3,'nickname']],[3,'：'],[[6],[[7],[3,'item']],[3,'content']]])
Z(z[21])
Z([a,z[22][1],[3,'人评价：“'],z[22][3],[3,'”']])
Z(z[20])
Z([3,'comment-other'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'productComments']],[[6],[[7],[3,'productComments']],[3,'productCommentSummary']]],[[6],[[6],[[7],[3,'productComments']],[3,'productCommentSummary']],[3,'CommentCountStr']]])
Z([a,[3,'围观'],[[6],[[6],[[7],[3,'productComments']],[3,'productCommentSummary']],[3,'CommentCountStr']],[3,'条评价']])
Z([3,'火速围观改宝贝'])
Z([3,'comment-other-icon'])
Z([3,'https://img12.360buyimg.com/img/s40x40_jfs/t1/50497/13/17866/557/62736f17E96e0e958/0a2a0f713cfba1ea.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_2=true;
var x=['./pages/mini_video/components/comment-swiper/comment-swiper.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_2_1()
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
var xQ=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var fS=_n('view')
_rz(z,fS,'class',3,e,s,gg)
_(xQ,fS)
var cT=_mz(z,'swiper',['autoplay',4,'bindchange',1,'circular',2,'class',3,'displayMultipleItems',4,'interval',5,'vertical',6],[],e,s,gg)
var hU=_v()
_(cT,hU)
var oV=function(oX,cW,lY,gg){
var t1=_n('swiper-item')
var e2=_n('view')
_rz(z,e2,'class',14,oX,cW,gg)
var o4=_n('view')
_rz(z,o4,'class',15,oX,cW,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,16,oX,cW,gg)){x5.wxVkey=1
var f7=_n('image')
_rz(z,f7,'src',17,oX,cW,gg)
_(x5,f7)
}
var o6=_v()
_(o4,o6)
if(_oz(z,18,oX,cW,gg)){o6.wxVkey=1
var c8=_n('image')
_rz(z,c8,'src',19,oX,cW,gg)
_(o6,c8)
}
x5.wxXCkey=1
o6.wxXCkey=1
_(e2,o4)
var b3=_v()
_(e2,b3)
if(_oz(z,20,oX,cW,gg)){b3.wxVkey=1
var h9=_n('text')
_rz(z,h9,'class',21,oX,cW,gg)
var o0=_oz(z,22,oX,cW,gg)
_(h9,o0)
_(b3,h9)
}
else{b3.wxVkey=2
var cAB=_n('text')
_rz(z,cAB,'class',23,oX,cW,gg)
var oBB=_oz(z,24,oX,cW,gg)
_(cAB,oBB)
_(b3,cAB)
}
b3.wxXCkey=1
_(t1,e2)
_(lY,t1)
return lY
}
hU.wxXCkey=2
_2z(z,12,oV,e,s,gg,hU,'item','idx','idx')
_(xQ,cT)
var oR=_v()
_(xQ,oR)
if(_oz(z,25,e,s,gg)){oR.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',26,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,27,e,s,gg)){aDB.wxVkey=1
var tEB=_n('text')
var eFB=_oz(z,28,e,s,gg)
_(tEB,eFB)
_(aDB,tEB)
}
else{aDB.wxVkey=2
var bGB=_n('text')
var oHB=_oz(z,29,e,s,gg)
_(bGB,oHB)
_(aDB,bGB)
}
var xIB=_mz(z,'image',['class',30,'src',1],[],e,s,gg)
_(lCB,xIB)
aDB.wxXCkey=1
_(oR,lCB)
}
oR.wxXCkey=1
_(oP,xQ)
}
oP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/comment-swiper/comment-swiper.wxml'] = [$gwx64_XC_2, './pages/mini_video/components/comment-swiper/comment-swiper.wxml'];else __wxAppCode__['pages/mini_video/components/comment-swiper/comment-swiper.wxml'] = $gwx64_XC_2( './pages/mini_video/components/comment-swiper/comment-swiper.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/mini_video/components/comment-swiper/comment-swiper.wxss'] = setCssToHead([".",[1],"comment-container{font-size:",[0,24],";font-family:PingFangSC;font-weight:400;color:#1a1a1a}\n.",[1],"comment-container .",[1],"comment-mask{width:100%;position:absolute;z-index:1}\n.",[1],"comment-container .",[1],"comment-mask,.",[1],"comment-container .",[1],"comment-swiper{height:",[0,200],"}\n.",[1],"comment-container .",[1],"comment-image{display:inline-block;text-align:left;vertical-align:middle;margin-left:",[0,-8],"}\n.",[1],"comment-container .",[1],"comment-image wx-image{width:",[0,40],";height:",[0,40],";margin-top:",[0,5],";border-radius:50%}\n.",[1],"comment-container .",[1],"comment-image.",[1],"user-image{width:",[0,40],";height:",[0,40],";border-radius:50%;background:linear-gradient(138.19deg,hsla(0,0%,100%,.02),hsla(0,0%,100%,.8));margin-right:",[0,10],";margin-left:",[0,-10],"}\n.",[1],"comment-container .",[1],"comment-image.",[1],"user-image wx-image{width:",[0,22],";height:",[0,22],";margin-left:",[0,10],";margin-top:",[0,10],";border-radius:0}\n.",[1],"comment-container .",[1],"comment-other-icon{width:",[0,20],";height:",[0,20],";margin-left:",[0,15],"}\n.",[1],"comment-container .",[1],"comment-swiper-item{display:inline-block;max-width:",[0,596],";height:",[0,48],";background:#f5f5f5;border-radius:",[0,26],";margin-bottom:",[0,16],";padding:0 ",[0,10],";vertical-align:middle;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.",[1],"comment-container .",[1],"comment-swiper-item.",[1],"short-comment{background:rgba(0,0,0,.4);color:#fff;opacity:.8}\n.",[1],"comment-container .",[1],"comment-swiper-item.",[1],"short-comment.",[1],"active{background:rgba(0,0,0,.6);opacity:1;border:none}\n.",[1],"comment-container .",[1],"comment-swiper-item.",[1],"active{background:rgba(255,218,152,.1);border:",[0,2]," solid #fcdea8}\n.",[1],"comment-container .",[1],"comment-swiper-item.",[1],"three{background:#f8f8f8}\n.",[1],"comment-container .",[1],"comment-swiper-item .",[1],"comment-text{vertical-align:middle;text-align:center;line-height:",[0,48],";white-space:nowrap;padding:0 ",[0,16],"}\n.",[1],"comment-container .",[1],"comment-other{max-width:100%;display:inline-block;padding:0 ",[0,15],";height:",[0,48],";border:",[0,1]," solid #ccc;border-radius:",[0,28],";opacity:1;vertical-align:center;text-align:center;line-height:",[0,48],";vertical-align:middle;overflow:auto}\n.",[1],"comment-container .",[1],"comment-other wx-text{white-space:nowrap}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/mini_video/components/comment-swiper/comment-swiper.wxss:1:1919)",{path:"./pages/mini_video/components/comment-swiper/comment-swiper.wxss"});
}
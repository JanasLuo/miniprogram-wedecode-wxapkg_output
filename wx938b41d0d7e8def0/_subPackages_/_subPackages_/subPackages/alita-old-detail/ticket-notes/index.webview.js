$gwx0_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_7 || [];
function gz$gwx0_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice-modal'])
Z([1,24])
Z(z[1])
Z([3,'tpl-notice'])
Z([3,'tab-title'])
Z([3,'changeIndex'])
Z([a,[3,'tab-title-item '],[[2,'&&'],[[2,'==='],[[7],[3,'activeIndex']],[1,0]],[1,'active']]])
Z([3,'notice0'])
Z([3,'\n                购票须知\n            '])
Z(z[5])
Z([a,z[6][1],[[2,'&&'],[[2,'==='],[[7],[3,'activeIndex']],[1,1]],[1,'active']]])
Z([3,'notice1'])
Z([3,'\n                观演提示\n            '])
Z([3,'tab-content'])
Z([3,'true'])
Z([[6],[[6],[[7],[3,'noticeMatter']],[[7],[3,'activeIndex']]],[3,'ticketNoteList']])
Z([3,'notice-item'])
Z([3,'notice-item-content'])
Z([3,'item-title'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'item-desc'])
Z([a,[[6],[[7],[3,'item']],[3,'content']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'imgUrl']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'imgUrl']],[3,'length']],[1,0]]])
Z([3,'item-image'])
Z([1,true])
Z([3,'widthFix'])
Z([[6],[[7],[3,'item']],[3,'imgUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_7=true;
var x=['./subPackages/alita-old-detail/ticket-notes/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_7_1()
var cXD=_mz(z,'modal',['id',0,'topLeftRadius',1,'topRightRadius',1],[],e,s,gg)
var hYD=_n('view')
_rz(z,hYD,'class',3,e,s,gg)
var oZD=_n('view')
_rz(z,oZD,'class',4,e,s,gg)
var c1D=_mz(z,'view',['catchtap',5,'class',1,'id',2],[],e,s,gg)
var o2D=_oz(z,8,e,s,gg)
_(c1D,o2D)
_(oZD,c1D)
var l3D=_mz(z,'view',['catchtap',9,'class',1,'id',2],[],e,s,gg)
var a4D=_oz(z,12,e,s,gg)
_(l3D,a4D)
_(oZD,l3D)
_(hYD,oZD)
var t5D=_mz(z,'view',['class',13,'scrollY',1],[],e,s,gg)
var e6D=_v()
_(t5D,e6D)
var b7D=function(x9D,o8D,o0D,gg){
var cBE=_n('view')
_rz(z,cBE,'class',16,x9D,o8D,gg)
var hCE=_n('view')
_rz(z,hCE,'class',17,x9D,o8D,gg)
var cEE=_n('text')
_rz(z,cEE,'class',18,x9D,o8D,gg)
var oFE=_oz(z,19,x9D,o8D,gg)
_(cEE,oFE)
_(hCE,cEE)
var lGE=_n('text')
_rz(z,lGE,'class',20,x9D,o8D,gg)
var aHE=_oz(z,21,x9D,o8D,gg)
_(lGE,aHE)
_(hCE,lGE)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,22,x9D,o8D,gg)){oDE.wxVkey=1
var tIE=_mz(z,'image',['class',23,'lazyLoad',1,'mode',2,'src',3],[],x9D,o8D,gg)
_(oDE,tIE)
}
oDE.wxXCkey=1
_(cBE,hCE)
_(o0D,cBE)
return o0D
}
e6D.wxXCkey=2
_2z(z,15,b7D,e,s,gg,e6D,'item','index','')
_(hYD,t5D)
_(cXD,hYD)
_(r,cXD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['subPackages/alita-old-detail/ticket-notes/index.wxml'] = [$gwx0_XC_7, './subPackages/alita-old-detail/ticket-notes/index.wxml'];else __wxAppCode__['subPackages/alita-old-detail/ticket-notes/index.wxml'] = $gwx0_XC_7( './subPackages/alita-old-detail/ticket-notes/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['subPackages/alita-old-detail/ticket-notes/index.wxss'] = setCssToHead(["@font-face{font-family:iconfont;src:url(\x22data:application/x-font-woff2;charset\x3dutf-8;base64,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\x3d\x22) format(\x22woff2\x22)}\n.",[1],"iconfont{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:iconfont!important;font-size:",[0,32],";font-style:normal}\n.",[1],"icon-dianzan-dianjitai:before{content:\x22\\e665\x22}\n.",[1],"icon-xiangkan_:before{content:\x22\\e67c\x22}\n.",[1],"icon-xiangkanmian_:before{content:\x22\\e683\x22}\n.",[1],"icon-pingfenmian_:before{content:\x22\\e685\x22}\n.",[1],"icon-pingfen_:before{content:\x22\\e686\x22}\n.",[1],"icon-rili:before{content:\x22\\e69d\x22}\n.",[1],"icon-tixing16:before{content:\x22\\e792\x22}\n.",[1],"icon-lingdang_:before{content:\x22\\e6a4\x22}\n.",[1],"icon-jianhao:before{content:\x22\\e615\x22}\n.",[1],"icon-jiahao:before{content:\x22\\e612\x22}\n.",[1],"icon-haowutuijian:before{content:\x22\\e642\x22}\n.",[1],"icon-piaojiaxiaochengxu_:before{content:\x22\\e637\x22}\n.",[1],"icon-guanyudamai_1:before{content:\x22\\e60f\x22}\n.",[1],"icon-Successfulpayment:before{content:\x22\\e611\x22}\n.",[1],"icon-sousuo1:before{content:\x22\\e60a\x22}\n.",[1],"icon-sousuo2:before{content:\x22\\e60d\x22}\n.",[1],"icon-chouti_:before{content:\x22\\e602\x22}\n.",[1],"icon-tixing18:before{content:\x22\\e7b1\x22}\n.",[1],"icon-xiangkan24:before{content:\x22\\e636\x22}\n.",[1],"icon-icon-like-bold:before{content:\x22\\e610\x22}\n.",[1],"icon-zuoweitu18:before{content:\x22\\e7a8\x22}\n.",[1],"icon-dagou12:before{content:\x22\\e7a0\x22}\n.",[1],"icon-dacha12:before{content:\x22\\e7a3\x22}\n.",[1],"icon-gengduo:before{content:\x22\\e60c\x22}\n.",[1],"icon-guanyudamai_:before{content:\x22\\e60b\x22}\n.",[1],"icon-delete:before{content:\x22\\e605\x22}\n.",[1],"icon-wode1:before{content:\x22\\e67e\x22}\n.",[1],"icon-shouye1:before{content:\x22\\e67f\x22}\n.",[1],"icon-fenleiye:before{content:\x22\\e67a\x22}\n.",[1],"icon-_shoucang:before{content:\x22\\e609\x22}\n.",[1],"icon-_shoucangjihuo:before{content:\x22\\e608\x22}\n.",[1],"icon-fenxiang:before{content:\x22\\e607\x22}\n.",[1],"icon-liebiaoyedizhi:before{content:\x22\\e601\x22}\n.",[1],"icon-sousuo:before{content:\x22\\e620\x22}\n.",[1],"icon-wode:before{content:\x22\\e628\x22}\n.",[1],"icon-daohangdizhi:before{content:\x22\\e65e\x22}\n.",[1],"icon-shouqijiantou:before{content:\x22\\e676\x22}\n.",[1],"icon-xialajiantou:before{content:\x22\\e677\x22}\n.",[1],"icon-double-quote-left:before{content:\x22\\e60e\x22}\n.",[1],"icon-info:before{content:\x22\\e606\x22}\n.",[1],"icon-cutprice:before{content:\x22\\e604\x22}\n.",[1],"icon-mine:before{content:\x22\\e603\x22}\n.",[1],"icon-weixin:before{content:\x22\\e622\x22}\n.",[1],"icon-home:before{content:\x22\\e720\x22}\n.",[1],"icon-close:before{content:\x22\\e742\x22}\n.",[1],"icon-share:before{content:\x22\\e745\x22}\n.",[1],"icon-arrow-left:before{content:\x22\\e746\x22}\n.",[1],"icon-arrow-right:before{content:\x22\\e748\x22}\n.",[1],"icon-arrow-forward:before{content:\x22\\e76d\x22}\n.",[1],"icon-search:before{content:\x22\\e770\x22}\n.",[1],"icon-check-mark-outline:before{content:\x22\\e77c\x22}\n.",[1],"tpl-notice{-webkit-box-orient:vertical;-webkit-box-direction:normal;-webkit-flex-direction:column;flex-direction:column;height:100%}\n.",[1],"tpl-notice,.",[1],"tpl-notice .",[1],"tab-title{display:-webkit-box;display:-webkit-flex;display:flex}\n.",[1],"tpl-notice .",[1],"tab-title{-webkit-box-align:center;-webkit-align-items:center;align-items:center;color:#999;font-size:",[0,40],";padding:",[0,42]," ",[0,40],"}\n.",[1],"tpl-notice .",[1],"tab-title-item{margin-right:",[0,36],"}\n.",[1],"tpl-notice .",[1],"tab-title .",[1],"active{color:#111}\n.",[1],"tpl-notice .",[1],"tab-content{-webkit-box-flex:1;-webkit-overflow-scrolling:touch;display:block;-webkit-flex:1;flex:1;margin:0 ",[0,30],";overflow:scroll;padding:",[0,30]," 0}\n.",[1],"tpl-notice .",[1],"notice-item{display:-webkit-box;display:-webkit-flex;display:flex;margin:0 0 ",[0,40],"}\n.",[1],"tpl-notice .",[1],"notice-item .",[1],"iconfont{color:#ff993a;font-size:",[0,26],";margin-right:",[0,18],";margin-top:",[0,8],";width:",[0,24],"}\n.",[1],"tpl-notice .",[1],"notice-item-content{-webkit-box-flex:1;-webkit-flex:1;flex:1}\n.",[1],"tpl-notice .",[1],"notice-item-content .",[1],"item-title{color:#111;display:block;font-size:",[0,28],";letter-spacing:0;margin-bottom:",[0,16],"}\n.",[1],"tpl-notice .",[1],"notice-item-content .",[1],"item-desc{color:#888;display:block;font-size:",[0,26],";letter-spacing:0}\n.",[1],"tpl-notice .",[1],"notice-item-content .",[1],"item-image{margin-top:",[0,10],";width:100%}\n",],undefined,{path:"./subPackages/alita-old-detail/ticket-notes/index.wxss"});
}
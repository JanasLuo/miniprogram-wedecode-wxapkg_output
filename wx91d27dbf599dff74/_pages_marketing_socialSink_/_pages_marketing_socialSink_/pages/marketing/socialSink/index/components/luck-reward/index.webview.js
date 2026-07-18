$gwx71_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_4 || [];
function gz$gwx71_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reward gen-flex'])
Z([3,'luck-red gen-flex gen-bkg'])
Z([a,[3,'background-image: url('],[[2,'?:'],[[7],[3,'isOpened']],[[6],[[7],[3,'IMG']],[3,'REWARD_OPENED']],[[6],[[7],[3,'IMG']],[3,'REWARD_NO_OPEN']]],[3,')']])
Z([3,'logo'])
Z([[6],[[7],[3,'IMG']],[3,'JD_LOGO']])
Z([3,'openRule'])
Z([3,'rule'])
Z([a,[3,'规则 '],[1,'\x3e']])
Z([[2,'=='],[[7],[3,'isOpened']],[1,false]])
Z([3,'attract-text gen-oneline'])
Z([a,[3,'\n                '],[[2,'?:'],[[7],[3,'hasMaxNum']],[[2,'+'],[[2,'+'],[1,'第'],[[6],[[7],[3,'blessRewardInfo']],[3,'maxNum']]],[1,'个人红包最大哦']],[1,'头像最美的人红包最大哦']],[3,'\n            ']])
Z([3,'btn'])
Z([3,'clickBtn'])
Z([3,'gen-btn try-btn'])
Z([3,'试试手气'])
Z([[7],[3,'isShowHand']])
Z([3,'hand wobble-ver-right'])
Z([[6],[[7],[3,'IMG']],[3,'HAND']])
Z([[2,'>'],[[7],[3,'currentAmount']],[1,0]])
Z([3,'opened-text opened-hasreward gen-oneline'])
Z([3,'无门槛红包 购物抵扣'])
Z([3,'myreward'])
Z([a,[[12],[[6],[[7],[3,'common']],[3,'prizeTofixed2']],[[5],[[7],[3,'currentAmount']]]]])
Z(z[11])
Z([3,'goToUse'])
Z([3,'gen-btn use-btn'])
Z([a,[3,'去使用 '],z[7][2]])
Z([[7],[3,'isMaxHb']])
Z([3,'red-biggest'])
Z([[6],[[7],[3,'IMG']],[3,'RED_BIGGEST']])
Z([a,[3,'attract-text opened-text '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'NOREWARD_TEXT']],[3,'length']],[1,12]],[1,'noreward-text-2line'],[1,'']]])
Z([a,z[10][1],[[2,'||'],[[7],[3,'NOREWARD_TEXT']],[1,'哎呀，红包溜走啦～']],z[10][3]])
Z([[7],[3,'isShowRewardList']])
Z([3,'reward-list gen-flex swing-in-top-fwd'])
Z([[7],[3,'memberList']])
Z([3,'index'])
Z([3,'reward-item'])
Z([3,'serial'])
Z([a,[[6],[[7],[3,'item']],[3,'orderValue']],[3,'.']])
Z([3,'portrait'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'headImg']],[[6],[[7],[3,'IMG']],[3,'DEFAULT_PORTRAIT']]])
Z([3,'middle'])
Z([3,'nick-name'])
Z([3,'name gen-oneline'])
Z([a,[[6],[[7],[3,'item']],[3,'nickName']]])
Z([[6],[[7],[3,'item']],[3,'koi']])
Z([3,'big-text gen-oneline'])
Z([a,[3,'\n                        '],[[2,'?:'],[[2,'&&'],[[7],[3,'hasMaxNum']],[[2,'=='],[[6],[[7],[3,'blessRewardInfo']],[3,'maxNum']],[[6],[[7],[3,'item']],[3,'orderValue']]]],[[2,'+'],[[2,'+'],[1,'第'],[[6],[[7],[3,'blessRewardInfo']],[3,'maxNum']]],[1,'个人, 红包最大']],[1,'头像最美, 红包最大']],[3,'\n                    ']])
Z([3,'date'])
Z([a,[[6],[[7],[3,'item']],[3,'createTime']]])
Z([3,'cash'])
Z([a,[[12],[[6],[[7],[3,'common']],[3,'prizeTofixed2']],[[5],[[6],[[7],[3,'item']],[3,'prizeAmount']]]]])
Z([3,'retain-area'])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_4=true;
var x=['./pages/marketing/socialSink/index/components/luck-reward/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_4_1()
var cAB=_n('view')
_rz(z,cAB,'class',0,e,s,gg)
var lCB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tEB=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(lCB,tEB)
var eFB=_mz(z,'text',['catch:tap',5,'class',1],[],e,s,gg)
var bGB=_oz(z,7,e,s,gg)
_(eFB,bGB)
_(lCB,eFB)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,8,e,s,gg)){aDB.wxVkey=1
var oHB=_n('view')
_rz(z,oHB,'class',9,e,s,gg)
var xIB=_oz(z,10,e,s,gg)
_(oHB,xIB)
_(aDB,oHB)
var oJB=_n('view')
_rz(z,oJB,'class',11,e,s,gg)
var cLB=_mz(z,'view',['catch:tap',12,'class',1],[],e,s,gg)
var hMB=_oz(z,14,e,s,gg)
_(cLB,hMB)
_(oJB,cLB)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,15,e,s,gg)){fKB.wxVkey=1
var oNB=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(fKB,oNB)
}
fKB.wxXCkey=1
_(aDB,oJB)
}
else if(_oz(z,18,e,s,gg)){aDB.wxVkey=2
var oPB=_n('view')
_rz(z,oPB,'class',19,e,s,gg)
var lQB=_oz(z,20,e,s,gg)
_(oPB,lQB)
_(aDB,oPB)
var aRB=_n('view')
_rz(z,aRB,'class',21,e,s,gg)
var tSB=_oz(z,22,e,s,gg)
_(aRB,tSB)
_(aDB,aRB)
var eTB=_n('view')
_rz(z,eTB,'class',23,e,s,gg)
var bUB=_mz(z,'view',['catch:tap',24,'class',1],[],e,s,gg)
var oVB=_oz(z,26,e,s,gg)
_(bUB,oVB)
_(eTB,bUB)
_(aDB,eTB)
var cOB=_v()
_(aDB,cOB)
if(_oz(z,27,e,s,gg)){cOB.wxVkey=1
var xWB=_mz(z,'image',['class',28,'src',1],[],e,s,gg)
_(cOB,xWB)
}
cOB.wxXCkey=1
}
else{aDB.wxVkey=3
var oXB=_n('view')
_rz(z,oXB,'class',30,e,s,gg)
var fYB=_oz(z,31,e,s,gg)
_(oXB,fYB)
_(aDB,oXB)
}
aDB.wxXCkey=1
_(cAB,lCB)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,32,e,s,gg)){oBB.wxVkey=1
var cZB=_n('view')
_rz(z,cZB,'class',33,e,s,gg)
var h1B=_v()
_(cZB,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_n('view')
_rz(z,t7B,'class',36,o4B,c3B,gg)
var e8B=_n('view')
_rz(z,e8B,'class',37,o4B,c3B,gg)
var b9B=_oz(z,38,o4B,c3B,gg)
_(e8B,b9B)
_(t7B,e8B)
var o0B=_mz(z,'image',['class',39,'src',1],[],o4B,c3B,gg)
_(t7B,o0B)
var xAC=_n('view')
_rz(z,xAC,'class',41,o4B,c3B,gg)
var oBC=_n('view')
_rz(z,oBC,'class',42,o4B,c3B,gg)
var cDC=_n('view')
_rz(z,cDC,'class',43,o4B,c3B,gg)
var hEC=_oz(z,44,o4B,c3B,gg)
_(cDC,hEC)
_(oBC,cDC)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,45,o4B,c3B,gg)){fCC.wxVkey=1
var oFC=_n('view')
_rz(z,oFC,'class',46,o4B,c3B,gg)
var cGC=_oz(z,47,o4B,c3B,gg)
_(oFC,cGC)
_(fCC,oFC)
}
fCC.wxXCkey=1
_(xAC,oBC)
var oHC=_n('view')
_rz(z,oHC,'class',48,o4B,c3B,gg)
var lIC=_oz(z,49,o4B,c3B,gg)
_(oHC,lIC)
_(xAC,oHC)
_(t7B,xAC)
var aJC=_n('view')
_rz(z,aJC,'class',50,o4B,c3B,gg)
var tKC=_oz(z,51,o4B,c3B,gg)
_(aJC,tKC)
_(t7B,aJC)
_(l5B,t7B)
return l5B
}
h1B.wxXCkey=2
_2z(z,34,o2B,e,s,gg,h1B,'item','index','index')
_(oBB,cZB)
}
var eLC=_n('view')
_rz(z,eLC,'class',52,e,s,gg)
_(cAB,eLC)
oBB.wxXCkey=1
_(r,cAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/luck-reward/index.wxml'] = [$gwx71_XC_4, './pages/marketing/socialSink/index/components/luck-reward/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/luck-reward/index.wxml'] = $gwx71_XC_4( './pages/marketing/socialSink/index/components/luck-reward/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/socialSink/index/components/luck-reward/index.wxss'] = setCssToHead([[2,"./pages/marketing/socialSink/utils/common.wxss"],".",[1],"reward{font-family:JDZH-Regular;margin-top:",[0,48],"}\n.",[1],"reward .",[1],"luck-red{width:",[0,552],";height:",[0,320],";border-radius:",[0,28],";position:relative;background-color:#f8070e;z-index:1}\n.",[1],"reward .",[1],"luck-red .",[1],"logo{width:",[0,140],";height:",[0,66],";position:absolute;left:",[0,-14],"}\n.",[1],"reward .",[1],"luck-red .",[1],"rule{font-size:",[0,20],";font-weight:400;color:#ffb600;position:absolute;top:",[0,20],";right:",[0,17],"}\n.",[1],"reward .",[1],"luck-red .",[1],"attract-text{max-width:",[0,520],";font-weight:700;color:#fff;font-size:",[0,40],";text-align:center;margin-top:",[0,92],"}\n.",[1],"reward .",[1],"luck-red .",[1],"opened-text{color:#ae512d}\n.",[1],"reward .",[1],"luck-red .",[1],"noreward-text-2line{width:",[0,401],";font-size:",[0,32],";font-weight:400;color:#ae512d;margin-top:",[0,84],"}\n.",[1],"reward .",[1],"luck-red .",[1],"opened-hasreward{font-size:",[0,28],";font-weight:400;margin-top:",[0,54],"}\n.",[1],"reward .",[1],"luck-red .",[1],"myreward{max-width:",[0,300],";font-size:",[0,60],";font-weight:400;color:red;line-height:",[0,46],";margin-top:",[0,16],"}\n.",[1],"reward .",[1],"luck-red .",[1],"myreward:before{content:\x22¥\x22;font-size:",[0,40],"}\n.",[1],"reward .",[1],"luck-red .",[1],"red-biggest{width:",[0,140],";height:",[0,140],";position:absolute;top:",[0,44],";right:",[0,28],"}\n.",[1],"reward .",[1],"luck-red .",[1],"btn{position:absolute;bottom:",[0,58],"}\n.",[1],"reward .",[1],"luck-red .",[1],"btn .",[1],"gen-btn{width:",[0,340],";height:",[0,90],";background:#fcff00;border-radius:",[0,50],";font-size:",[0,40],";font-weight:700;text-align:center;line-height:",[0,90],"}\n.",[1],"reward .",[1],"luck-red .",[1],"btn .",[1],"try-btn{color:#ff3845}\n.",[1],"reward .",[1],"luck-red .",[1],"btn .",[1],"use-btn{border:",[0,2]," solid red;color:#ff1110}\n.",[1],"reward .",[1],"luck-red .",[1],"btn .",[1],"hand{position:absolute;bottom:",[0,-60],";right:",[0,-60],";width:",[0,120],";height:",[0,120],"}\n.",[1],"reward .",[1],"reward-list{width:",[0,640],";border-top:",[0,72]," solid;border-bottom:",[0,10]," solid;border-image-source:url(https://img30.360buyimg.com/img/jfs/t1/155165/1/28228/4619/63895b50E3e4fbf3c/3fcf6113e96448d4.png);border-image-slice:72 0 16 0 fill;border-image-width:1 0 2;padding-top:",[0,36],";margin-top:",[0,-58],"}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item{height:",[0,68],";width:",[0,640],";display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;padding:0 ",[0,32],";margin-bottom:",[0,24],";box-sizing:border-box}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"serial{font-size:",[0,24],";font-weight:400;color:#1a191a;width:",[0,30],";margin-right:",[0,16],"}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"portrait{width:",[0,68],";height:",[0,68],";margin-right:",[0,20],";border-radius:50%}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"middle{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"middle .",[1],"nick-name{display:-webkit-flex;display:flex;-webkit-align-items:flex-end;align-items:flex-end}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"middle .",[1],"nick-name .",[1],"name{max-width:",[0,126],";font-size:",[0,24],";font-weight:400;color:#1a191a}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"middle .",[1],"nick-name .",[1],"big-text{max-width:",[0,260],";background:#ffe7e7;border:",[0,1]," solid red;border-radius:",[0,28],";font-size:",[0,20],";font-weight:400;color:red;padding:",[0,2]," ",[0,8],";margin-left:",[0,12],"}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"middle .",[1],"date{font-size:",[0,20],";font-weight:400;color:#8c8c8c}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"cash{margin-left:auto;font-size:",[0,32],";font-weight:400;color:red}\n.",[1],"reward .",[1],"reward-list .",[1],"reward-item .",[1],"cash:before{content:\x22¥\x22}\n.",[1],"retain-area{height:",[0,250],"}\n.",[1],"swing-in-top-fwd{-webkit-animation:swing-in-top-fwd 1s cubic-bezier(.175,.885,.32,1.275) both;animation:swing-in-top-fwd 1s cubic-bezier(.175,.885,.32,1.275) both}\n@-webkit-keyframes swing-in-top-fwd{0%{-webkit-transform:rotateX(-100deg);transform:rotateX(-100deg);-webkit-transform-origin:top;transform-origin:top;opacity:0}\nto{-webkit-transform:rotateX(0deg);transform:rotateX(0deg);-webkit-transform-origin:top;transform-origin:top;opacity:1}\n}@keyframes swing-in-top-fwd{0%{-webkit-transform:rotateX(-100deg);transform:rotateX(-100deg);-webkit-transform-origin:top;transform-origin:top;opacity:0}\nto{-webkit-transform:rotateX(0deg);transform:rotateX(0deg);-webkit-transform-origin:top;transform-origin:top;opacity:1}\n}",],undefined,{path:"./pages/marketing/socialSink/index/components/luck-reward/index.wxss"});
}
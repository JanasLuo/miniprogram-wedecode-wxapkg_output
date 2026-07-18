$gwx16_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_1 || [];
function gz$gwx16_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([[2,'!'],[[7],[3,'showMiniBar']]])
Z([3,'routerToAlready'])
Z([3,'note-wrap'])
Z([3,'note-circle'])
Z([3,'note-pic'])
Z([3,'note-img'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/note.png'])
Z([[7],[3,'showNote']])
Z([3,'openControl'])
Z([a,[3,'mini-bar '],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'songs']],[3,'length']]],[1,'not-data']]])
Z([3,'song-img'])
Z([[6],[[7],[3,'nowSong']],[3,'albumImageUrl']])
Z(z[12])
Z([3,'not-song-img'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/not-song.png'])
Z([3,'disc-img'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/disc.png'])
Z([3,'song-title'])
Z([a,[[2,'||'],[[6],[[7],[3,'nowSong']],[3,'name']],[1,'暂无歌曲播放']]])
Z([3,'song-control'])
Z([3,'handlePlayTap'])
Z([3,'song-start'])
Z([a,[3,'https://static.img.tai.qq.com/mp/songrequest/song-'],[[2,'?:'],[[2,'<'],[[7],[3,'playStatus']],[1,2]],[1,'play'],[1,'pause']],[3,'.png?v\x3d2']])
Z(z[2])
Z([3,'song-list-img'])
Z([3,'img-song'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/song-list.png'])
Z([3,'song-num'])
Z([a,[[2,'||'],[[6],[[7],[3,'songs']],[3,'length']],[1,0]]])
Z([[7],[3,'showAwardList']])
Z([1,false])
Z([3,'drawer-container'])
Z([[7],[3,'network']])
Z([3,'drawer-header'])
Z([3,'already-num'])
Z([a,[3,'已点伴奏（'],[[6],[[7],[3,'songs']],[3,'length']],[3,'）']])
Z([a,[3,'already-shuff '],[[2,'&&'],[[2,'!'],[[7],[3,'showAlready']]],[1,'grey']]])
Z([3,'img-upset'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/upset.png'])
Z([3,'shuffList'])
Z([3,'img-letter'])
Z([3,'打乱顺序'])
Z([3,'drawer-songs'])
Z([[2,'==='],[[6],[[7],[3,'nowSong']],[3,'singingStatus']],[1,1]])
Z([3,'now-song'])
Z([3,'now-song-left'])
Z([a,[3,' 正在播放: '],[[6],[[7],[3,'nowSong']],[3,'name']],[3,' ']])
Z([3,'now-song-right'])
Z([3,'right-item'])
Z([3,'line'])
Z(z[49])
Z(z[50])
Z(z[49])
Z(z[50])
Z(z[49])
Z(z[50])
Z([[2,'!'],[[7],[3,'showNoSong']]])
Z([3,'song-list'])
Z([1,true])
Z(z[31])
Z(z[59])
Z(z[31])
Z([[7],[3,'songs']])
Z([3,'index'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'singingStatus']],[1,1]])
Z([3,'song-item'])
Z([3,'item-left'])
Z([3,'item-img'])
Z([[6],[[7],[3,'item']],[3,'albumImageUrl']])
Z([3,'item-title'])
Z([3,'textname'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[6],[[7],[3,'item']],[3,'hasMV']])
Z([3,'mv-btn'])
Z([3,'MV'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'iIsHaveMidi']],[1,1]])
Z([3,'list-score'])
Z([3,'打分'])
Z([3,'list-singer'])
Z([a,[[6],[[7],[3,'item']],[3,'singerName']]])
Z([3,'item-right'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'nowSong']],[3,'singingStatus']],[1,1]],[[2,'>'],[[7],[3,'index']],[1,1]]])
Z([3,'toTop'])
Z([3,'already-totop'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'subId']])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/already-totop.png'])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'nowSong']],[3,'singingStatus']],[1,1]],[[2,'>'],[[7],[3,'index']],[1,0]]])
Z(z[83])
Z(z[84])
Z(z[85])
Z(z[86])
Z(z[87])
Z([3,'deleteSongOforderedList'])
Z([3,'already-delete'])
Z(z[85])
Z(z[86])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/already-delete.png'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'songs']],[3,'length']]],[[7],[3,'showNoSong']]])
Z([3,'empty-wrap'])
Z([3,'empty-img'])
Z([3,'widthFix'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/empty.png'])
Z([3,'empty-letter'])
Z([3,'暂无点歌记录,快来点一首'])
Z([3,'backSongIndex'])
Z([3,'empty-button'])
Z([3,'开始点歌'])
Z([3,'network'])
Z([3,'closeAlready'])
Z([3,'drawer-close'])
Z([3,'关闭'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_1=true;
var x=['./modules/songrequest/components/note/note.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_1_1()
var aL=_v()
_(r,aL)
if(_oz(z,0,e,s,gg)){aL.wxVkey=1
var tM=_v()
_(aL,tM)
if(_oz(z,1,e,s,gg)){tM.wxVkey=1
var eN=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var bO=_n('view')
_rz(z,bO,'class',4,e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',5,e,s,gg)
var xQ=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(oP,xQ)
_(bO,oP)
_(eN,bO)
_(tM,eN)
}
else{tM.wxVkey=2
var oR=_v()
_(tM,oR)
if(_oz(z,8,e,s,gg)){oR.wxVkey=1
var fS=_mz(z,'view',['catchtap',9,'class',1],[],e,s,gg)
var cT=_n('view')
_rz(z,cT,'class',11,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,12,e,s,gg)){hU.wxVkey=1
var oV=_n('image')
_rz(z,oV,'src',13,e,s,gg)
_(hU,oV)
}
else{hU.wxVkey=2
var cW=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(hU,cW)
}
hU.wxXCkey=1
_(fS,cT)
var oX=_n('view')
_rz(z,oX,'class',16,e,s,gg)
var lY=_n('image')
_rz(z,lY,'src',17,e,s,gg)
_(oX,lY)
_(fS,oX)
var aZ=_n('view')
_rz(z,aZ,'class',18,e,s,gg)
var t1=_oz(z,19,e,s,gg)
_(aZ,t1)
_(fS,aZ)
var e2=_n('view')
_rz(z,e2,'class',20,e,s,gg)
var b3=_mz(z,'view',['catchtap',21,'class',1],[],e,s,gg)
var o4=_n('image')
_rz(z,o4,'src',23,e,s,gg)
_(b3,o4)
_(e2,b3)
var x5=_mz(z,'view',['catchtap',24,'class',1],[],e,s,gg)
var o6=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(x5,o6)
var f7=_n('view')
_rz(z,f7,'class',28,e,s,gg)
var c8=_oz(z,29,e,s,gg)
_(f7,c8)
_(x5,f7)
_(e2,x5)
_(fS,e2)
_(oR,fS)
}
oR.wxXCkey=1
}
tM.wxXCkey=1
}
var h9=_mz(z,'tms-popup',['show',30,'showCloseIcon',1],[],e,s,gg)
var o0=_n('view')
_rz(z,o0,'class',32,e,s,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,33,e,s,gg)){cAB.wxVkey=1
var oBB=_n('view')
_rz(z,oBB,'class',34,e,s,gg)
var lCB=_n('view')
_rz(z,lCB,'class',35,e,s,gg)
var aDB=_oz(z,36,e,s,gg)
_(lCB,aDB)
_(oBB,lCB)
var tEB=_n('view')
_rz(z,tEB,'class',37,e,s,gg)
var eFB=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
_(tEB,eFB)
var bGB=_mz(z,'view',['catchtap',40,'class',1],[],e,s,gg)
var oHB=_oz(z,42,e,s,gg)
_(bGB,oHB)
_(tEB,bGB)
_(oBB,tEB)
_(cAB,oBB)
var xIB=_n('view')
_rz(z,xIB,'class',43,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,44,e,s,gg)){oJB.wxVkey=1
var hMB=_n('view')
_rz(z,hMB,'class',45,e,s,gg)
var oNB=_n('view')
_rz(z,oNB,'class',46,e,s,gg)
var cOB=_oz(z,47,e,s,gg)
_(oNB,cOB)
_(hMB,oNB)
var oPB=_n('view')
_rz(z,oPB,'class',48,e,s,gg)
var lQB=_n('view')
_rz(z,lQB,'class',49,e,s,gg)
var aRB=_n('view')
_rz(z,aRB,'class',50,e,s,gg)
_(lQB,aRB)
_(oPB,lQB)
var tSB=_n('view')
_rz(z,tSB,'class',51,e,s,gg)
var eTB=_n('view')
_rz(z,eTB,'class',52,e,s,gg)
_(tSB,eTB)
_(oPB,tSB)
var bUB=_n('view')
_rz(z,bUB,'class',53,e,s,gg)
var oVB=_n('view')
_rz(z,oVB,'class',54,e,s,gg)
_(bUB,oVB)
_(oPB,bUB)
var xWB=_n('view')
_rz(z,xWB,'class',55,e,s,gg)
var oXB=_n('view')
_rz(z,oXB,'class',56,e,s,gg)
_(xWB,oXB)
_(oPB,xWB)
_(hMB,oPB)
_(oJB,hMB)
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,57,e,s,gg)){fKB.wxVkey=1
var fYB=_mz(z,'scroll-view',['class',58,'enhanced',1,'scrollX',2,'scrollY',3,'showScrollbar',4],[],e,s,gg)
var cZB=_v()
_(fYB,cZB)
var h1B=function(c3B,o2B,o4B,gg){
var a6B=_v()
_(o4B,a6B)
if(_oz(z,65,c3B,o2B,gg)){a6B.wxVkey=1
var t7B=_n('view')
_rz(z,t7B,'class',66,c3B,o2B,gg)
var e8B=_n('view')
_rz(z,e8B,'class',67,c3B,o2B,gg)
var b9B=_n('view')
_rz(z,b9B,'class',68,c3B,o2B,gg)
var o0B=_n('image')
_rz(z,o0B,'src',69,c3B,o2B,gg)
_(b9B,o0B)
_(e8B,b9B)
var xAC=_n('view')
var oBC=_n('view')
_rz(z,oBC,'class',70,c3B,o2B,gg)
var hEC=_n('view')
_rz(z,hEC,'class',71,c3B,o2B,gg)
var oFC=_oz(z,72,c3B,o2B,gg)
_(hEC,oFC)
_(oBC,hEC)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,73,c3B,o2B,gg)){fCC.wxVkey=1
var cGC=_n('view')
_rz(z,cGC,'class',74,c3B,o2B,gg)
var oHC=_oz(z,75,c3B,o2B,gg)
_(cGC,oHC)
_(fCC,cGC)
}
var cDC=_v()
_(oBC,cDC)
if(_oz(z,76,c3B,o2B,gg)){cDC.wxVkey=1
var lIC=_n('view')
_rz(z,lIC,'class',77,c3B,o2B,gg)
var aJC=_oz(z,78,c3B,o2B,gg)
_(lIC,aJC)
_(cDC,lIC)
}
fCC.wxXCkey=1
cDC.wxXCkey=1
_(xAC,oBC)
var tKC=_n('view')
_rz(z,tKC,'class',79,c3B,o2B,gg)
var eLC=_oz(z,80,c3B,o2B,gg)
_(tKC,eLC)
_(xAC,tKC)
_(e8B,xAC)
_(t7B,e8B)
var bMC=_n('view')
_rz(z,bMC,'class',81,c3B,o2B,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,82,c3B,o2B,gg)){oNC.wxVkey=1
var xOC=_mz(z,'view',['catchtap',83,'class',1,'data-songId',2,'data-subId',3],[],c3B,o2B,gg)
var oPC=_n('image')
_rz(z,oPC,'src',87,c3B,o2B,gg)
_(xOC,oPC)
_(oNC,xOC)
}
else if(_oz(z,88,c3B,o2B,gg)){oNC.wxVkey=2
var fQC=_mz(z,'view',['catchtap',89,'class',1,'data-songId',2,'data-subId',3],[],c3B,o2B,gg)
var cRC=_n('image')
_rz(z,cRC,'src',93,c3B,o2B,gg)
_(fQC,cRC)
_(oNC,fQC)
}
var hSC=_mz(z,'view',['catchtap',94,'class',1,'data-songId',2,'data-subId',3],[],c3B,o2B,gg)
var oTC=_n('image')
_rz(z,oTC,'src',98,c3B,o2B,gg)
_(hSC,oTC)
_(bMC,hSC)
oNC.wxXCkey=1
_(t7B,bMC)
_(a6B,t7B)
}
a6B.wxXCkey=1
return o4B
}
cZB.wxXCkey=2
_2z(z,63,h1B,e,s,gg,cZB,'item','index','index')
_(fKB,fYB)
}
var cLB=_v()
_(xIB,cLB)
if(_oz(z,99,e,s,gg)){cLB.wxVkey=1
var cUC=_n('view')
_rz(z,cUC,'class',100,e,s,gg)
var oVC=_n('view')
_rz(z,oVC,'class',101,e,s,gg)
var lWC=_mz(z,'image',['mode',102,'src',1],[],e,s,gg)
_(oVC,lWC)
_(cUC,oVC)
var aXC=_n('view')
_rz(z,aXC,'class',104,e,s,gg)
var tYC=_oz(z,105,e,s,gg)
_(aXC,tYC)
_(cUC,aXC)
var eZC=_mz(z,'view',['catchtap',106,'class',1],[],e,s,gg)
var b1C=_oz(z,108,e,s,gg)
_(eZC,b1C)
_(cUC,eZC)
_(cLB,cUC)
}
oJB.wxXCkey=1
fKB.wxXCkey=1
cLB.wxXCkey=1
_(cAB,xIB)
}
else{cAB.wxVkey=2
var o2C=_n('view')
_rz(z,o2C,'class',109,e,s,gg)
var x3C=_n('network')
_(o2C,x3C)
_(cAB,o2C)
}
var o4C=_mz(z,'view',['catchtap',110,'class',1],[],e,s,gg)
var f5C=_oz(z,112,e,s,gg)
_(o4C,f5C)
_(o0,o4C)
cAB.wxXCkey=1
cAB.wxXCkey=3
_(h9,o0)
_(r,h9)
aL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/note/note.wxml'] = [$gwx16_XC_1, './modules/songrequest/components/note/note.wxml'];else __wxAppCode__['modules/songrequest/components/note/note.wxml'] = $gwx16_XC_1( './modules/songrequest/components/note/note.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/components/note/note.wxss'] = setCssToHead([".",[1],"note-wrap{bottom:",[0,88],";position:fixed;right:",[0,40],";z-index:9}\nwx-image{height:100%;width:100%}\n.",[1],"note-circle{background-color:rgba(86,116,140,.7);border-radius:50%;box-shadow:0 2px 6px 0 rgba(0,0,0,.06);height:",[0,112],";position:relative;width:",[0,112],"}\n.",[1],"note-img{height:",[0,40],";left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,42],"}\n.",[1],"drawer-container{box-sizing:border-box;height:70vh;padding-top:",[0,104],";position:relative}\n.",[1],"network{height:calc(70vh - ",[0,140],")}\n.",[1],"drawer-header,.",[1],"network{left:0;position:absolute;top:0;width:100%}\n.",[1],"drawer-header{-webkit-align-items:center;align-items:center;background-color:#fff;border-bottom:",[0,2]," solid rgba(0,0,0,.04);border-radius:",[0,40]," ",[0,40]," 0 0;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,104],";-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,40],"}\n.",[1],"already-num{font-size:",[0,36],";font-weight:700;line-height:",[0,50],"}\n.",[1],"already-shuff{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:start;justify-content:start}\n.",[1],"already-shuff.",[1],"grey{opacity:.2}\n.",[1],"img-upset{height:",[0,36],";width:",[0,36],"}\n.",[1],"img-letter{color:#ee0909;font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"drawer-songs{box-sizing:border-box;height:calc(70vh - ",[0,244],");padding:0 ",[0,40],";position:relative;width:100%}\n.",[1],"song-list{height:calc(70vh - ",[0,328],");width:100%}\n::-webkit-scrollbar{color:transparent;display:none;height:0;width:0}\n.",[1],"now-song{box-sizing:border-box;display:-webkit-flex;display:flex;font-size:",[0,32],";height:",[0,84],";-webkit-justify-content:space-between;justify-content:space-between;line-height:",[0,44],";padding:",[0,20]," 0;width:100%}\n.",[1],"now-song-left{-webkit-flex-shrink:0;flex-shrink:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,600],"}\n.",[1],"now-song-right{display:-webkit-flex;display:flex;height:",[0,32],";-webkit-justify-content:flex-end;justify-content:flex-end;width:",[0,100],"}\n.",[1],"right-item{height:",[0,32],";margin:0 ",[0,2],";position:relative;width:",[0,5],"}\n.",[1],"right-item .",[1],"line{background:#ea4040;border-radius:",[0,2.5],";bottom:0;height:100%;left:0;position:absolute;transition:all .5s ease-in-out;width:100%}\n.",[1],"right-item:first-of-type .",[1],"line{-webkit-animation:changeHeight1 .5s linear infinite;animation:changeHeight1 .5s linear infinite}\n.",[1],"right-item:nth-of-type(2) .",[1],"line{-webkit-animation:changeHeight2 .5s linear infinite;animation:changeHeight2 .5s linear infinite}\n.",[1],"right-item:nth-of-type(3) .",[1],"line{-webkit-animation:changeHeight3 .5s linear infinite;animation:changeHeight3 .5s linear infinite}\n.",[1],"right-item:nth-of-type(4) .",[1],"line{-webkit-animation:changeHeight4 .5s linear infinite;animation:changeHeight4 .5s linear infinite}\n@-webkit-keyframes changeHeight1{0%{height:100%}\n25%{height:25%}\n75%{height:75%}\n100%{height:100%}\n}@keyframes changeHeight1{0%{height:100%}\n25%{height:25%}\n75%{height:75%}\n100%{height:100%}\n}@-webkit-keyframes changeHeight2{0%{height:25%}\n25%{height:75%}\n75%{height:100%}\n100%{height:75%}\n}@keyframes changeHeight2{0%{height:25%}\n25%{height:75%}\n75%{height:100%}\n100%{height:75%}\n}@-webkit-keyframes changeHeight3{0%{height:100%}\n25%{height:75%}\n75%{height:25%}\n100%{height:100%}\n}@keyframes changeHeight3{0%{height:100%}\n25%{height:75%}\n75%{height:25%}\n100%{height:100%}\n}@-webkit-keyframes changeHeight4{0%{height:75%}\n25%{height:25%}\n75%{height:100%}\n100%{height:25%}\n}@keyframes changeHeight4{0%{height:75%}\n25%{height:25%}\n75%{height:100%}\n100%{height:25%}\n}.",[1],"song-item{-webkit-align-items:center;align-items:center;box-sizing:border-box;height:",[0,144],";-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,28]," 0;width:100%}\n.",[1],"item-left,.",[1],"song-item{display:-webkit-flex;display:flex}\n.",[1],"item-left{-webkit-align-items:flex-start;align-items:flex-start;-webkit-justify-content:start;justify-content:start}\n.",[1],"item-img{font-size:0;height:",[0,88],";margin-right:",[0,20],";width:",[0,88],"}\n.",[1],"item-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-size:",[0,32],";-webkit-justify-content:start;justify-content:start;line-height:",[0,44],"}\n.",[1],"item-title .",[1],"textname{max-width:",[0,280],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"already-delete,.",[1],"already-totop{height:",[0,40],";width:",[0,40],"}\n.",[1],"already-totop{margin-right:",[0,50],"}\n.",[1],"mv-btn{background-color:#fbcf9c;border-radius:",[0,8],";color:#774100;font-weight:700;width:",[0,40],"}\n.",[1],"list-score,.",[1],"mv-btn{font-size:",[0,20],";height:",[0,28],";line-height:",[0,28],";margin-left:",[0,8],";text-align:center}\n.",[1],"list-score{background-color:#bfbfbf;color:#fff;width:",[0,48],"}\n.",[1],"list-singer{color:#aeaeae;font-size:",[0,24],";line-height:",[0,34],";margin-top:",[0,4],";max-width:",[0,280],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"item-right{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:start;justify-content:start}\n.",[1],"empty-wrap{left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"empty-img{height:",[0,402],";width:",[0,402],"}\n.",[1],"empty-letter{color:#aeaeae;font-size:",[0,28],";line-height:",[0,40],";margin-top:",[0,20],";text-align:center}\n.",[1],"empty-button{background-color:#ee0909;border-radius:",[0,40],";color:#fff;font-size:",[0,32],";height:",[0,80],";line-height:",[0,80],";margin:",[0,48]," auto 0;text-align:center;width:",[0,360],"}\n.",[1],"drawer-close{border-top:",[0,2]," solid rgba(0,0,0,.04);bottom:0;box-sizing:border-box;font-size:",[0,36],";height:",[0,140],";left:0;line-height:",[0,50],";padding-top:",[0,34],";position:absolute;text-align:center;width:100%}\n.",[1],"mini-bar{-webkit-align-items:center;align-items:center;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);background:rgba(86,116,140,.7);border-radius:0 ",[0,44]," ",[0,44]," 0;bottom:",[0,66],";box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,88],";-webkit-justify-content:space-between;justify-content:space-between;left:50%;padding:0 ",[0,30]," 0 ",[0,140],";position:fixed;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,686],";z-index:9}\n.",[1],"mini-bar.",[1],"not-data{background:rgba(48,48,48,.7)}\n.",[1],"song-img{background:#6a6a6a;border-radius:",[0,6],";height:",[0,100],";left:0;overflow:hidden;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,100],";z-index:10}\n.",[1],"not-song-img,.",[1],"song-img{position:absolute;top:50%}\n.",[1],"not-song-img{height:",[0,56],";left:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,56],"}\n.",[1],"disc-img{height:",[0,88],";left:",[0,90],";position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,26],";z-index:9}\n.",[1],"song-title{color:#fff;height:",[0,40],";line-height:",[0,40],";max-width:",[0,280],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"song-control{-webkit-align-items:center;align-items:center;color:#fff;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;width:",[0,170],"}\n.",[1],"song-start{height:",[0,56],";width:",[0,56],"}\n.",[1],"song-list-img{display:-webkit-flex;display:flex;height:",[0,42],";margin-top:",[0,-6],";width:",[0,80],"}\n.",[1],"img-song{height:",[0,50],";width:",[0,50],"}\n.",[1],"song-num{line-height:",[0,50],";margin-left:",[0,7],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/songrequest/components/note/note.wxss:1:1376)",{path:"./modules/songrequest/components/note/note.wxss"});
}
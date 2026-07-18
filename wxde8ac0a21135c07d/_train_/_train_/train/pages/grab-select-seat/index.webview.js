$gwx97_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_53 || [];
function gz$gwx97_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'select-seat-page'])
Z([3,'tips'])
Z([3,'iconfont icon-shuomingx'])
Z([3,'tips-text'])
Z([3,'多选几个座席，抢票成功率更高。选择后暂收最高票价，出票后视实际情况退还差额。'])
Z([3,'seat-list'])
Z([[7],[3,'allSeats']])
Z([3,'index'])
Z([3,'selectSeat'])
Z([3,'seat-item'])
Z([[7],[3,'index']])
Z([a,[3,'iconfont '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isChecked']],[1,'icon-gouxuanx'],[1,'icon-gouxuankuang']]])
Z([a,[3,'seat-name '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isChecked']],[1,'seat-name-active'],[1,'']]])
Z([a,[[6],[[7],[3,'item']],[3,'seatTypeName']]])
Z([[2,'&&'],[[7],[3,'isStudent']],[[6],[[7],[3,'item']],[3,'supportStudent']]])
Z([3,'student-seat-type'])
Z([3,'学'])
Z([3,'seat-price'])
Z([3,'rmb'])
Z([3,'¥'])
Z([a,[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'supportStudent']],[[6],[[7],[3,'item']],[3,'studentPrice']],[[6],[[7],[3,'item']],[3,'seatPrice']]],[3,' ']])
Z([3,'btns'])
Z([3,'reset'])
Z([a,[3,'btn reset '],[[2,'?:'],[[7],[3,'canReset']],[1,'active'],[1,'']]])
Z([3,'重置'])
Z([3,'confirm'])
Z([3,'btn confirm'])
Z([3,'确定'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_53=true;
var x=['./train/pages/grab-select-seat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_53_1()
var lYGB=_n('view')
_rz(z,lYGB,'class',0,e,s,gg)
var aZGB=_n('view')
_rz(z,aZGB,'class',1,e,s,gg)
var t1GB=_n('text')
_rz(z,t1GB,'class',2,e,s,gg)
_(aZGB,t1GB)
var e2GB=_n('text')
_rz(z,e2GB,'class',3,e,s,gg)
var b3GB=_oz(z,4,e,s,gg)
_(e2GB,b3GB)
_(aZGB,e2GB)
_(lYGB,aZGB)
var o4GB=_n('view')
_rz(z,o4GB,'class',5,e,s,gg)
var x5GB=_v()
_(o4GB,x5GB)
var o6GB=function(c8GB,f7GB,h9GB,gg){
var cAHB=_mz(z,'view',['bindtap',8,'class',1,'data-index',2],[],c8GB,f7GB,gg)
var lCHB=_n('text')
_rz(z,lCHB,'class',11,c8GB,f7GB,gg)
_(cAHB,lCHB)
var aDHB=_n('text')
_rz(z,aDHB,'class',12,c8GB,f7GB,gg)
var tEHB=_oz(z,13,c8GB,f7GB,gg)
_(aDHB,tEHB)
_(cAHB,aDHB)
var oBHB=_v()
_(cAHB,oBHB)
if(_oz(z,14,c8GB,f7GB,gg)){oBHB.wxVkey=1
var eFHB=_n('text')
_rz(z,eFHB,'class',15,c8GB,f7GB,gg)
var bGHB=_oz(z,16,c8GB,f7GB,gg)
_(eFHB,bGHB)
_(oBHB,eFHB)
}
var oHHB=_n('view')
_rz(z,oHHB,'class',17,c8GB,f7GB,gg)
var xIHB=_n('text')
_rz(z,xIHB,'class',18,c8GB,f7GB,gg)
var oJHB=_oz(z,19,c8GB,f7GB,gg)
_(xIHB,oJHB)
_(oHHB,xIHB)
var fKHB=_oz(z,20,c8GB,f7GB,gg)
_(oHHB,fKHB)
_(cAHB,oHHB)
oBHB.wxXCkey=1
_(h9GB,cAHB)
return h9GB
}
x5GB.wxXCkey=2
_2z(z,6,o6GB,e,s,gg,x5GB,'item','index','index')
_(lYGB,o4GB)
var cLHB=_n('view')
_rz(z,cLHB,'class',21,e,s,gg)
var hMHB=_mz(z,'view',['bindtap',22,'class',1],[],e,s,gg)
var oNHB=_oz(z,24,e,s,gg)
_(hMHB,oNHB)
_(cLHB,hMHB)
var cOHB=_mz(z,'view',['bindtap',25,'class',1],[],e,s,gg)
var oPHB=_oz(z,27,e,s,gg)
_(cOHB,oPHB)
_(cLHB,cOHB)
_(lYGB,cLHB)
_(r,lYGB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-select-seat/index.wxml'] = [$gwx97_XC_53, './train/pages/grab-select-seat/index.wxml'];else __wxAppCode__['train/pages/grab-select-seat/index.wxml'] = $gwx97_XC_53( './train/pages/grab-select-seat/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-select-seat/index.wxss'] = setCssToHead([[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"select-seat-page{padding:",[0,32]," ",[0,40],"}\n.",[1],"select-seat-page .",[1],"tips{display:flex;flex-direction:row;padding-bottom:",[0,32],";position:relative}\n.",[1],"select-seat-page .",[1],"tips::after{border-bottom:",[0,2]," solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scale(.5) translateZ(0);transform-origin:left bottom;width:200%;z-index:10}\n.",[1],"select-seat-page .",[1],"tips .",[1],"icon-shuomingx{color:#ff7710;margin-right:",[0,6],"}\n.",[1],"select-seat-page .",[1],"tips .",[1],"tips-text{color:#999;font-size:",[0,26],"}\n.",[1],"select-seat-page .",[1],"seat-list{display:flex;flex-direction:row;flex-wrap:wrap;margin-top:",[0,12],"}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item{display:flex;flex-direction:row;flex-wrap:wrap;height:",[0,88],";line-height:",[0,88],";width:50%}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"icon-gouxuanx{color:#ff9a14}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"icon-gouxuankuang{color:#b3b3b3}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"seat-name{margin-left:",[0,20],"}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"seat-name-active{color:#ff7710}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"seat-name,.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"seat-price{font-size:",[0,28],"}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"student-seat-type{align-items:center;border:",[0,1]," solid #ccc;border-radius:",[0,6],";color:#666;display:flex;font-family:PingFang SC;font-size:",[0,20],";height:",[0,28],";justify-content:center;margin:",[0,30]," ",[0,4],";width:",[0,28],"}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"seat-price{color:#ff7710;margin-left:",[0,12],"}\n.",[1],"select-seat-page .",[1],"seat-list .",[1],"seat-item .",[1],"rmb{color:#ff7710;font-size:",[0,24],"}\n.",[1],"select-seat-page .",[1],"btns{display:flex;flex-direction:row;margin-top:",[0,80],"}\n.",[1],"select-seat-page .",[1],"btns .",[1],"btn{height:",[0,88],";line-height:",[0,88],";position:relative;text-align:center;width:",[0,310],"}\n.",[1],"select-seat-page .",[1],"btns .",[1],"btn::after{border-radius:",[0,16],";border-style:solid;border-width:1px;content:\x22\x22;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n@media (-webkit-min-device-pixel-ratio:1){.",[1],"select-seat-page .",[1],"btns .",[1],"btn::after{border-width:2px}\n}@media (-webkit-min-device-pixel-ratio:2){.",[1],"select-seat-page .",[1],"btns .",[1],"btn::after{border-width:1.5px}\n}@media (-webkit-min-device-pixel-ratio:3){.",[1],"select-seat-page .",[1],"btns .",[1],"btn::after{border-width:1px}\n}.",[1],"select-seat-page .",[1],"btns .",[1],"reset{color:#4d4d4d;margin-right:",[0,50],"}\n.",[1],"select-seat-page .",[1],"btns .",[1],"reset::after{border-color:#d9d9d9}\n.",[1],"select-seat-page .",[1],"btns .",[1],"active{color:#ff7710}\n.",[1],"select-seat-page .",[1],"btns .",[1],"active::after{border-color:#ff7710}\n.",[1],"select-seat-page .",[1],"btns .",[1],"active:active{opacity:.6}\n.",[1],"select-seat-page .",[1],"btns .",[1],"confirm{color:#ff7710}\n.",[1],"select-seat-page .",[1],"btns .",[1],"confirm::after{border-color:#ff7710}\n.",[1],"select-seat-page .",[1],"btns .",[1],"confirm:active{opacity:.6}\n",],undefined,{path:"./train/pages/grab-select-seat/index.wxss"});
}
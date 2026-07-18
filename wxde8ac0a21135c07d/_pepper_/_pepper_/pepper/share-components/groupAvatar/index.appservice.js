$gwx46_XC_148=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_148 || [];
function gz$gwx46_XC_148_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_148_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_148_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_148_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'avatarList']],[[2,'>'],[[6],[[7],[3,'avatarList']],[3,'length']],[1,0]]])
Z([a,[3,'avatar-wrap '],[[2,'?:'],[[7],[3,'isFlexStart']],[1,'avatar-wrap-start'],[1,'']]])
Z([[7],[3,'avatarList']])
Z([3,'assistanceUserId'])
Z([3,'avatar-item'])
Z([a,[3,'margin-left:'],[[2,'?:'],[[2,'>'],[[7],[3,'index']],[1,0]],[[7],[3,'marginLeft']],[1,0]],[3,'rpx']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'assistanceUserType']],[1,1]])
Z([3,'avatar'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'assistanceWxAvatar']],[[7],[3,'DEFAULT_AVARTAR_IMG']]])
Z([a,[3,'width: '],[[7],[3,'avatarSize']],[3,'rpx; height: '],[[7],[3,'avatarSize']],[3,'rpx;']])
Z([[7],[3,'isShowName']])
Z([[2,'<'],[[6],[[7],[3,'avatarList']],[3,'length']],[[7],[3,'groupSize']]])
Z([[2,'-'],[[7],[3,'groupSize']],[[6],[[7],[3,'avatarList']],[3,'length']]])
Z(z[3])
Z(z[4])
Z([a,z[5][1],[[7],[3,'marginLeft']],z[5][3]])
Z([[7],[3,'isAddIcon']])
Z([3,'onAvatarShareButton'])
Z([3,'share-btn'])
Z([3,'avatarShareButton'])
Z([3,'none'])
Z([[2,'?:'],[[7],[3,'canShare']],[1,'share'],[1,'']])
Z([3,'avatar-icon'])
Z([3,'https://p0.meituan.net/travelcube/8768d5bc3d2e7ff2f70a6262145f42cc2382.png'])
Z([a,z[9][1],z[9][2],z[9][3],z[9][2],z[9][5]])
Z(z[22])
Z([3,'https://p0.meituan.net/travelcube/40715d07618e145cf19c29e484d5971a2773.png'])
Z([a,z[9][1],z[9][2],z[9][3],z[9][2],z[9][5]])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_148_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_148_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_148=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_148=true;
var x=['./pepper/share-components/groupAvatar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_148_1()
var b9UC=_v()
_(r,b9UC)
if(_oz(z,0,e,s,gg)){b9UC.wxVkey=1
var o0UC=_n('view')
_rz(z,o0UC,'class',1,e,s,gg)
var oBVC=_v()
_(o0UC,oBVC)
var fCVC=function(hEVC,cDVC,oFVC,gg){
var oHVC=_mz(z,'view',['class',4,'style',1],[],hEVC,cDVC,gg)
var lIVC=_v()
_(oHVC,lIVC)
if(_oz(z,6,hEVC,cDVC,gg)){lIVC.wxVkey=1
}
var tKVC=_mz(z,'image',['class',7,'src',1,'style',2],[],hEVC,cDVC,gg)
_(oHVC,tKVC)
var aJVC=_v()
_(oHVC,aJVC)
if(_oz(z,10,hEVC,cDVC,gg)){aJVC.wxVkey=1
}
lIVC.wxXCkey=1
aJVC.wxXCkey=1
_(oFVC,oHVC)
return oFVC
}
oBVC.wxXCkey=4
_2z(z,2,fCVC,e,s,gg,oBVC,'item','index','assistanceUserId')
var xAVC=_v()
_(o0UC,xAVC)
if(_oz(z,11,e,s,gg)){xAVC.wxVkey=1
var eLVC=_v()
_(xAVC,eLVC)
var bMVC=function(xOVC,oNVC,oPVC,gg){
var cRVC=_mz(z,'view',['class',14,'style',1],[],xOVC,oNVC,gg)
var hSVC=_v()
_(cRVC,hSVC)
if(_oz(z,16,xOVC,oNVC,gg)){hSVC.wxVkey=1
var oTVC=_mz(z,'button',['bindtap',17,'class',1,'data-fromtype',2,'hoverClass',3,'openType',4],[],xOVC,oNVC,gg)
var cUVC=_mz(z,'image',['class',22,'src',1,'style',2],[],xOVC,oNVC,gg)
_(oTVC,cUVC)
_(hSVC,oTVC)
}
else{hSVC.wxVkey=2
var oVVC=_mz(z,'image',['class',25,'src',1,'style',2],[],xOVC,oNVC,gg)
_(hSVC,oVVC)
}
hSVC.wxXCkey=1
hSVC.wxXCkey=3
hSVC.wxXCkey=3
_(oPVC,cRVC)
return oPVC
}
eLVC.wxXCkey=4
_2z(z,12,bMVC,e,s,gg,eLVC,'item','index','assistanceUserId')
}
xAVC.wxXCkey=1
xAVC.wxXCkey=3
_(b9UC,o0UC)
}
b9UC.wxXCkey=1
b9UC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_148";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_148();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/share-components/groupAvatar/index.wxml'] = [$gwx46_XC_148, './pepper/share-components/groupAvatar/index.wxml'];else __wxAppCode__['pepper/share-components/groupAvatar/index.wxml'] = $gwx46_XC_148( './pepper/share-components/groupAvatar/index.wxml' );
	;__wxRoute = "pepper/share-components/groupAvatar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/share-components/groupAvatar/index.js";define("pepper/share-components/groupAvatar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../config/index");Component({properties:{avatarList:{type:Array,value:[]},marginLeft:{type:String,value:"80"},avatarSize:{type:String,value:"80"},isShowName:{type:Boolean,value:!0},groupSize:{type:Number,value:2},isAddIcon:{type:Boolean,value:!0},isFlexStart:{type:Boolean,value:!1},canShare:{type:Boolean,value:!0}},data:{DEFAULT_AVARTAR_IMG:e.DEFAULT_AVARTAR_IMG},methods:{onAvatarShareButton:function(){this.triggerEvent("onAvatarShareButton")}}});
},{isPage:false,isComponent:true,currentFile:'pepper/share-components/groupAvatar/index.js'});require("pepper/share-components/groupAvatar/index.js");
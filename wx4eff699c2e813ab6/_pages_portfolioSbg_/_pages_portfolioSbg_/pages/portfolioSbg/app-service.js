var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/portfolioSbg/components/SelectPlate.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/portfolioSbg/components/StockItemChart.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/portfolioSbg/components/batch/Checkbox.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/portfolioSbg/components/batch/MPGroupPop.json'] = {"component":true,"usingComponents":{"st-checkbox":"/pages/portfolioSbg/components/batch/Checkbox","st-popup":"/pages/portfolioSbg/components/batch/Popup","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/portfolioSbg/components/batch/Popup.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/portfolioSbg/components/mpStockBasketList.json'] = {"usingComponents":{"empty":"/pages/index/portfolio/components/empty","stock-basket":"/pages/stockBasket/wzq-lite-basket/components/basketForChoose","select-plate":"/pages/portfolioSbg/components/SelectPlate","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"stock-basket":"view"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx2 || [];
__WXML_GLOBAL__.ops_set.$gwx2=z;
__WXML_GLOBAL__.ops_init.$gwx2=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx2();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/portfolioSbg/common/vendor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/portfolioSbg/common/vendor"],{1788:function(A,n){A.exports="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAcCAYAAAATFf3WAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAKKADAAQAAAABAAAAHAAAAAAuR3jqAAABNklEQVRYCe3UMQrCMBiGYSviIji5OwlOgou7RxCcHLyBJxA3Nxfv4u4oTnoHZ0EcRaS+kf4QiqFJaZsg/vCRtibp09S0Vgu8ohB8cRwPcXTJKYqiSwimjwFYm+yI1IODWRBAIAp3FJnW3jluekUCMOHE2fMGtMBd6dPwArTAvegzCRk3/+PSK2D5Wn9k5XjaMVmSKamnV8PlnPFZnxK1IexXjs4boteek7YLSvqqceTbR1jmd8YNZGSqPXDuhFT9SXE49dRMOCOmskYyQfG4BNhncrXspspEMrAcnPa/WZt0yXUjsnSchty6IivD5UFWjnNAnsAtyJmYyu1TIje3bblr1us2wdT1cnHyEDmR1eByIqvFOSL94CyRfnEZyDBwGnLF5nmqrUrdyFR+C6YF1SEj0iob9QYOQejhWTLf1QAAAABJRU5ErkJggg=="}}]);
},{isPage:false,isComponent:false,currentFile:'pages/portfolioSbg/common/vendor.js'});$gwx2_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_0 || [];
function gz$gwx2_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_0=true;
var x=['./pages/portfolioSbg/components/SelectPlate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/portfolioSbg/components/SelectPlate.wxml'] = [$gwx2_XC_0, './pages/portfolioSbg/components/SelectPlate.wxml'];else __wxAppCode__['pages/portfolioSbg/components/SelectPlate.wxml'] = $gwx2_XC_0( './pages/portfolioSbg/components/SelectPlate.wxml' );
	;__wxRoute = "pages/portfolioSbg/components/SelectPlate";__wxRouteBegin = true;__wxAppCurrentFile__="pages/portfolioSbg/components/SelectPlate.js";define("pages/portfolioSbg/components/SelectPlate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/portfolioSbg/components/SelectPlate"],{"48e2":function(t,e,o){var p=o("c6ef");o.n(p).a},c6ef:function(t,e,o){},f49f:function(t,e,o){o.r(e);var p=o("a34a"),n=o.n(p);function a(t,e,o,p,n,a,i){try{var c=t[a](i),r=c.value}catch(t){return void o(t)}c.done?e(r):Promise.resolve(r).then(p,n)}var i={inject:["hqBridge"],props:["data","curTabIndex","skin"],data:function(){return{popup:{show:!1,ready:!1,flip:!1,num:1,height:0,optionMaxHeight:"",top:0,left:0,startY:0,canClick:!0}}},computed:{arrowImage:function(){return"https://st.gtimg.com/image/kline/arrow".concat("dark"===this.skin?"-dark":"",".png")}},methods:{onPopupMore:function(){var t,e=this;this.popup.optionMaxHeight="",this.popup.show=!0,this.popup.ready=!1,this.$nextTick((t=n.a.mark((function t(){var o,p,a,i,c,r,s,u,l,h,f,g,d,m,v,b,w;return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.hqBridge.getEleInfo("#stockBasketSelectbtn",e.$parent);case 2:return o=t.sent,p=o.top,a=o.bottom,i=o.left,c=o.width,t.next=9,e.hqBridge.getEleInfo("#popup",e);case 9:r=t.sent,s=r.width,u=r.height,l=0,h=0,f=1,"mp"===e.hqBridge.ENV?(b=(null===(g=(d=wx).getWindowInfo)||void 0===g?void 0:g.call(d))||(null===(m=(v=wx).getSystemInfoSync)||void 0===m?void 0:m.call(v)),w=getApp().globalData.systemInfo,l=b.windowHeight,h=b.statusBarHeight,f=w.pixelRatio):(l=document.body.clientHeight,f=window.devicePixelRatio),p-h-38*f>l-a-40*f?(e.popup.flip=!1,e.popup.top=Math.max(p-u-3*f,5*f),e.popup.left=i+c-s,e.popup.optionMaxHeight="".concat(p-5*f,"px")):(e.popup.flip=!0,e.popup.top=a+3*f,e.popup.left=i+c-s),e.popup.ready=!0,"mp"!==e.hqBridge.ENV&&document.body.appendChild(e.$el);case 18:case"end":return t.stop()}}),t)})),function(){var e=this,o=arguments;return new Promise((function(p,n){var i=t.apply(e,o);function c(t){a(i,p,n,c,r,"next",t)}function r(t){a(i,p,n,c,r,"throw",t)}c(void 0)}))}))},popupTouchStart:function(t){"mp"!==this.hqBridge.ENV&&(this.popup.startY=t.touches[0].pageY,this.popup.canClick=!0)},popupTouchMove:function(t){if("mp"!==this.hqBridge.ENV){this.popup.canClick=!1;var e=this.$refs.popupScroll,o=this.$refs.popupScrollInner;0===e.scrollTop&&t.touches[0].pageY>this.popup.startY&&t.cancelable&&t.preventDefault(),e.offsetHeight+e.scrollTop+2*window.devicePixelRatio>=o.scrollHeight&&t.touches[0].pageY<this.popup.startY&&t.cancelable&&t.preventDefault()}},changeTab:function(t,e,o){this.popup.show=!1,this.$parent.changeTab(t,e,o),"mp"!==this.hqBridge.ENV&&document.body.removeChild(this.$el)}}},c=(o("48e2"),o("2877")),r=Object(c.a)(i,(function(){var t=this;t.$createElement;t._self._c,t._isMounted||(t.e0=function(t){return t.stopPropagation(),void t.preventDefault()},t.e1=function(e){t.popup.show=!1},t.e2=function(t){t.stopPropagation()},t.e3=function(e){return e.stopPropagation(),t.popupTouchMove(e)},t.e4=function(e,o){var p;o=((p=arguments[arguments.length-1].currentTarget.dataset).eventParams||p["event-params"]).item,t.popup.canClick&&t.changeTab(o.id,o.name,o.type)})}),[],!1,null,"3ec7f062",null);e.default=r.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/portfolioSbg/components/SelectPlate-create-component",{"pages/portfolioSbg/components/SelectPlate-create-component":function(t,e,o){o("543d").createComponent(o("f49f"))}},[["pages/portfolioSbg/components/SelectPlate-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/portfolioSbg/components/SelectPlate.js'});require("pages/portfolioSbg/components/SelectPlate.js");$gwx2_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_1 || [];
function gz$gwx2_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'hideImg']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_1=true;
var x=['./pages/portfolioSbg/components/StockItemChart.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_1_1()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/portfolioSbg/components/StockItemChart.wxml'] = [$gwx2_XC_1, './pages/portfolioSbg/components/StockItemChart.wxml'];else __wxAppCode__['pages/portfolioSbg/components/StockItemChart.wxml'] = $gwx2_XC_1( './pages/portfolioSbg/components/StockItemChart.wxml' );
	;__wxRoute = "pages/portfolioSbg/components/StockItemChart";__wxRouteBegin = true;__wxAppCurrentFile__="pages/portfolioSbg/components/StockItemChart.js";define("pages/portfolioSbg/components/StockItemChart.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/portfolioSbg/components/StockItemChart"],{"0360":function(t,e,n){n.r(e);var r=n("3d11").a,o=(n("fb1c"),n("2877")),a=Object(o.a)(r,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);e.default=a.exports},"3b4c":function(t,e,n){},"3d11":function(t,e,n){(function(t){var r,o,a=n("a34a"),i=n.n(a),c=n("93aa"),s=n("0bfb"),l=n("565f");function u(t){return function(t){if(Array.isArray(t))return f(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||function(t,e){if(t){if("string"==typeof t)return f(t,e);var n=Object.prototype.toString.call(t).slice(8,-1);if("Object"===n&&t.constructor&&(n=t.constructor.name),"Map"===n||"Set"===n)return Array.from(t);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return f(t,e)}}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function f(t,e){(null==e||e>t.length)&&(e=t.length);for(var n=0,r=new Array(e);n<e;n++)r[n]=t[n];return r}function h(t,e,n,r,o,a,i){try{var c=t[a](i),s=c.value}catch(t){return void n(t)}c.done?e(s):Promise.resolve(s).then(r,o)}null===(r=getApp().globalData.detect)||void 0===r||null===(o=r.env)||void 0===o||o.IS_PCWEIXIN;var p={};e.a={inject:["hqBridge"],props:["tabId","chooseSymbol","cellStyle","tradeRiseInfo","fillChart","miniSize"],watch:{cellStyle:function(t,e){t!==e&&this.handleDrawLineOffscreenChart(!0)}},created:function(){var e=this;t&&t.$on("stock_chart_render_".concat(this.chooseSymbol.replace(".","_"),"_").concat(this.tabId),(function(){e.handleDrawLineOffscreenChart()})),this.handleDrawLineOffscreenChart()},beforeCreate:function(){this.lastPriceList=[]},beforeDestroy:function(){t.$off("stock_chart_render_".concat(this.chooseSymbol.replace(".","_"),"_").concat(this.tabId))},methods:{handleDrawLineOffscreenChart:function(t){var e,n=this;return(e=i.a.mark((function e(){var r,o,a,l,f,h,d,b;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n.prefixFilter()){e.next=2;break}return e.abrupt("return");case 2:return e.next=4,c.a.getOrRequestMiniMinsData(n.chooseSymbol,n.tabId);case 4:if(null==(a=e.sent)||null===(r=a.data)||void 0===r||!r.priceList||null==a||null===(o=a.data)||void 0===o||!o.preClose){e.next=17;break}if(h=u(null==a||null===(l=a.data)||void 0===l?void 0:l.priceList),d=null==a||null===(f=a.data)||void 0===f?void 0:f.preClose,b=s.a.calculateMaxMin(h,d),t||h.length!==n.lastPriceList.length||h[0]!==n.lastPriceList[0]||h[h.length-1]!==n.lastPriceList[n.lastPriceList.length-1]){e.next=11;break}return e.abrupt("return");case 11:n.lastPriceList=h,1===h.length&&h.push(n.lastPriceList[0]),n.setMpScopeData({hideImg:!1,hasRenderedChart:!0,imageData:s.a.startDrawLineChart(b,n.getStokeColor(),n.fillChart,n.miniSize)||""}),b.autoRefresh&&(p[n.chooseSymbol]&&clearTimeout(p[n.chooseSymbol]),p[n.chooseSymbol]=setTimeout((function(){n.handleDrawLineOffscreenChart()}),3e5)),e.next=18;break;case 17:a&&a.data&&a.data.priceList&&0===a.data.priceList.length&&n.setMpScopeData({hideImg:!0});case 18:case"end":return e.stop()}}),e)})),function(){var t=this,n=arguments;return new Promise((function(r,o){var a=e.apply(t,n);function i(t){h(a,r,o,i,c,"next",t)}function c(t){h(a,r,o,i,c,"throw",t)}i(void 0)}))})()},setMpScopeData:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.$scope.setData(t)},getStokeColor:function(){var t,e=this,n=l.a.currTabId,r=((null===(t=l.a.stockList[n])||void 0===t?void 0:t.list)||[]).find((function(t){return t.chooseSymbol===e.chooseSymbol}));if("0.00%"===(r&&r.riseDropVal)||"0.00%"===this.tradeRiseInfo)return"#E63535";switch(this.cellStyle){case"bg-rise":return"#E63535";case"bg-drop":return"#1CAA3C";case"bg-peace":default:return"#7a8499"}},prefixFilter:function(){if(this.chooseSymbol){var t=this.chooseSymbol.slice(0,2);return["sh","sz","bj","hk","us","pt","uk","fu","ft","nq","hd","cs"].some((function(e){return e===t}))}return!1}}}}).call(this,n("543d").default)},fb1c:function(t,e,n){var r=n("3b4c");n.n(r).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/portfolioSbg/components/StockItemChart-create-component",{"pages/portfolioSbg/components/StockItemChart-create-component":function(t,e,n){n("543d").createComponent(n("0360"))}},[["pages/portfolioSbg/components/StockItemChart-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/portfolioSbg/components/StockItemChart.js'});require("pages/portfolioSbg/components/StockItemChart.js");$gwx2_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_2 || [];
function gz$gwx2_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_2=true;
var x=['./pages/portfolioSbg/components/batch/Checkbox.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_2_1()
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/portfolioSbg/components/batch/Checkbox.wxml'] = [$gwx2_XC_2, './pages/portfolioSbg/components/batch/Checkbox.wxml'];else __wxAppCode__['pages/portfolioSbg/components/batch/Checkbox.wxml'] = $gwx2_XC_2( './pages/portfolioSbg/components/batch/Checkbox.wxml' );
	;__wxRoute = "pages/portfolioSbg/components/batch/Checkbox";__wxRouteBegin = true;__wxAppCurrentFile__="pages/portfolioSbg/components/batch/Checkbox.js";define("pages/portfolioSbg/components/batch/Checkbox.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/portfolioSbg/components/batch/Checkbox"],{"066b":function(e,o,t){t.r(o);var n={name:"st-checkbox",props:{value:{type:[Boolean,String]},disabled:{type:Boolean,default:!1},isAdded:{type:Boolean,default:!1}},computed:{classString:function(){return[this.value?"st-checkbox-checked":"",this.disabled?"st-checkbox-disabled":"",this.isAdded?"st-checkbox-added":""]}},methods:{oninput:function(){this.$emit("input",!this.value)}}},c=(t("5939"),t("2877")),a=Object(c.a)(n,(function(){var e=this,o=(e.$createElement,e._self._c,e.value?t("1788"):null);e.$mp.data=Object.assign({},{$root:{m0:o}})}),[],!1,null,"522cb064",null);o.default=a.exports},5939:function(e,o,t){var n=t("5c9d");t.n(n).a},"5c9d":function(e,o,t){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/portfolioSbg/components/batch/Checkbox-create-component",{"pages/portfolioSbg/components/batch/Checkbox-create-component":function(e,o,t){t("543d").createComponent(t("066b"))}},[["pages/portfolioSbg/components/batch/Checkbox-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/portfolioSbg/components/batch/Checkbox.js'});require("pages/portfolioSbg/components/batch/Checkbox.js");$gwx2_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_3 || [];
function gz$gwx2_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-a833091e'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-a833091e vue-ref'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'delStockPopVisible']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'delstockpop'])
Z([1,true])
Z([[7],[3,'delStockPopVisible']])
Z([3,'67b95f49-1'])
Z([[4],[[5],[1,'default']]])
Z([1,101])
Z([3,'popup-container del-popup-container _div data-v-a833091e'])
Z([[7],[3,'isAllGroup']])
Z([[2,'!'],[[7],[3,'isAllGroup']]])
Z(z[1])
Z(z[2])
Z([3,'delcheck data-v-a833091e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'delStockFromAllCheck']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([[7],[3,'delStockFromAllCheck']])
Z([[2,'+'],[[2,'+'],[1,'67b95f49-2'],[1,',']],[1,'67b95f49-1']])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'delPopVisible']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'delpop'])
Z(z[6])
Z([[7],[3,'delPopVisible']])
Z([3,'67b95f49-3'])
Z(z[9])
Z(z[10])
Z(z[1])
Z(z[2])
Z(z[16])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'delOtherGroupsStockCheck']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([[7],[3,'delOtherGroupsStockCheck']])
Z([[2,'+'],[[2,'+'],[1,'67b95f49-4'],[1,',']],[1,'67b95f49-3']])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'addPopVisible']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'addpop'])
Z(z[6])
Z([[7],[3,'addPopVisible']])
Z([3,'67b95f49-5'])
Z(z[9])
Z([1,103])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'movePopVisible']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'movepop'])
Z(z[6])
Z([[7],[3,'movePopVisible']])
Z([3,'67b95f49-6'])
Z(z[9])
Z(z[10])
Z(z[2])
Z(z[2])
Z([3,'groupul data-v-a833091e'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'touchstart']],[[4],[[5],[[4],[[5],[[5],[1,'contentTouchStart']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'touchmove']],[[4],[[5],[[4],[[5],[[5],[1,'e8']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'true'])
Z([3,'i'])
Z([3,'v'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z([[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'v']],[3,'$orig']],[3,'type']],[1,'1']],[[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'v']],[3,'$orig']],[3,'type']],[1,'3']],[[2,'!='],[[6],[[6],[[7],[3,'v']],[3,'$orig']],[3,'id']],[[7],[3,'curGroupId']]]]])
Z([3,'groupli border-bottom-1px _div data-v-a833091e'])
Z([[6],[[7],[3,'v']],[3,'m0']])
Z(z[1])
Z([3,'movegroupcheck data-v-a833091e'])
Z(z[6])
Z([[6],[[7],[3,'select']],[[6],[[6],[[7],[3,'v']],[3,'$orig']],[3,'id']]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67b95f49-7-'],[[7],[3,'i']]],[1,',']],[1,'67b95f49-6']])
Z([[6],[[7],[3,'v']],[3,'m1']])
Z(z[1])
Z([3,'movegroupcheck disable-icon data-v-a833091e'])
Z(z[6])
Z([[7],[3,'defaultTrue']])
Z(z[76])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'67b95f49-8-'],[[7],[3,'i']]],[1,',']],[1,'67b95f49-6']])
Z([[6],[[7],[3,'v']],[3,'m2']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_3=true;
var x=['./pages/portfolioSbg/components/batch/MPGroupPop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_3_1()
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var oH=_mz(z,'st-popup',['bind:__l',1,'bind:input',1,'class',2,'data-event-opts',3,'data-ref',4,'maskClosable',5,'value',6,'vueId',7,'vueSlots',8,'zIndex',9],[],e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',11,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,12,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,13,e,s,gg)){lK.wxVkey=1
var aL=_mz(z,'st-checkbox',['size',-1,'bind:__l',14,'bind:input',1,'class',2,'data-event-opts',3,'value',4,'vueId',5],[],e,s,gg)
_(lK,aL)
}
oJ.wxXCkey=1
lK.wxXCkey=1
lK.wxXCkey=3
_(oH,cI)
_(hG,oH)
var tM=_mz(z,'st-popup',['bind:__l',20,'bind:input',1,'class',2,'data-event-opts',3,'data-ref',4,'maskClosable',5,'value',6,'vueId',7,'vueSlots',8,'zIndex',9],[],e,s,gg)
var eN=_mz(z,'st-checkbox',['size',-1,'bind:__l',30,'bind:input',1,'class',2,'data-event-opts',3,'value',4,'vueId',5],[],e,s,gg)
_(tM,eN)
_(hG,tM)
var bO=_mz(z,'st-popup',['bind:__l',36,'bind:input',1,'class',2,'data-event-opts',3,'data-ref',4,'maskClosable',5,'value',6,'vueId',7,'vueSlots',8,'zIndex',9],[],e,s,gg)
_(hG,bO)
var oP=_mz(z,'st-popup',['bind:__l',46,'bind:input',1,'class',2,'data-event-opts',3,'data-ref',4,'maskClosable',5,'value',6,'vueId',7,'vueSlots',8,'zIndex',9],[],e,s,gg)
var xQ=_mz(z,'scroll-view',['bindtouchstart',56,'catchtouchmove',1,'class',2,'data-event-opts',3,'scrollY',4],[],e,s,gg)
var oR=_v()
_(xQ,oR)
var fS=function(hU,cT,oV,gg){
var oX=_v()
_(oV,oX)
if(_oz(z,64,hU,cT,gg)){oX.wxVkey=1
var lY=_n('view')
_rz(z,lY,'class',65,hU,cT,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,66,hU,cT,gg)){aZ.wxVkey=1
var b3=_mz(z,'st-checkbox',['size',-1,'bind:__l',67,'class',1,'disabled',2,'value',3,'vueId',4],[],hU,cT,gg)
_(aZ,b3)
}
var t1=_v()
_(lY,t1)
if(_oz(z,72,hU,cT,gg)){t1.wxVkey=1
var o4=_mz(z,'st-checkbox',['bind:__l',73,'class',1,'disabled',2,'isAdded',3,'value',4,'vueId',5],[],hU,cT,gg)
_(t1,o4)
}
var e2=_v()
_(lY,e2)
if(_oz(z,79,hU,cT,gg)){e2.wxVkey=1
}
aZ.wxXCkey=1
aZ.wxXCkey=3
t1.wxXCkey=1
t1.wxXCkey=3
e2.wxXCkey=1
_(oX,lY)
}
oX.wxXCkey=1
oX.wxXCkey=3
return oV
}
oR.wxXCkey=4
_2z(z,63,fS,e,s,gg,oR,'v','i','')
_(oP,xQ)
_(hG,oP)
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/portfolioSbg/components/batch/MPGroupPop.wxml'] = [$gwx2_XC_3, './pages/portfolioSbg/components/batch/MPGroupPop.wxml'];else __wxAppCode__['pages/portfolioSbg/components/batch/MPGroupPop.wxml'] = $gwx2_XC_3( './pages/portfolioSbg/components/batch/MPGroupPop.wxml' );
	;__wxRoute = "pages/portfolioSbg/components/batch/MPGroupPop";__wxRouteBegin = true;__wxAppCurrentFile__="pages/portfolioSbg/components/batch/MPGroupPop.js";define("pages/portfolioSbg/components/batch/MPGroupPop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/portfolioSbg/components/batch/MPGroupPop"],{"1bdef":function(t,e,o){o.r(e);var i=o("25d9"),n=o("1aa6"),s=o("f93b"),r="DAFENG"===s.d?10:12,l={props:["groups","curGroupId","containStocksGroupId"],inject:["hqBridge"],watch:{movePopVisible:function(){this.select={}}},computed:{maxLen:function(){return r-(this.newGroupName.length-this.newGroupName.replace(/[\u4e00-\u9fa5]/g,"").length)},realGroups:function(){return(this.groups||[]).filter((function(t){return"position"!==t.id}))}},components:{"st-checkbox":function(){Promise.all([o.e("pages/portfolioSbg/common/vendor"),o.e("pages/portfolioSbg/components/batch/Checkbox")]).then(function(){return resolve(o("066b"))}.bind(null,o)).catch(o.oe)},"st-popup":function(){o.e("pages/portfolioSbg/components/batch/Popup").then(function(){return resolve(o("9414f"))}.bind(null,o)).catch(o.oe)}},data:function(){return{newGroupName:"",delItem:null,editItem:null,moveName:"",defaultTrue:!0,delStockPopVisible:!1,delPopVisible:!1,addPopVisible:!1,addCallBack:"",movePopVisible:!1,isAllGroup:"",delStockFromAllCheck:!1,delOtherGroupsStockCheck:!1,select:{},placeholder:"DAFENG"===s.d?"最多输入五个字":"最多输入六个字"}},methods:{contentTouchStart:function(t){this.startY=t.touches[0].pageY},isContainId:function(t){return this.containStocksGroupId&&this.containStocksGroupId.indexOf&&this.containStocksGroupId.indexOf(t)>-1},addGroupInputChange:function(t){var e=this,o=t.target.value;if(o&&o.replace(/[\u4e00-\u9fa5]/g,"xx").length>r){for(var i=o;i.replace(/[\u4e00-\u9fa5]/g,"xx").length>r;)i=i.substr(0,i.length-1);setTimeout((function(){e.newGroupName=i}),0)}else this.newGroupName=o},toggleItem:function(t,e){3==e&&t!=this.curGroupId&&!this.isContainId(t)&&(this.select[t]=!this.select[t],this.select=Object.assign({},this.select))},toggle:function(t){this[t]=!this[t]},showMoveStocks:function(t){var e=this;"move"==t?this.moveName="移动到如下分组":"add"==t?this.moveName="添加到如下分组":t||(this.moveName=this.moveName||"添加到如下分组"),this.select={},setTimeout((function(){e.movePopVisible=!0}),100)},moveStocks:function(){var t=this,e=[];this.groups.forEach((function(o){t.select[o.id]&&e.push(o.id)})),e&&e.length>0?this.$emit("moveStocks",e.join(",")):this.$emit("moveStocks")},showDelGroup:function(t){this.delItem=t,this.delPopVisible=!0},delGroup:function(){this.$emit("delGroup",this.delItem,this.delOtherGroupsStockCheck)},showAddGroup:function(t,e){var o=this;this.addPopVisible=!0,t&&t.name&&(this.editItem=t,this.addGroupInputChange(t.name)),e&&(this.close("move"),this.addCallBack=function(){o.movePopVisible=!0})},addGroup:function(){var t=this;if(this.newGroupName){if(this.groups){if("DAFENG"!==s.d&&this.groups.filter((function(t){return 3===t.type})).length>=50&&!this.editItem)return this.hqBridge.toast("您创建的分组已达到上限！","none"),void this.close("add");if(this.groups.filter((function(e){return e.name===t.newGroupName})).length>0)return void this.hqBridge.toast("命名重复，请重新输入","none")}if(/\/|\~|\!|\@|\#|\\$|\%|\^|\&|\*|\(|\)|\_|\+|\{|\}|\:|\<|\>|\?|\[|\]|\,|\.|\/|\;|\'|\`|\-|\=|\\\|\|/g.test(this.newGroupName))return void this.hqBridge.toast("分组名不得含有特殊字符","none");this.$emit("addGroup",this.newGroupName,this.editItem)}},showDelStocks:function(t,e){this.isAllGroup=t,this.delStockList=e,this.delStockPopVisible=!0},delStock:function(){this.$emit("delStock",this.delStockFromAllCheck,this.delStockList);var t=this.delStockList[0].split(":"),e=Object(n.r)(t[0],t[1]);this.hqBridge.report(i.f.key,{stockid:e})},close:function(t){"add"===t?(this.addPopVisible=!1,this.editItem=null,this.newGroupName="",this.addCallBack&&this.addCallBack(),this.addCallBack=""):"del"===t?(this.delPopVisible=!1,this.delItem=null,this.delOtherGroupsStockCheck=!1,this.hqBridge.report(i.g.key)):"move"===t?this.movePopVisible=!1:"delstock"===t?(this.delStockPopVisible=!1,this.delStockFromAllCheck=!1,this.delStockList=null):(this.addPopVisible=!1,this.editItem=null,this.newGroupName="",this.addCallBack&&this.addCallBack(),this.addCallBack="",this.delPopVisible=!1,this.delItem=null,this.delOtherGroupsStockCheck=!1,this.movePopVisible=!1,this.delStockPopVisible=!1,this.delStockFromAllCheck=!1,this.delStockList=null)}}},c=(o("1f4c"),o("2877")),a=Object(c.a)(l,(function(){var t=this,e=(t.$createElement,t._self._c,t.__map(t.realGroups,(function(e,o){return{$orig:t.__get_orig(e),m0:"1"==e.type||"3"==e.type&&e.id!=t.curGroupId?3==e.type&&e.id!=t.curGroupId&&!t.isContainId(e.id):null,m1:"1"==e.type||"3"==e.type&&e.id!=t.curGroupId?1==e.type||e.id==t.curGroupId||t.isContainId(e.id):null,m2:"1"==e.type||"3"==e.type&&e.id!=t.curGroupId?3==e.type&&t.isContainId(e.id):null}})));t._isMounted||(t.e0=function(e){return e.stopPropagation(),t.toggle("delStockFromAllCheck")},t.e1=function(e){return e.stopPropagation(),t.close("delstock")},t.e2=function(e){return e.stopPropagation(),t.delStock(e)},t.e3=function(e){return e.stopPropagation(),t.toggle("delOtherGroupsStockCheck")},t.e4=function(e){return e.stopPropagation(),t.close("del")},t.e5=function(e){return e.stopPropagation(),t.delGroup(e)},t.e6=function(e){return e.stopPropagation(),t.close("add")},t.e7=function(e){return e.stopPropagation(),t.addGroup(e)},t.e8=function(t){t.stopPropagation()},t.e9=function(e,o){var i;return o=((i=arguments[arguments.length-1].currentTarget.dataset).eventParams||i["event-params"]).v,e.stopPropagation(),t.toggleItem(o.id,o.type)},t.e10=function(e){return e.stopPropagation(),t.showAddGroup("",!0)},t.e11=function(e){return e.stopPropagation(),t.close("move")},t.e12=function(e){return e.stopPropagation(),t.moveStocks(e)}),t.$mp.data=Object.assign({},{$root:{l0:e}})}),[],!1,null,"a833091e",null);e.default=a.exports},"1f4c":function(t,e,o){var i=o("4315");o.n(i).a},4315:function(t,e,o){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/portfolioSbg/components/batch/MPGroupPop-create-component",{"pages/portfolioSbg/components/batch/MPGroupPop-create-component":function(t,e,o){o("543d").createComponent(o("1bdef"))}},[["pages/portfolioSbg/components/batch/MPGroupPop-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/portfolioSbg/components/batch/MPGroupPop.js'});require("pages/portfolioSbg/components/batch/MPGroupPop.js");$gwx2_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_4 || [];
function gz$gwx2_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isVisible']])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'st-popup-mask']],[1,'_div']],[1,'data-v-6bacb7c6']],[[7],[3,'maskClass']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'maskClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'maskStyle']])
Z([3,'mask'])
Z([3,'st-popup-container st-popup-center _div data-v-6bacb7c6'])
Z([[6],[[7],[3,'$slots']],[3,'default']])
Z([[7],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_4=true;
var x=['./pages/portfolioSbg/components/batch/Popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_4_1()
var o6=_v()
_(r,o6)
if(_oz(z,0,e,s,gg)){o6.wxVkey=1
var f7=_mz(z,'view',['bindtap',1,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var c8=_n('slot')
_rz(z,c8,'name',5,e,s,gg)
_(f7,c8)
var h9=_n('view')
_rz(z,h9,'class',6,e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,7,e,s,gg)){o0.wxVkey=1
var cAB=_n('slot')
_(o0,cAB)
}
else{o0.wxVkey=2
var oBB=_n('rich-text')
_rz(z,oBB,'nodes',8,e,s,gg)
_(o0,oBB)
}
o0.wxXCkey=1
o0.wxXCkey=3
_(f7,h9)
_(o6,f7)
}
o6.wxXCkey=1
o6.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/portfolioSbg/components/batch/Popup.wxml'] = [$gwx2_XC_4, './pages/portfolioSbg/components/batch/Popup.wxml'];else __wxAppCode__['pages/portfolioSbg/components/batch/Popup.wxml'] = $gwx2_XC_4( './pages/portfolioSbg/components/batch/Popup.wxml' );
	;__wxRoute = "pages/portfolioSbg/components/batch/Popup";__wxRouteBegin = true;__wxAppCurrentFile__="pages/portfolioSbg/components/batch/Popup.js";define("pages/portfolioSbg/components/batch/Popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/portfolioSbg/components/batch/Popup"],{"0ebf":function(e,o,t){var n=t("2f1e");t.n(n).a},"2f1e":function(e,o,t){},"9414f":function(e,o,t){t.r(o);var n={name:"st-popup",props:{value:{type:Boolean,default:!1},zIndex:{type:Number,default:100},maskClosable:{type:Boolean,default:!1},content:{type:String,default:""}},computed:{},watch:{value:{handler:function(e,o){e!==o&&(this.isVisible=e)},immediate:!0},isVisible:function(e){this.$emit("input",e)}},data:function(){return{isVisible:!1}},methods:{maskClick:function(e){this.$emit("mask-click",e),this.maskClosable&&(this.isVisible=!0)}}},a=(t("0ebf"),t("2877")),p=Object(a.a)(n,(function(){this.$createElement;this._self._c}),[],!1,null,"6bacb7c6",null);o.default=p.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/portfolioSbg/components/batch/Popup-create-component",{"pages/portfolioSbg/components/batch/Popup-create-component":function(e,o,t){t("543d").createComponent(t("9414f"))}},[["pages/portfolioSbg/components/batch/Popup-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/portfolioSbg/components/batch/Popup.js'});require("pages/portfolioSbg/components/batch/Popup.js");$gwx2_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_5 || [];
function gz$gwx2_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5b6e17c2']],[1,'content-wrapper']],[[7],[3,'skin']]]])
Z([3,'__l'])
Z([3,'data-v-5b6e17c2'])
Z([3,'85d0249c-1'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_div']],[1,'data-v-5b6e17c2']],[1,'dynamic-height-wrapper']],[[2,'?:'],[[7],[3,'isNearCurrent']],[1,'with-radius'],[1,'']]]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'background:'],[[2,'||'],[[7],[3,'computedBGColor']],[1,'transparent']]],[1,';']],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'||'],[[7],[3,'computedHeight']],[1,'auto']]],[1,';']]])
Z([3,'__e'])
Z(z[6])
Z(z[6])
Z(z[6])
Z([3,'stock-scroll-list data-v-5b6e17c2'])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'refresherpulling']],[[4],[[5],[[4],[[5],[[5],[1,'mpStartPull']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'refresherrestore']],[[4],[[5],[[4],[[5],[[5],[1,'mpPullEnd']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'refresherrefresh']],[[4],[[5],[[4],[[5],[[5],[1,'mpPullRefresh']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'mpHandleOriginScroll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[1,'stock-scroll-list-'],[[7],[3,'grpip']]])
Z([1,200])
Z([[7],[3,'refresherEnabled']])
Z([3,'100'])
Z([[7],[3,'mpTriggered']])
Z([1,true])
Z([[7],[3,'mpScrollStyle']])
Z([[7],[3,'renderList']])
Z([3,'scroll-view-content _div data-v-5b6e17c2'])
Z([[2,'+'],[1,'scroll-view-content-'],[[7],[3,'grpip']]])
Z([3,'scroll-content with-radius _div data-v-5b6e17c2'])
Z([[7],[3,'isProtocolAgreed']])
Z([3,'index'])
Z([3,'basketData'])
Z(z[19])
Z([3,'id'])
Z([[7],[3,'basketData']])
Z(z[1])
Z(z[2])
Z([3,'portfolio'])
Z([[7],[3,'isCurrent']])
Z([[7],[3,'index']])
Z([[2,'+'],[1,'85d0249c-2-'],[[7],[3,'index']]])
Z([[2,'||'],[[7],[3,'noStock']],[[2,'!'],[[7],[3,'isProtocolAgreed']]]])
Z(z[1])
Z(z[2])
Z([[7],[3,'skin']])
Z([3,'去发现页挑选股单，不错过行情和机会'])
Z([3,'85d0249c-3'])
Z([[2,'!'],[[7],[3,'noStock']]])
Z(z[41])
Z([[7],[3,'showSortPlate']])
Z(z[1])
Z(z[2])
Z(z[17])
Z([3,'85d0249c-4'])
Z([[4],[[5],[1,'default']]])
Z(z[1])
Z([3,'data-v-5b6e17c2 vue-ref'])
Z([[7],[3,'curSortIndex']])
Z([[7],[3,'sortConfig']])
Z([3,'selectPlate'])
Z([[2,'+'],[[2,'+'],[1,'85d0249c-5'],[1,',']],[1,'85d0249c-4']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_5=true;
var x=['./pages/portfolioSbg/components/mpStockBasketList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_5_1()
var aDB=_n('view')
_rz(z,aDB,'class',0,e,s,gg)
var tEB=_mz(z,'mp-privacy-dialog',['bind:__l',1,'class',1,'vueId',2],[],e,s,gg)
_(aDB,tEB)
var eFB=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var oHB=_mz(z,'scroll-view',['bindrefresherpulling',6,'bindrefresherrefresh',1,'bindrefresherrestore',2,'bindscroll',3,'class',4,'data-event-opts',5,'id',6,'lowerThreshold',7,'refresherEnabled',8,'refresherThreshold',9,'refresherTriggered',10,'scrollY',11,'style',12],[],e,s,gg)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,19,e,s,gg)){xIB.wxVkey=1
var oJB=_mz(z,'view',['class',20,'id',1],[],e,s,gg)
var hMB=_n('view')
_rz(z,hMB,'class',22,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,23,e,s,gg)){oNB.wxVkey=1
var oPB=_v()
_(oNB,oPB)
var lQB=function(tSB,aRB,eTB,gg){
var oVB=_mz(z,'stock-basket',['basketData',28,'bind:__l',1,'class',2,'from',3,'isPageShow',4,'positionid',5,'vueId',6],[],tSB,aRB,gg)
_(eTB,oVB)
return eTB
}
oPB.wxXCkey=4
_2z(z,26,lQB,e,s,gg,oPB,'basketData','index','id')
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,35,e,s,gg)){cOB.wxVkey=1
var xWB=_mz(z,'empty',['bind:__l',36,'class',1,'skin',2,'text',3,'vueId',4],[],e,s,gg)
_(cOB,xWB)
}
oNB.wxXCkey=1
oNB.wxXCkey=3
cOB.wxXCkey=1
cOB.wxXCkey=3
_(oJB,hMB)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,41,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,42,e,s,gg)){cLB.wxVkey=1
}
fKB.wxXCkey=1
cLB.wxXCkey=1
_(xIB,oJB)
}
xIB.wxXCkey=1
xIB.wxXCkey=3
_(eFB,oHB)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,43,e,s,gg)){bGB.wxVkey=1
var oXB=_mz(z,'root-portal',['bind:__l',44,'class',1,'enable',2,'vueId',3,'vueSlots',4],[],e,s,gg)
var fYB=_mz(z,'select-plate',['bind:__l',49,'class',1,'curTabIndex',2,'data',3,'data-ref',4,'vueId',5],[],e,s,gg)
_(oXB,fYB)
_(bGB,oXB)
}
bGB.wxXCkey=1
bGB.wxXCkey=3
_(aDB,eFB)
_(r,aDB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/portfolioSbg/components/mpStockBasketList.wxml'] = [$gwx2_XC_5, './pages/portfolioSbg/components/mpStockBasketList.wxml'];else __wxAppCode__['pages/portfolioSbg/components/mpStockBasketList.wxml'] = $gwx2_XC_5( './pages/portfolioSbg/components/mpStockBasketList.wxml' );
	;__wxRoute = "pages/portfolioSbg/components/mpStockBasketList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/portfolioSbg/components/mpStockBasketList.js";define("pages/portfolioSbg/components/mpStockBasketList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/portfolioSbg/components/mpStockBasketList"],{2559:function(t,e,i){},"41ed":function(t,e,i){i.r(e),function(t){var e=i("6cdc");i.n(e),i("66fd"),t(i("6528").a)}.call(this,i("543d").createPage)},6528:function(t,e,i){var r=i("abd6").a,n=(i("772f"),i("2877")),o=Object(n.a)(r,(function(){var t=this;t.$createElement;t._self._c,t._isMounted||(t.e0=function(e){return e.stopPropagation(),t.showPlate()})}),[],!1,null,"5b6e17c2",null);e.a=o.exports},"772f":function(t,e,i){var r=i("2559"),n=i.n(r);n.a},abd6:function(t,e,i){(function(t){var r=i("a34a"),n=i.n(r),o=i("9d32"),a=i("565f"),s=i("8069");function h(t){return(h="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function c(t,e,i,r,n,o,a){try{var s=t[o](a),h=s.value}catch(t){return void i(t)}s.done?e(h):Promise.resolve(h).then(r,n)}function u(t,e){var i=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),i.push.apply(i,r)}return i}function l(t){for(var e=1;e<arguments.length;e++){var i=null!=arguments[e]?arguments[e]:{};e%2?u(Object(i),!0).forEach((function(e){p(t,e,i[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(i)):u(Object(i)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(i,e))}))}return t}function p(t,e,i){return(e=function(t){var e=function(t,e){if("object"!==h(t)||null===t)return t;var i=t[Symbol.toPrimitive];if(void 0!==i){var r=i.call(t,e||"default");if("object"!==h(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===h(e)?e:String(e)}(e))in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}var f=-1,d={},g={},m=getApp().globalData,b=m.rpxToPx(80),v=m.rpxToPx(64);e.a={name:"MpStockBasketList",components:{Empty:function(){i.e("pages/index/portfolio/components/empty").then(function(){return resolve(i("1e43"))}.bind(null,i)).catch(i.oe)},StockBasket:function(){i.e("/pages/stockBasket/wzq-lite-basket/components/basketForChoose").then(function(){return resolve(i("2650"))}.bind(null,i)).catch(i.oe)},SelectPlate:function(){i.e("pages/portfolioSbg/components/SelectPlate").then(function(){return resolve(i("f49f"))}.bind(null,i)).catch(i.oe)}},inject:["hqBridge"],props:["skin","tabs","market","cardtype","subscribe","grpip","tab","sildeIndex","containerHeight","showLazyJumpTabs","protocolStatus","showPrivacyPolicyBar"],data:function(){return{len:0,renderCount:20,mpTriggered:!1,mpRefreshing:!1,mpHideTitle:a.a.mpHideTitle,mpCountPerView:15,noStock:null,refresherEnabled:!0,isCurrent:!1,isNearCurrent:!1,showMask:!0,showSortPlate:!1,curSortIndex:0,curSortName:"添加时间",curSortType:"",sortConfig:[{id:0,name:"添加时间",type:"addTime"},{id:1,name:"更新时间",type:"updateTime"},{id:2,name:"当日涨跌幅",type:"avgChangePct"}]}},computed:{mpScrollStyle:function(){return"width: 100%; height: ".concat(this.containerHeight,";")},isProtocolAgreed:function(){return"agree"===this.protocolStatus},placeHolderHeight:function(){return m.rpxToPx(this.showPrivacyPolicyBar?268:204)}},beforeCreate:function(){this.stockList=[],this.dataReady=!1,this.renderList=null,this.computedHeight="auto",this.computedBGColor="transparent"},created:function(){var e,i=this;t&&t.$on("switchTab",this.handleTabChange),t&&t.$on("afterCurrentHeightChange",this.handleAfterCurrentHeightChange),t&&t.$on("calculateContentHeight",this.setContentHeight),this.mpDebounceScrollChart=Object(o.a)(100,this.handleScrollChart),null!==(e=a.a.stockList)&&void 0!==e&&e[this.grpip]&&(this.dataReady||(this.dataReady=!0),this.refreshRenderData(),this.$emit("notifySwitchTab")),this.$nextTick((function(){i.handleAfterCurrentHeightChange(!0)})),this.hqBridge.report("choose.stock_basket_brow"),this.refresherEnabled=!1,setTimeout((function(){i.refresherEnabled=!0}),1e3)},beforeDestroy:function(){g[this.tab.id]=0,f=-1,t.$off("switchTab",this.handleTabChange),t&&t.$off("calculateContentHeight",this.setContentHeight),t&&t.$off("afterCurrentHeightChange",this.handleAfterCurrentHeightChange)},methods:{tabShow:function(){this.startTimer=Date.now(),this.pageShow=!0,this.isPreUpdateList=!1,this.refreshData(),this.reportedBrow||(this.reportedBrow=!0,this.handleReport("hq.portfolio.stockbasket.tab_brow"))},clear:function(){this.pageShow=!1,this.timer&&clearTimeout(this.timer),this.handleReport("wzqxcx_stay_time","",{ftime:Date.now()-this.startTimer,url:"hq.portfolio.stockbasket.tab_brow",type:"tab"})},handleReport:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=l({fchannel_id_fm_i:"IdR00p000l146",watchlist_id:e,foperation_purpose:"watchlist_zixuan"},i),n=e?this.stockList.findIndex((function(t){return t.id===e})):-1;n>=0&&(r.positionlist=n),this.hqBridge.report(t,r)},refreshData:function(){var t,e=this;return(t=n.a.mark((function t(){var i,r,o,h;return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Object(s.f)();case 2:0==+(i=t.sent).code&&(r=i.data||{},o=r.list,h=void 0===o?[]:o,e.isPreUpdateList||(h&&h.forEach((function(t,e){t.addTime=e})),a.a.updateGroupData(h,1e3),e.refreshRenderData())),e.pageShow&&(e.timer&&clearTimeout(e.timer),e.timer=setTimeout((function(){e.isCurrent&&e.refreshData()}),6e3));case 5:case"end":return t.stop()}}),t)})),function(){var e=this,i=arguments;return new Promise((function(r,n){var o=t.apply(e,i);function a(t){c(o,r,n,a,s,"next",t)}function s(t){c(o,r,n,a,s,"throw",t)}a(void 0)}))})()},setMpScopeData:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.$scope.setData(t)},handleTabChange:function(t){var e=this,i=t.currTabId,r=t.tabs;this.isCurrent&&i===this.tab.id||(this.setCurrentAndNearData(r),this.showMask=!1,this.isCurrent?(this.startTimer=Date.now(),this.mpHideTitle=a.a.mpHideTitle,setTimeout((function(){e.pageShow=!0,e.refreshData(),e.reportedBrow||(e.reportedBrow=!0,e.handleReport("hq.portfolio.stockbasket.tab_brow"))}),0)):this.handleReport("wzqxcx_stay_time","",{ftime:Date.now()-this.startTimer,url:"hq.portfolio.stockbasket.tab_brow",type:"tab"}))},setContentHeight:function(){var e=this;this.isCurrent&&this.createSelectorQuery().select("#scroll-view-content-".concat(this.grpip)).boundingClientRect().exec((function(i){if(i&&i[0]){var r=e.containerHeight.replace("px","").replace("auto","")||600;if(i[0].height<r){var n=e.placeHolderHeight+(a.a.mpHideTitle?0:b);a.a.swiperItemHeight=i[0].height-(e.noStock?0:n),t.$emit("afterCurrentHeightChange")}else e.handleCardHeightChange()}}))},refreshRenderData:function(){var t=this;if(this.dataReady){var e=(a.a.stockList||{})[this.grpip]||{list:[],len:0},i=e.list,r=e.len;this.stockList=i||[],this.curSortType&&this.sortList(),this.setMpScopeData({renderList:this.stockList.map((function(t){return t.id=t.info.id,t}))}),this.noStock=!this.stockList||0===this.stockList.length,this.len=r||0,this.isCurrent&&this.$nextTick((function(){d={},t.setContentHeight()}))}},clearScrollPos:function(){f=-1},mpHandleOriginScroll:function(t){this.mpDebounceScrollChart(t);var e=t.detail,i=e.scrollTop;if(!(i>e.scrollHeight-(this.containerHeight.replace("px","").replace("auto","")||600)||i<0)){if(-1===f)return void(f=i);var r=i-f;if(r>=38)return f=-1,void(!1===a.a.mpHideTitle&&(a.a.mpHideTitle=!0,this.mpHideTitle=!0,this.hqBridge.busEmit("switchBigTitle",!0)));if(r<=-38)return f=-1,void(!0===a.a.mpHideTitle&&(a.a.mpHideTitle=!1,this.mpHideTitle=!1,this.hqBridge.busEmit("switchBigTitle",!1)))}},mpStartPull:function(){this.mpTriggered=!0,!0===a.a.mpHideTitle&&(f=-1,a.a.mpHideTitle=!1,this.mpHideTitle=!1,this.hqBridge.busEmit("switchBigTitle",!1))},mpPullEnd:function(){this.mpTriggered=!1,this.mpRefreshing=!1},mpPullRefresh:function(){var t=this;if(this.$emit("refresh"),!this.mpRefreshing){this.mpRefreshing=!0;var e=setTimeout((function(){t.mpTriggered=!1,t.mpRefreshing=!1,clearTimeout(e)}),600);this.hqBridge.report("choose.stock_basket_refresh")}},handleScrollChart:function(t){var e=t.detail.scrollTop;g[this.tab.id]=e,this.len<this.mpCountPerView?this.setContentHeight():this.handleCardHeightChange()},handleCardHeightChange:function(){var e=this;this.createSelectorQuery().select("#stock-scroll-list-".concat(this.grpip)).scrollOffset().exec((function(i){if(i&&i[0]){var r=i[0],n=r.scrollTop,o=r.scrollHeight,s=e.containerHeight.replace("px","").replace("auto","")||600,h=e.placeHolderHeight+(a.a.mpHideTitle?0:b)-(o-n-s);d[e.tab.id]=s-h,a.a.swiperItemHeight=d[e.tab.id],e.tab.id,t.$emit("afterCurrentHeightChange")}}))},setCurrentAndNearData:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.tabs;this.isCurrent=a.a.currTabId===this.tab.id,this.isNearCurrent=e.some((function(i,r){var n,o;return i.id===a.a.currTabId&&((null===(n=e[r-1])||void 0===n?void 0:n.id)===t.tab.id||(null===(o=e[r+1])||void 0===o?void 0:o.id)===t.tab.id)}))},handleAfterCurrentHeightChange:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];e&&this.setCurrentAndNearData(),(this.isCurrent||this.isNearCurrent)&&(this.setMpScopeData({computedHeight:this.calcHeight(),computedBGColor:this.calcBGColor()}),this.$nextTick((function(){t.showMask=!0})))},calcHeight:function(){if(null===a.a.swiperItemHeight)return"auto";if(a.a.swiperItemHeight&&this.isNearCurrent){var t=this.containerHeight.replace("px","").replace("auto","")||600;return a.a.swiperItemHeight>t?this.containerHeight:"".concat(a.a.swiperItemHeight+v,"px")}return"auto"},calcBGColor:function(){return null===a.a.swiperItemHeight||a.a.swiperItemHeight&&this.isCurrent?"transparent":a.a.swiperItemHeight?"#ffffff":"transparent"},showPlate:function(){var t=this;this.showSortPlate=!0,this.$nextTick((function(){t.$refs.selectPlate&&t.$refs.selectPlate.onPopupMore()}))},changeTab:function(t,e,i){this.curSortIndex=t,this.curSortName=e,this.curSortType=i,this.showSortPlate=!1,this.sortList(),this.setMpScopeData({renderList:this.stockList.map((function(t){return t.id=t.info.id,t}))})},sortList:function(){var t=this.stockList,e=void 0===t?[]:t,i=this.curSortType;"addTime"===i?e.sort((function(t,e){return t.addTime-e.addTime})):"updateTime"===i?e.sort((function(t,e){var i=new Date(t.ranking.updateTime.replace(/-/g,"/")).getTime();return new Date(e.ranking.updateTime.replace(/-/g,"/")).getTime()-i})):"avgChangePct"===i&&e.sort((function(t,e){var i=Number(t.ranking.avgChangePct);return Number(e.ranking.avgChangePct)-i}))}}}}).call(this,i("543d").default)}},[["41ed","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/portfolioSbg/components/mpStockBasketList.js'});require("pages/portfolioSbg/components/mpStockBasketList.js");
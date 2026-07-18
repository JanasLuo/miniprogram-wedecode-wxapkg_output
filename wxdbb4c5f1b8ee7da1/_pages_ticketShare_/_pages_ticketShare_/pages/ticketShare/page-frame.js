var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/ticketShare/index.json'] = {"navigationBarTitleText":"订单详情","enablePullDownRefresh":true,"usingComponents":{"yoda-slider":"../../components/yoda-sdk/component/slider/slider"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/ticketShare/index.wxml"]=["./footer.wxml","./tpl/ad-banner.wxml","./tpl/deal.wxml",];var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx32 || [];
__WXML_GLOBAL__.ops_set.$gwx32=z;
__WXML_GLOBAL__.ops_init.$gwx32=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx32();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22components/double-feed/index\x22]{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n[is\x3d\x22pages/show/list/component/tab/index\x22]{box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/ticketShare/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/ticketShare/');$gwx32_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx32_XC_0 || [];
function gz$gwx32_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showInfo']])
Z([3,'out-container'])
Z([3,'cinema-name-top flex flex-between'])
Z([3,'text-ellipsis flex-item'])
Z([a,[[6],[[7],[3,'order']],[3,'cinemaName']]])
Z([3,'panel show-panel'])
Z([3,'first-panel'])
Z([3,'show'])
Z([3,'show-content'])
Z([3,'movie-name-container'])
Z([3,'movie-name'])
Z([a,[[6],[[7],[3,'order']],[3,'movieName']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'order']],[3,'migrateStatus']],[1,2]],[[2,'==='],[[6],[[7],[3,'order']],[3,'migrateStatus']],[1,1]]])
Z([3,'migrate-label'])
Z([3,'改签票'])
Z([3,'show-time'])
Z([a,[[6],[[7],[3,'order']],[3,'showTimeRangeDesc']]])
Z([3,'show-info'])
Z([a,[3,'（'],[[6],[[7],[3,'order']],[3,'language']],[[6],[[7],[3,'order']],[3,'showDim']],[3,'）']])
Z([3,'seats'])
Z([3,'seats-text'])
Z([a,[[6],[[7],[3,'order']],[3,'hallName']]])
Z([[6],[[7],[3,'order']],[3,'seatsList']])
Z(z[20])
Z([a,[[6],[[7],[3,'item']],[3,'rowId']],[3,'排'],[[6],[[7],[3,'item']],[3,'columnId']],[3,'座']])
Z([[6],[[7],[3,'order']],[3,'movieEggsDesc']])
Z([3,'egg'])
Z([3,'img img-icon'])
Z([3,'https://s0.pipi.cn/wxapp/images/egg.png'])
Z([a,[[6],[[7],[3,'order']],[3,'movieEggsDesc']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,9]],[[7],[3,'cinema']]],[[6],[[7],[3,'cinema']],[3,'machine']]],[[6],[[6],[[7],[3,'cinema']],[3,'machine']],[3,'newTakeTips']]])
Z([3,'take-ticket-info'])
Z([3,'left-circle'])
Z([3,'take-text'])
Z([a,[[6],[[6],[[7],[3,'cinema']],[3,'machine']],[3,'newTakeTips']]])
Z([3,'right-circle'])
Z([3,'take-line'])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,6]],[[2,'!='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,0]]])
Z([a,[3,'order-info '],[[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'order']],[3,'status']],[1,2]],[[2,'=='],[[6],[[7],[3,'order']],[3,'exchangeStatus']],[1,1]]],[1,'filter-gray has-border'],[1,'']]])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'order']],[3,'status']],[1,2]],[[2,'==='],[[6],[[7],[3,'order']],[3,'status']],[1,1]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'exchangeStatus']],[1,1]]])
Z([3,'stamp'])
Z([3,'aspectFit'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'order']],[3,'exchangeStatus']],[1,1]],[1,'https://s0.pipi.cn/wxapp/images/order/ticket-finish.png'],[[6],[[7],[3,'orderStatusMap']],[[2,'+'],[1,'s'],[[6],[[7],[3,'order']],[3,'status']]]]])
Z([[6],[[7],[3,'order']],[3,'codeList']])
Z([3,'code-list'])
Z(z[43])
Z([3,'key'])
Z([a,[[6],[[7],[3,'item']],[3,'codeName']]])
Z([3,'value'])
Z([a,[[6],[[7],[3,'item']],[3,'codeValue']]])
Z([[6],[[7],[3,'order']],[3,'qrcode']])
Z([3,'qrcode'])
Z([3,'qrcode-img'])
Z(z[41])
Z([a,[3,'https://iwx.maoyan.com/qr?text\x3d'],z[50]])
Z([[10],[[7],[3,'AdBanner']]])
Z([3,'ad-banner'])
Z([3,'goods-item'])
Z([3,'goods-img'])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([3,'goods-name text-ellipsis'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'goods-info'])
Z([3,'goods-price'])
Z([a,[3,'￥'],[[6],[[7],[3,'item']],[3,'price']]])
Z([3,'goods-sold text-ellipsis'])
Z([a,[3,'已售'],[[6],[[7],[3,'item']],[3,'sale']]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'emanGoods']],[3,'length']]]])
Z([3,'goods'])
Z([3,'goods-header'])
Z([3,'goods-title'])
Z([3,'正版周边推荐'])
Z([[7],[3,'toEmanWithAPI']])
Z([3,'navToEman'])
Z([3,'goods-more'])
Z([3,'b_gk3gpntj'])
Z([[7],[3,'emanMoreURL']])
Z([3,'goods-more-text'])
Z([3,'查看更多'])
Z([3,'goods-arrow'])
Z([3,'https://s0.pipi.cn/wxapp/images/path.png'])
Z([[7],[3,'emanAppId']])
Z([3,'empty'])
Z(z[74])
Z(z[75])
Z([3,'navigate'])
Z(z[76])
Z([3,'miniProgram'])
Z([[7],[3,'enVersion']])
Z(z[77])
Z(z[78])
Z(z[79])
Z(z[80])
Z([3,'goods-list'])
Z([3,'width: 100%'])
Z(z[72])
Z([3,'item'])
Z([[7],[3,'emanGoods']])
Z([[7],[3,'index']])
Z(z[73])
Z(z[57])
Z([3,'b_nx0wm28s'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([[8],'item',[[7],[3,'item']]])
Z(z[57])
Z(z[96])
Z(z[97])
Z(z[98])
Z(z[81])
Z(z[82])
Z(z[57])
Z(z[101])
Z(z[85])
Z(z[102])
Z(z[87])
Z(z[88])
Z(z[103])
Z(z[57])
Z([[9],[[9],[[9],[[9],[[9],[[8],'showingAllDealList',[[7],[3,'showingAllDealList']]],[[8],'dealList',[[7],[3,'dealList']]]],[[8],'cinemaId',[[6],[[7],[3,'order']],[3,'cinemaId']]]],[[8],'allDealListLen',[[6],[[7],[3,'allDealList']],[3,'length']]]],[[8],'dealClickBid',[1,'b_movie_kfsud7hd_mc']]],[[8],'refer_page',[1,'pages/order/order']]])
Z([3,'deal-list'])
Z([3,'panel cinema-panel two-columns scroll-view-stats'])
Z([3,'b_movie_auo7vhr6_mv'])
Z([[9],[[9],[[8],'cinemaid',[[6],[[7],[3,'order']],[3,'cinemaId']]],[[8],'movie_id',[[6],[[7],[3,'order']],[3,'movieId']]]],[[8],'order_id',[[7],[3,'orderId']]]])
Z([3,'cinema-name'])
Z([a,z[4][1]])
Z([3,'cinema-address gray-light'])
Z([a,[[6],[[7],[3,'order']],[3,'cinemaAddress']]])
Z([3,'onTapMap'])
Z([3,'map'])
Z([3,'b_movie_auo7vhr6_mc'])
Z(z[122])
Z(z[41])
Z([3,'https://s0.pipi.cn/wxapp/images/map.png'])
Z([3,'panel service-panel two-columns scroll-view-stats'])
Z([3,'b_movie_rzh7cw8e_mv'])
Z([[9],[[8],'movie_id',[[6],[[7],[3,'order']],[3,'movieId']]],[[8],'order_id',[[7],[3,'orderId']]]])
Z([3,'phone-title-content'])
Z([3,'phone-title-title'])
Z([3,'猫眼客服电话'])
Z([3,'onTapMobile'])
Z([3,'phone'])
Z([3,'1010-5335'])
Z([3,'b_movie_rzh7cw8e_mc'])
Z(z[135])
Z([3,'1010-5335'])
Z([3,'gray-light'])
Z([3,'客服工作时间：9:00-22:00，国家法定节假日延至24:00'])
Z([[7],[3,'showingRecommendSnack']])
Z([3,'recommend-snack-modal'])
Z([3,'flex recommend-snack-modal-view'])
Z([3,'recommend-snack-modal-image'])
Z(z[41])
Z([[6],[[7],[3,'recommendSnack']],[3,'imageUrl']])
Z([3,'middle-content'])
Z([[6],[[7],[3,'recommendSnack']],[3,'firstTitle']])
Z([3,'slogan'])
Z([a,[[6],[[7],[3,'recommendSnack']],[3,'secondTitle']]])
Z([3,'onTapScrollToGoods'])
Z([3,'buy-btn'])
Z([a,[[6],[[7],[3,'recommendSnack']],[3,'buyButton']]])
Z([3,'closeRecommandSnack'])
Z([3,'close'])
Z([[6],[[7],[3,'bonusData']],[3,'hasBonus']])
Z([3,'shareBonusNew'])
Z([3,'b_theaqvxl'])
Z([3,'share'])
Z([3,'bonusShare-enter'])
Z([3,'https://s0.pipi.cn/wxapp/images/bonus/enter.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'showTicketDialog']],[1,1]],[[2,'!'],[[7],[3,'noTicketDialog']]]])
Z([3,'doNotMove'])
Z([3,'ticket-dialog-wrapper'])
Z([3,'mask'])
Z([3,'content'])
Z([3,'collectFormId'])
Z([3,'toggleTicketDialog'])
Z([3,'btn-close'])
Z([3,'b_movie_w6m4d0to_mc'])
Z([3,'submit'])
Z(z[175])
Z([3,'https://s0.pipi.cn/wxapp/images/ticketShare/close.png'])
Z([3,'content-ticket'])
Z([3,'pic-avatar'])
Z([[2,'||'],[[6],[[7],[3,'order']],[3,'avatarUrl']],[1,'https://p1.meituan.net/movie/6b3fe8f3f33fd60748feac641671bb579696.png']])
Z([3,'pic'])
Z([3,'https://s0.pipi.cn/wxapp/images/ticketShare/background.png'])
Z([3,'text'])
Z([a,[[2,'||'],[[6],[[7],[3,'order']],[3,'userNickName']],[[6],[[7],[3,'order']],[3,'userName']]]])
Z([3,'pic-ticket-background'])
Z([3,'https://s0.pipi.cn/wxapp/images/ticketShare/background-ticket.png'])
Z([3,'pic-ticket'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'order']],[3,'movieImage']])
Z(z[173])
Z(z[174])
Z([3,'ticket-button clear-button-style'])
Z([3,'b_movie_usk3m60f_mc'])
Z(z[122])
Z(z[177])
Z([3,'active-button-style'])
Z([3,'查看影票'])
Z([[7],[3,'orderExpired']])
Z([3,'none-container'])
Z([3,'none-remind'])
Z([3,'none-img'])
Z([3,'https://p0.meituan.net/scarlett/4b9b115378524ca0c9ff526d39e0377c10766.png'])
Z([3,'none-remind-text'])
Z([3,'影票信息已过期'])
Z([3,'goHome'])
Z([3,'none-remind-button'])
Z([3,'返回首页'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showNetError']],[[2,'!'],[[7],[3,'orderExpired']]]],[[2,'!'],[[7],[3,'showInfo']]]])
Z(z[201])
Z(z[202])
Z([3,'net-error-img'])
Z([3,'https://p0.meituan.net/scarlett/1bc5eb15f2ba4b8953393bc68e393f5724205.png'])
Z(z[205])
Z([3,'网络开小差'])
Z([3,'onPullDownRefresh'])
Z([3,'click-refresh'])
Z([3,'点击刷新'])
Z([[7],[3,'previewShareCard']])
Z([3,'cancelPreviewCard'])
Z(z[169])
Z([3,'preview-card-container'])
Z([3,'b_movie_59v6sfdi_mv'])
Z(z[169])
Z([3,'card'])
Z([3,'card-container'])
Z([3,'card-container-img'])
Z(z[190])
Z([[7],[3,'imgCover']])
Z([3,'card-content'])
Z([3,'person-info'])
Z([3,'person-info-avatar'])
Z([3,'person-info-avatar-img'])
Z([[7],[3,'avatarUrl']])
Z([3,'name'])
Z([a,[[7],[3,'nickName']]])
Z([3,'time'])
Z([a,[[7],[3,'created']]])
Z([[7],[3,'recordUrl']])
Z([3,'controlHandler'])
Z([3,'sound'])
Z([[2,'=='],[[7],[3,'controlStatus']],[1,'pendding']])
Z([3,'sound-all-img'])
Z([3,'https://p0.meituan.net/scarlett/c81d48990ce43c7512a5e231fb168ea52282.gif'])
Z([3,'sound-all-img sound-img'])
Z([3,'b_movie_qvqlrs6v_mc'])
Z([3,'https://p0.meituan.net/scarlett/11a241e5260caa610dadb03bde74b6569142.png'])
Z([3,'card-txt'])
Z([3,'card-txt-text'])
Z([a,[[7],[3,'content']]])
Z([3,'btn-content'])
Z([3,'gotoDetail'])
Z([3,'btn-detail'])
Z([3,'b_movie_4eb3ztzp_mc'])
Z([3,'btn-detail-text'])
Z([3,'查看详情'])
Z([3,'delete'])
Z([3,'delete-img'])
Z([3,'https://p0.meituan.net/scarlett/81bdbfb79c593cebaa8be8ac9d511d85573.png'])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx32_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx32_XC_0=true;
var x=['./pages/ticketShare/index.wxml','../../tpl/deal.wxml','../../tpl/ad-banner.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["goods-item"]=function(e,s,r,gg){
var z=gz$gwx32_XC_0_1()
var b=x[0]+':goods-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketShare/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',58,'src',1],[],e,s,gg)
_(r,oB)
var xC=_n('text')
_rz(z,xC,'class',60,e,s,gg)
var oD=_oz(z,61,e,s,gg)
_(xC,oD)
_(r,xC)
var fE=_n('view')
_rz(z,fE,'class',62,e,s,gg)
var cF=_n('text')
_rz(z,cF,'class',63,e,s,gg)
var hG=_oz(z,64,e,s,gg)
_(cF,hG)
_(fE,cF)
var oH=_n('text')
_rz(z,oH,'class',65,e,s,gg)
var cI=_oz(z,66,e,s,gg)
_(oH,cI)
_(fE,oH)
_(r,fE)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx32_XC_0_1()
var oB=e_[x[0]].i
var xC=e_[x[0]].j
_ai(oB,x[1],e_,x[0],1,1)
_ai(oB,x[2],e_,x[0],1,36)
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',1,e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',2,e,s,gg)
var bO=_n('text')
_rz(z,bO,'class',3,e,s,gg)
var oP=_oz(z,4,e,s,gg)
_(bO,oP)
_(eN,bO)
_(cI,eN)
var xQ=_mz(z,'view',['class',5,'id',1],[],e,s,gg)
var cT=_n('view')
_rz(z,cT,'class',7,e,s,gg)
var hU=_n('view')
_rz(z,hU,'class',8,e,s,gg)
var cW=_n('view')
_rz(z,cW,'class',9,e,s,gg)
var lY=_n('view')
_rz(z,lY,'class',10,e,s,gg)
var aZ=_n('text')
var t1=_oz(z,11,e,s,gg)
_(aZ,t1)
_(lY,aZ)
_(cW,lY)
var oX=_v()
_(cW,oX)
if(_oz(z,12,e,s,gg)){oX.wxVkey=1
var e2=_n('view')
_rz(z,e2,'class',13,e,s,gg)
var b3=_n('text')
var o4=_oz(z,14,e,s,gg)
_(b3,o4)
_(e2,b3)
_(oX,e2)
}
oX.wxXCkey=1
_(hU,cW)
var x5=_n('text')
_rz(z,x5,'class',15,e,s,gg)
var o6=_oz(z,16,e,s,gg)
_(x5,o6)
_(hU,x5)
var f7=_n('text')
_rz(z,f7,'class',17,e,s,gg)
var c8=_oz(z,18,e,s,gg)
_(f7,c8)
_(hU,f7)
var h9=_n('view')
_rz(z,h9,'class',19,e,s,gg)
var o0=_n('text')
_rz(z,o0,'class',20,e,s,gg)
var cAB=_oz(z,21,e,s,gg)
_(o0,cAB)
_(h9,o0)
var oBB=_v()
_(h9,oBB)
var lCB=function(tEB,aDB,eFB,gg){
var oHB=_n('text')
_rz(z,oHB,'class',23,tEB,aDB,gg)
var xIB=_oz(z,24,tEB,aDB,gg)
_(oHB,xIB)
_(eFB,oHB)
return eFB
}
oBB.wxXCkey=2
_2z(z,22,lCB,e,s,gg,oBB,'item','index','')
_(hU,h9)
var oV=_v()
_(hU,oV)
if(_oz(z,25,e,s,gg)){oV.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',26,e,s,gg)
var fKB=_mz(z,'image',['class',27,'src',1],[],e,s,gg)
_(oJB,fKB)
var cLB=_n('text')
var hMB=_oz(z,29,e,s,gg)
_(cLB,hMB)
_(oJB,cLB)
_(oV,oJB)
}
oV.wxXCkey=1
_(cT,hU)
_(xQ,cT)
var oR=_v()
_(xQ,oR)
if(_oz(z,30,e,s,gg)){oR.wxVkey=1
var oNB=_n('view')
_rz(z,oNB,'class',31,e,s,gg)
var cOB=_n('view')
_rz(z,cOB,'class',32,e,s,gg)
_(oNB,cOB)
var oPB=_n('text')
_rz(z,oPB,'class',33,e,s,gg)
var lQB=_oz(z,34,e,s,gg)
_(oPB,lQB)
_(oNB,oPB)
var aRB=_n('view')
_rz(z,aRB,'class',35,e,s,gg)
_(oNB,aRB)
var tSB=_n('view')
_rz(z,tSB,'class',36,e,s,gg)
_(oNB,tSB)
_(oR,oNB)
}
var fS=_v()
_(xQ,fS)
if(_oz(z,37,e,s,gg)){fS.wxVkey=1
var eTB=_n('view')
_rz(z,eTB,'class',38,e,s,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,39,e,s,gg)){bUB.wxVkey=1
var oVB=_mz(z,'image',['class',40,'mode',1,'src',2],[],e,s,gg)
_(bUB,oVB)
}
var xWB=_n('view')
var oXB=_v()
_(xWB,oXB)
if(_oz(z,43,e,s,gg)){oXB.wxVkey=1
var cZB=_n('view')
_rz(z,cZB,'class',44,e,s,gg)
var h1B=_v()
_(cZB,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_n('view')
var e8B=_n('text')
_rz(z,e8B,'class',46,o4B,c3B,gg)
var b9B=_oz(z,47,o4B,c3B,gg)
_(e8B,b9B)
_(t7B,e8B)
var o0B=_n('text')
_rz(z,o0B,'class',48,o4B,c3B,gg)
var xAC=_oz(z,49,o4B,c3B,gg)
_(o0B,xAC)
_(t7B,o0B)
_(l5B,t7B)
return l5B
}
h1B.wxXCkey=2
_2z(z,45,o2B,e,s,gg,h1B,'item','index','')
_(oXB,cZB)
}
var fYB=_v()
_(xWB,fYB)
if(_oz(z,50,e,s,gg)){fYB.wxVkey=1
var oBC=_n('view')
_rz(z,oBC,'class',51,e,s,gg)
var fCC=_mz(z,'image',['class',52,'mode',1,'src',2],[],e,s,gg)
_(oBC,fCC)
_(fYB,oBC)
}
oXB.wxXCkey=1
fYB.wxXCkey=1
_(eTB,xWB)
bUB.wxXCkey=1
_(fS,eTB)
}
oR.wxXCkey=1
fS.wxXCkey=1
_(cI,xQ)
var cDC=_v()
_(cI,cDC)
var hEC=_oz(z,56,e,s,gg)
var oFC=_gd(x[0],hEC,e_,d_)
if(oFC){
var cGC=_1z(z,55,e,s,gg) || {}
var cur_globalf=gg.f
cDC.wxXCkey=3
oFC(cGC,cGC,cDC,gg)
gg.f=cur_globalf
}
else _w(hEC,x[0],1,2187)
var oJ=_v()
_(cI,oJ)
if(_oz(z,67,e,s,gg)){oJ.wxVkey=1
var oHC=_n('view')
_rz(z,oHC,'class',68,e,s,gg)
var lIC=_n('view')
_rz(z,lIC,'class',69,e,s,gg)
var tKC=_n('text')
_rz(z,tKC,'class',70,e,s,gg)
var eLC=_oz(z,71,e,s,gg)
_(tKC,eLC)
_(lIC,tKC)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,72,e,s,gg)){aJC.wxVkey=1
var bMC=_mz(z,'view',['catchtap',73,'class',1,'data-nav',2,'data-url',3],[],e,s,gg)
var oNC=_n('view')
_rz(z,oNC,'class',77,e,s,gg)
var xOC=_oz(z,78,e,s,gg)
_(oNC,xOC)
_(bMC,oNC)
var oPC=_mz(z,'image',['class',79,'src',1],[],e,s,gg)
_(bMC,oPC)
_(aJC,bMC)
}
else{aJC.wxVkey=2
var fQC=_mz(z,'navigator',['appId',81,'catchtap',1,'class',2,'data-val_bid',3,'openType',4,'path',5,'target',6,'version',7],[],e,s,gg)
var cRC=_n('view')
_rz(z,cRC,'class',89,e,s,gg)
var hSC=_oz(z,90,e,s,gg)
_(cRC,hSC)
_(fQC,cRC)
var oTC=_mz(z,'image',['class',91,'src',1],[],e,s,gg)
_(fQC,oTC)
_(aJC,fQC)
}
aJC.wxXCkey=1
_(oHC,lIC)
var cUC=_mz(z,'scroll-view',['scrollX',-1,'class',93,'style',1],[],e,s,gg)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,95,e,s,gg)){oVC.wxVkey=1
var lWC=_v()
_(oVC,lWC)
var aXC=function(eZC,tYC,b1C,gg){
var x3C=_mz(z,'view',['catchtap',99,'class',1,'data-nav',2,'data-url',3],[],eZC,tYC,gg)
var o4C=_v()
_(x3C,o4C)
var f5C=_oz(z,104,eZC,tYC,gg)
var c6C=_gd(x[0],f5C,e_,d_)
if(c6C){
var h7C=_1z(z,103,eZC,tYC,gg) || {}
var cur_globalf=gg.f
o4C.wxXCkey=3
c6C(h7C,h7C,o4C,gg)
gg.f=cur_globalf
}
else _w(f5C,x[0],1,3523)
_(b1C,x3C)
return b1C
}
lWC.wxXCkey=2
_2z(z,97,aXC,e,s,gg,lWC,'item','index','{{index}}')
}
else{oVC.wxVkey=2
var o8C=_v()
_(oVC,o8C)
var c9C=function(lAD,o0C,aBD,gg){
var eDD=_mz(z,'navigator',['appId',108,'catchtap',1,'class',2,'data-val_bid',3,'openType',4,'path',5,'target',6,'version',7],[],lAD,o0C,gg)
var bED=_v()
_(eDD,bED)
var oFD=_oz(z,117,lAD,o0C,gg)
var xGD=_gd(x[0],oFD,e_,d_)
if(xGD){
var oHD=_1z(z,116,lAD,o0C,gg) || {}
var cur_globalf=gg.f
bED.wxXCkey=3
xGD(oHD,oHD,bED,gg)
gg.f=cur_globalf
}
else _w(oFD,x[0],1,3849)
_(aBD,eDD)
return aBD
}
o8C.wxXCkey=2
_2z(z,106,c9C,e,s,gg,o8C,'item','index','{{index}}')
}
oVC.wxXCkey=1
_(oHC,cUC)
_(oJ,oHC)
}
var fID=_v()
_(cI,fID)
var cJD=_oz(z,119,e,s,gg)
var hKD=_gd(x[0],cJD,e_,d_)
if(hKD){
var oLD=_1z(z,118,e,s,gg) || {}
var cur_globalf=gg.f
fID.wxXCkey=3
hKD(oLD,oLD,fID,gg)
gg.f=cur_globalf
}
else _w(cJD,x[0],1,3943)
var cMD=_mz(z,'view',['class',120,'data-view_bid',1,'data-view_lab',2],[],e,s,gg)
var oND=_n('view')
var lOD=_n('text')
_rz(z,lOD,'class',123,e,s,gg)
var aPD=_oz(z,124,e,s,gg)
_(lOD,aPD)
_(oND,lOD)
var tQD=_n('text')
_rz(z,tQD,'class',125,e,s,gg)
var eRD=_oz(z,126,e,s,gg)
_(tQD,eRD)
_(oND,tQD)
_(cMD,oND)
var bSD=_mz(z,'view',['bindtap',127,'class',1,'data-val_bid',2,'data-val_lab',3],[],e,s,gg)
var oTD=_mz(z,'image',['mode',131,'src',1],[],e,s,gg)
_(bSD,oTD)
_(cMD,bSD)
_(cI,cMD)
var xUD=_mz(z,'view',['class',133,'data-view_bid',1,'data-view_lab',2],[],e,s,gg)
var oVD=_n('view')
var fWD=_n('view')
_rz(z,fWD,'class',136,e,s,gg)
var cXD=_n('text')
_rz(z,cXD,'class',137,e,s,gg)
var hYD=_oz(z,138,e,s,gg)
_(cXD,hYD)
_(fWD,cXD)
var oZD=_mz(z,'text',['bindtap',139,'class',1,'data-mobile',2,'data-val_bid',3,'data-val_lab',4],[],e,s,gg)
var c1D=_oz(z,144,e,s,gg)
_(oZD,c1D)
_(fWD,oZD)
_(oVD,fWD)
var o2D=_n('text')
_rz(z,o2D,'class',145,e,s,gg)
var l3D=_oz(z,146,e,s,gg)
_(o2D,l3D)
_(oVD,o2D)
_(xUD,oVD)
_(cI,xUD)
var lK=_v()
_(cI,lK)
if(_oz(z,147,e,s,gg)){lK.wxVkey=1
var a4D=_n('view')
_rz(z,a4D,'class',148,e,s,gg)
var t5D=_n('view')
_rz(z,t5D,'class',149,e,s,gg)
var e6D=_mz(z,'image',['class',150,'mode',1,'src',2],[],e,s,gg)
_(t5D,e6D)
var b7D=_n('view')
_rz(z,b7D,'class',153,e,s,gg)
var o8D=_n('rich-text')
_rz(z,o8D,'nodes',154,e,s,gg)
_(b7D,o8D)
var x9D=_n('view')
_rz(z,x9D,'class',155,e,s,gg)
var o0D=_oz(z,156,e,s,gg)
_(x9D,o0D)
_(b7D,x9D)
_(t5D,b7D)
var fAE=_mz(z,'view',['bindtap',157,'class',1],[],e,s,gg)
var cBE=_oz(z,159,e,s,gg)
_(fAE,cBE)
_(t5D,fAE)
var hCE=_mz(z,'view',['bindtap',160,'class',1],[],e,s,gg)
_(t5D,hCE)
_(a4D,t5D)
_(lK,a4D)
}
var aL=_v()
_(cI,aL)
if(_oz(z,162,e,s,gg)){aL.wxVkey=1
var oDE=_mz(z,'view',['capture-bind:tap',163,'data-val_bid',1],[],e,s,gg)
var cEE=_n('button')
_rz(z,cEE,'openType',165,e,s,gg)
var oFE=_mz(z,'image',['class',166,'src',1],[],e,s,gg)
_(cEE,oFE)
_(oDE,cEE)
_(aL,oDE)
}
var tM=_v()
_(cI,tM)
if(_oz(z,168,e,s,gg)){tM.wxVkey=1
var lGE=_mz(z,'view',['catchtouchmove',169,'class',1],[],e,s,gg)
var aHE=_n('view')
_rz(z,aHE,'class',171,e,s,gg)
_(lGE,aHE)
var tIE=_n('view')
_rz(z,tIE,'class',172,e,s,gg)
var eJE=_mz(z,'form',['reportSubmit',-1,'bindsubmit',173],[],e,s,gg)
var bKE=_mz(z,'button',['bindtap',174,'class',1,'data-val_bid',2,'formType',3],[],e,s,gg)
var oLE=_mz(z,'image',['class',178,'src',1],[],e,s,gg)
_(bKE,oLE)
_(eJE,bKE)
_(tIE,eJE)
var xME=_n('view')
_rz(z,xME,'class',180,e,s,gg)
var oNE=_mz(z,'image',['class',181,'src',1],[],e,s,gg)
_(xME,oNE)
var fOE=_mz(z,'image',['class',183,'src',1],[],e,s,gg)
_(xME,fOE)
var cPE=_n('text')
_rz(z,cPE,'class',185,e,s,gg)
var hQE=_oz(z,186,e,s,gg)
_(cPE,hQE)
_(xME,cPE)
var oRE=_mz(z,'image',['class',187,'src',1],[],e,s,gg)
_(xME,oRE)
var cSE=_mz(z,'image',['class',189,'mode',1,'src',2],[],e,s,gg)
_(xME,cSE)
var oTE=_mz(z,'form',['reportSubmit',-1,'bindsubmit',192],[],e,s,gg)
var lUE=_mz(z,'button',['bindtap',193,'class',1,'data-val_bid',2,'data-val_lab',3,'formType',4,'hoverClass',5],[],e,s,gg)
var aVE=_oz(z,199,e,s,gg)
_(lUE,aVE)
_(oTE,lUE)
_(xME,oTE)
_(tIE,xME)
_(lGE,tIE)
_(tM,lGE)
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(oD,cI)
}
var fE=_v()
_(r,fE)
if(_oz(z,200,e,s,gg)){fE.wxVkey=1
var tWE=_n('view')
_rz(z,tWE,'class',201,e,s,gg)
var eXE=_n('view')
_rz(z,eXE,'class',202,e,s,gg)
var bYE=_mz(z,'image',['class',203,'src',1],[],e,s,gg)
_(eXE,bYE)
var oZE=_n('text')
_rz(z,oZE,'class',205,e,s,gg)
var x1E=_oz(z,206,e,s,gg)
_(oZE,x1E)
_(eXE,oZE)
var o2E=_mz(z,'button',['bindtap',207,'class',1],[],e,s,gg)
var f3E=_oz(z,209,e,s,gg)
_(o2E,f3E)
_(eXE,o2E)
_(tWE,eXE)
_(fE,tWE)
}
var cF=_v()
_(r,cF)
if(_oz(z,210,e,s,gg)){cF.wxVkey=1
var c4E=_n('view')
_rz(z,c4E,'class',211,e,s,gg)
var h5E=_n('view')
_rz(z,h5E,'class',212,e,s,gg)
var o6E=_mz(z,'image',['class',213,'src',1],[],e,s,gg)
_(h5E,o6E)
var c7E=_n('text')
_rz(z,c7E,'class',215,e,s,gg)
var o8E=_oz(z,216,e,s,gg)
_(c7E,o8E)
_(h5E,c7E)
var l9E=_mz(z,'view',['bindtap',217,'class',1],[],e,s,gg)
var a0E=_oz(z,219,e,s,gg)
_(l9E,a0E)
_(h5E,l9E)
_(c4E,h5E)
_(cF,c4E)
}
var hG=_v()
_(r,hG)
if(_oz(z,220,e,s,gg)){hG.wxVkey=1
var tAF=_mz(z,'view',['bindtap',221,'catchtouchmove',1,'class',2,'data-val_bid',3],[],e,s,gg)
var eBF=_mz(z,'view',['catchtap',225,'class',1],[],e,s,gg)
var bCF=_n('view')
_rz(z,bCF,'class',227,e,s,gg)
var oDF=_mz(z,'image',['class',228,'mode',1,'src',2],[],e,s,gg)
_(bCF,oDF)
_(eBF,bCF)
var xEF=_n('view')
_rz(z,xEF,'class',231,e,s,gg)
var oFF=_n('view')
_rz(z,oFF,'class',232,e,s,gg)
var cHF=_n('view')
_rz(z,cHF,'class',233,e,s,gg)
var hIF=_mz(z,'image',['class',234,'src',1],[],e,s,gg)
_(cHF,hIF)
_(oFF,cHF)
var oJF=_n('view')
_rz(z,oJF,'class',236,e,s,gg)
var cKF=_oz(z,237,e,s,gg)
_(oJF,cKF)
_(oFF,oJF)
var oLF=_n('view')
_rz(z,oLF,'class',238,e,s,gg)
var lMF=_oz(z,239,e,s,gg)
_(oLF,lMF)
_(oFF,oLF)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,240,e,s,gg)){fGF.wxVkey=1
var aNF=_mz(z,'view',['bindtap',241,'class',1],[],e,s,gg)
var tOF=_v()
_(aNF,tOF)
if(_oz(z,243,e,s,gg)){tOF.wxVkey=1
var ePF=_mz(z,'image',['class',244,'src',1],[],e,s,gg)
_(tOF,ePF)
}
else{tOF.wxVkey=2
var bQF=_mz(z,'image',['class',246,'data-val_bid',1,'src',2],[],e,s,gg)
_(tOF,bQF)
}
tOF.wxXCkey=1
_(fGF,aNF)
}
fGF.wxXCkey=1
_(xEF,oFF)
var oRF=_n('view')
_rz(z,oRF,'class',249,e,s,gg)
var xSF=_n('text')
_rz(z,xSF,'class',250,e,s,gg)
var oTF=_oz(z,251,e,s,gg)
_(xSF,oTF)
_(oRF,xSF)
_(xEF,oRF)
var fUF=_n('view')
_rz(z,fUF,'class',252,e,s,gg)
var cVF=_mz(z,'view',['bindtap',253,'class',1,'data-val_bid',2],[],e,s,gg)
var hWF=_n('text')
_rz(z,hWF,'class',256,e,s,gg)
var oXF=_oz(z,257,e,s,gg)
_(hWF,oXF)
_(cVF,hWF)
_(fUF,cVF)
_(xEF,fUF)
_(eBF,xEF)
_(tAF,eBF)
var cYF=_n('view')
_rz(z,cYF,'class',258,e,s,gg)
var oZF=_mz(z,'image',['class',259,'src',1],[],e,s,gg)
_(cYF,oZF)
_(tAF,cYF)
_(hG,tAF)
}
var oH=_v()
_(r,oH)
if(_oz(z,261,e,s,gg)){oH.wxVkey=1
var l1F=_mz(z,'yoda-slider',['bind:sliderEvent',262,'id',1,'title',2],[],e,s,gg)
_(oH,l1F)
}
_ic(x[3],e_,x[0],e,s,r,gg);
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
oH.wxXCkey=3
oB.pop()
oB.pop()
xC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx32_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx32_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketShare/index.wxml'] = [$gwx32_XC_0, './pages/ticketShare/index.wxml'];else __wxAppCode__['pages/ticketShare/index.wxml'] = $gwx32_XC_0( './pages/ticketShare/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/ticketShare/index.wxss'] = setCssToHead([".",[1],"deal-container{position:relative}\n.",[1],"deal{margin-left:",[0,30],";padding:",[0,30]," ",[0,30]," ",[0,30]," 0}\n.",[1],"deal .",[1],"deal-img{float:left;height:",[0,190],";position:relative;width:",[0,190],"}\n.",[1],"deal .",[1],"deal-img\x3ewx-image{display:block;height:",[0,190],";width:",[0,190],"}\n.",[1],"deal .",[1],"deal-img-rec{float:left;height:",[0,190],";position:relative;width:",[0,130],"}\n.",[1],"deal .",[1],"deal-img-rec wx-image{display:block;height:",[0,190],";width:",[0,130],"}\n.",[1],"deal .",[1],"card-tag{background-color:#f03d37;border-bottom-right-radius:",[0,4],";color:#fff;font-size:",[0,20],";left:0;padding:",[0,6],";position:absolute;top:0}\n.",[1],"deal .",[1],"card-tag.",[1],"new{background-color:#21c1ae}\n.",[1],"deal .",[1],"card-img-area{background:url(https://p1.meituan.net/scarlett/0db14b17d0585a2506ac2c5e8326abe69819.png)no-repeat;background-size:contain;height:",[0,40],";left:",[0,-8],";position:absolute;top:",[0,8],";width:",[0,96],"}\n.",[1],"deal .",[1],"words .",[1],"title,.",[1],"deal .",[1],"words-list .",[1],"title{-webkit-box-orient:vertical;-webkit-line-clamp:5;display:-webkit-box;-webkit-flex-grow:1;flex-grow:1;-webkit-flex-shrink:0;flex-shrink:0;line-height:",[0,40],";overflow:hidden;text-overflow:ellipsis}\n.",[1],"deal .",[1],"words .",[1],"title .",[1],"content,.",[1],"deal .",[1],"words-list .",[1],"title .",[1],"content{color:#333;display:inline;font-size:",[0,30],";font-weight:400}\n.",[1],"deal .",[1],"words .",[1],"title .",[1],"tag,.",[1],"deal .",[1],"words-list .",[1],"title .",[1],"tag{background-color:#f90;border-radius:",[0,4],";color:#fff;display:inline-block;font-size:",[0,20],";line-height:",[0,30],";margin-right:",[0,14],";padding:0 ",[0,9],";position:relative;text-align:center;top:",[0,-3],"}\n.",[1],"deal .",[1],"words .",[1],"title .",[1],"new,.",[1],"deal .",[1],"words-list .",[1],"title .",[1],"new{background-color:#f90}\n.",[1],"deal .",[1],"words .",[1],"valid-time,.",[1],"deal .",[1],"words-list .",[1],"valid-time{color:#999;font-size:",[0,24],"}\n.",[1],"deal .",[1],"words .",[1],"price,.",[1],"deal .",[1],"words-list .",[1],"price{color:#0ac1ae;display:inline-block;font-size:",[0,34],";margin-top:",[0,14],"}\n.",[1],"deal .",[1],"words .",[1],"price wx-text,.",[1],"deal .",[1],"words-list .",[1],"price wx-text{display:inline}\n.",[1],"deal .",[1],"words .",[1],"price-now::after,.",[1],"deal .",[1],"words-list .",[1],"price-now::after{content:\x22元\x22;font-size:",[0,22],"}\n.",[1],"deal .",[1],"words .",[1],"price-value,.",[1],"deal .",[1],"words-list .",[1],"price-value{color:#999;font-size:",[0,24],";margin-left:",[0,10],";text-decoration:line-through}\n.",[1],"deal .",[1],"words .",[1],"price-value::after,.",[1],"deal .",[1],"words-list .",[1],"price-value::after{content:\x22元\x22}\n.",[1],"deal .",[1],"words .",[1],"discount-card-tag,.",[1],"deal .",[1],"words-list .",[1],"discount-card-tag{border:",[0,1]," solid #f90;border-radius:",[0,4],";font-size:",[0,20],"}\n.",[1],"deal .",[1],"words .",[1],"discount-card-text,.",[1],"deal .",[1],"words-list .",[1],"discount-card-text{background-color:#f90;color:#fff;display:inline-block;padding:",[0,2]," ",[0,4],"}\n.",[1],"deal .",[1],"words .",[1],"discount-card-price,.",[1],"deal .",[1],"words-list .",[1],"discount-card-price{color:#f90;display:inline-block;padding:",[0,2]," ",[0,4],"}\n.",[1],"deal .",[1],"words .",[1],"discount-card-price::before,.",[1],"deal .",[1],"words-list .",[1],"discount-card-price::before{content:\x22￥\x22}\n.",[1],"deal .",[1],"words .",[1],"cur-number,.",[1],"deal .",[1],"words-list .",[1],"cur-number{color:#999;-webkit-flex-grow:1;flex-grow:1;font-size:",[0,24],";text-align:left}\n.",[1],"deal .",[1],"words .",[1],"price-block,.",[1],"deal .",[1],"words .",[1],"price-container,.",[1],"deal .",[1],"words-list .",[1],"price-block,.",[1],"deal .",[1],"words-list .",[1],"price-container{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;-webkit-flex-flow:row nowrap;flex-flow:row nowrap;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"deal .",[1],"words .",[1],"price-container,.",[1],"deal .",[1],"words-list .",[1],"price-container{position:relative}\n.",[1],"deal .",[1],"words .",[1],"promotion-logo,.",[1],"deal .",[1],"words-list .",[1],"promotion-logo{border:1px solid #f90;border-radius:",[0,6],";color:#f90;font-size:",[0,20],";margin-right:",[0,8],";padding:",[0,2]," ",[0,6],"}\n.",[1],"deal .",[1],"words .",[1],"promotion-price,.",[1],"deal .",[1],"words-list .",[1],"promotion-price{color:#f03d37;font-size:",[0,38],";margin-right:",[0,10],";position:relative;top:",[0,6],"}\n.",[1],"deal .",[1],"words .",[1],"promotion-price .",[1],"price-icon,.",[1],"deal .",[1],"words-list .",[1],"promotion-price .",[1],"price-icon{font-size:",[0,28],"}\n.",[1],"deal .",[1],"words .",[1],"promotion-tag,.",[1],"deal .",[1],"words-list .",[1],"promotion-tag{border:",[0,1]," solid #f90;border-radius:",[0,4],";color:#f90;font-size:",[0,20],";height:",[0,30],";line-height:",[0,30],";margin-left:",[0,14],";width:",[0,99],"}\n.",[1],"deal .",[1],"words .",[1],"discount-card,.",[1],"deal .",[1],"words-list .",[1],"discount-card{margin-right:",[0,8],"}\n.",[1],"deal .",[1],"words .",[1],"discount-card-name,.",[1],"deal .",[1],"words .",[1],"discount-card-value,.",[1],"deal .",[1],"words-list .",[1],"discount-card-name,.",[1],"deal .",[1],"words-list .",[1],"discount-card-value{border:",[0,1]," solid #f90;color:#f90;font-size:",[0,20],";padding:",[0,2]," ",[0,6],"}\n.",[1],"deal .",[1],"words .",[1],"discount-card-name,.",[1],"deal .",[1],"words-list .",[1],"discount-card-name{background:#f90;border-bottom-left-radius:",[0,6],";border-top-left-radius:",[0,6],";color:#fff}\n.",[1],"deal .",[1],"words .",[1],"discount-card-value,.",[1],"deal .",[1],"words-list .",[1],"discount-card-value{background:#fff;border-bottom-right-radius:",[0,6],";border-top:",[0,1]," solid #f90;border-top-right-radius:",[0,6],";color:#f90}\n.",[1],"deal .",[1],"words .",[1],"origin-price,.",[1],"deal .",[1],"words-list .",[1],"origin-price{color:#999;font-size:",[0,26],";text-decoration:line-through}\n.",[1],"deal .",[1],"words .",[1],"value,.",[1],"deal .",[1],"words-list .",[1],"value{display:inline-block;margin-left:",[0,10],";margin-top:",[0,10],"}\n.",[1],"deal .",[1],"words{margin-left:",[0,210],";margin-top:",[0,4],";min-height:",[0,185],"}\n.",[1],"deal .",[1],"words-rec{margin-left:",[0,160],"}\n.",[1],"deal .",[1],"words-list{float:left;margin-left:",[0,24],";margin-top:",[0,4],";max-width:",[0,369],";min-height:",[0,185],";min-width:",[0,369],"}\n.",[1],"deal .",[1],"opt-area{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;float:right;min-height:",[0,185],";padding-left:",[0,24],";width:",[0,85],"}\n.",[1],"deal .",[1],"opt-area .",[1],"buy-btn{background-color:#fff;border:1px solid #f03d37;border-radius:",[0,6],";color:#f03d37;font-size:",[0,24],";margin-top:",[0,10],";padding:",[0,10]," ",[0,14],"}\n.",[1],"deal .",[1],"opt-area .",[1],"buy-btn.",[1],"buy-btn-limit{border:1px solid #f90;color:#f90}\n.",[1],"deal-list{background-color:#fff;margin-bottom:",[0,20],"}\n.",[1],"deal-list::after,.",[1],"deal-list::before{background-color:#f5f5f5;border-bottom:",[0,1]," solid #d8d8d8;border-top:",[0,1]," solid #d8d8d8;content:\x22\x22;display:block}\n.",[1],"deal-list::before{border-top:none}\n.",[1],"deal-list::after{border-bottom:none;margin-top:",[0,-1],"}\n.",[1],"deal-list .",[1],"snack-package{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-flow:column nowrap;flex-flow:column nowrap;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,30],"}\n.",[1],"deal-list .",[1],"snack-package .",[1],"snack-title{color:#333;font-size:",[0,32],";font-weight:700}\n.",[1],"deal-list .",[1],"snack-package .",[1],"snack-activity{-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,24],";width:100%}\n.",[1],"deal-list .",[1],"snack-package .",[1],"snack-activity,.",[1],"deal-list .",[1],"snack-package .",[1],"snack-activity .",[1],"snack-text{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-flow:row nowrap;flex-flow:row nowrap}\n.",[1],"deal-list .",[1],"snack-package .",[1],"snack-activity .",[1],"snack-text{-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"deal-list .",[1],"snack-package .",[1],"snack-activity .",[1],"snack-text .",[1],"snack-icon{background:#5cb7e3;border-radius:",[0,4],";color:#fff;font-size:",[0,20],";height:",[0,30],";line-height:",[0,30],";margin-right:",[0,22],";text-align:center;width:",[0,74],"}\n.",[1],"deal-list .",[1],"snack-package .",[1],"snack-activity .",[1],"snack-text .",[1],"snack-desc{color:#5cb7e3;font-size:",[0,26],";height:",[0,30],";line-height:",[0,30],";max-width:",[0,595],";overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"deal-list .",[1],"snack-package .",[1],"snack-activity wx-image{height:",[0,20],";width:",[0,10],"}\n.",[1],"deal-list .",[1],"snack-package-default{-webkit-align-items:center;align-items:center;-webkit-flex-flow:row nowrap;flex-flow:row nowrap}\n.",[1],"deal-list .",[1],"snack-package-default .",[1],"snack-content .",[1],"snack-desc{color:#999;font-size:",[0,24],";margin-right:",[0,14],";vertical-align:middle}\n.",[1],"deal-list .",[1],"snack-package-default .",[1],"snack-content .",[1],"snack-desc-right{text-align:right}\n.",[1],"deal-list .",[1],"snack-package-default .",[1],"snack-content wx-image{height:",[0,39],";vertical-align:middle;width:",[0,31],"}\n.",[1],"deal-list .",[1],"snack-area{border-radius:",[0,24],";border-top:",[0,1]," solid #e6e6e6}\n.",[1],"deal-list .",[1],"snack-area .",[1],"snack-area-header{background:#fff;border-radius:",[0,24],";box-sizing:border-box;color:#333;font-size:",[0,28],";font-weight:400;height:",[0,80],";line-height:",[0,80],";padding:0 ",[0,30],";width:100%}\n.",[1],"deal-list .",[1],"snack-area .",[1],"deal-container{border-bottom:",[0,1]," solid #d8d8d8;margin-left:",[0,30],";padding:",[0,30]," ",[0,30]," ",[0,30]," 0}\n.",[1],"deal-list .",[1],"snack-area .",[1],"deal-container .",[1],"deal{margin-left:",[0,0],";padding:0}\n.",[1],"deal-list .",[1],"snack-area .",[1],"deal-container:first-of-type{padding-top:",[0,0],"}\n.",[1],"deal-list .",[1],"snack-area .",[1],"deal-container:last-of-type{border-bottom:none}\n.",[1],"deal-list .",[1],"snack-area .",[1],"deal0{padding-top:",[0,0],"}\n.",[1],"deal-list .",[1],"snack-area .",[1],"show-all-deals{border-top:",[0,1]," solid #d8d8d8;color:#f03d37;font-size:",[0,28],";font-weight:700;height:",[0,90],";line-height:",[0,90],";margin-left:",[0,30],";padding:0;text-align:center;vertical-align:middle}\n.",[1],"deal-list .",[1],"snack-area .",[1],"show-all-deals-icon{height:",[0,12],";margin-left:",[0,14],";vertical-align:middle;width:",[0,24],"}\n.",[1],"deal-list .",[1],"special-snack-area{border-top:",[0,0],"}\n.",[1],"deal-list .",[1],"show-all-deal-list{color:#f03d37;font-size:",[0,30],";padding:",[0,24]," 0;text-align:center}\n.",[1],"list-before-none::after,.",[1],"list-before-none::before{display:none}\n.",[1],"snack-area-top{border-top:0!important}\n.",[1],"snack-area-top .",[1],"deal-container{background:#fff9ee;border-bottom:1px solid #fff9be!important;border-top:1px solid #ffeebf;margin-left:",[0,0],"!important;padding-left:",[0,30],"!important;padding-top:",[0,30],"!important;position:relative}\n.",[1],"special-top-area{position:absolute;right:0;top:0}\n.",[1],"special-top-area,.",[1],"special-top-area .",[1],"right-img{height:",[0,84],";width:",[0,84],"}\n.",[1],"group-item{background:#faf9f9;border:",[0,2]," solid #faf9f9;border-radius:",[0,8],";display:inline-block;margin-top:",[0,10],";padding:",[0,20],";position:relative;width:",[0,306],"}\n.",[1],"group-item .",[1],"group-item-title{color:#333;font-size:",[0,30],";font-weight:700;line-height:",[0,42],";margin-bottom:",[0,6],"}\n.",[1],"group-item .",[1],"group-item-desc{color:#666;font-size:",[0,24],";line-height:",[0,33],"}\n.",[1],"group-item .",[1],"group-item-price{color:#f03d37;float:right;font-size:",[0,30],"}\n.",[1],"group-item .",[1],"group-item-checked{bottom:0;height:",[0,38],";position:absolute;right:0;width:",[0,38],"}\n.",[1],"group-item-chosen{border-color:#f03d37}\n.",[1],"cinema-channel-banner wx-image{display:block;height:",[0,80],";width:100%}\n.",[1],"ad-banner{height:",[0,175],";width:",[0,750],"}\n.",[1],"ad-icon{bottom:",[0,12],";height:",[0,24],";left:",[0,12],";position:absolute;width:",[0,48],"}\n.",[1],"home-banner{height:",[0,166],";margin:0 ",[0,24],";-webkit-transform:translateY(0);transform:translateY(0)}\n.",[1],"home-banner,.",[1],"order-banner{border-radius:",[0,20],";overflow:hidden}\n.",[1],"order-banner{height:",[0,164],";width:",[0,702],"}\n.",[1],"clear-button-style{background-color:initial!important;border-radius:0;height:100%;padding:0}\n.",[1],"clear-button-style::after{border:none}\n.",[1],"active-button-style,.",[1],"clear-button-style:hover{background-color:initial!important}\n.",[1],"clear-button-radius-style{border-radius:",[0,20],"}\n.",[1],"red{color:#ef4238}\n.",[1],"out-container{padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"phone-title-content{display:-webkit-flex;display:flex}\n.",[1],"phone,.",[1],"phone-title-title{white-space:nowrap}\n.",[1],"phone{color:#ef4238;display:-webkit-flex;display:flex;-webkit-justify-content:flex-end;justify-content:flex-end;width:100%}\n.",[1],"gray-light{color:#999}\nwx-text{display:block;line-height:1.5}\nbody{color:#000;font-family:-apple-system-font,Helvetica Neue,sans-serif;font-size:",[0,28],";height:100%;padding:",[0,1]," 0;position:relative}\n.",[1],"order-tip{background:#fef3d9;color:#f90;font-size:",[0,26],";padding:",[0,14]," 0;text-align:center}\n.",[1],"panel{padding:0 ",[0,30],"}\n.",[1],"panel .",[1],"map{-webkit-flex:0 0 auto;flex:0 0 auto;margin-left:",[0,10],";margin-right:",[0,-30],"}\n.",[1],"btn-container{margin:",[0,30],"}\n.",[1],"cinema-name-top{background-color:#fff;border:1px solid #d8d8d8;border-bottom-color:#e6e6e6;border-top-left-radius:8px;border-top-right-radius:8px;color:#666;font-size:",[0,30],";margin:",[0,25]," ",[0,25]," 0;padding:",[0,20]," ",[0,30],"}\n.",[1],"cinema-name-top .",[1],"arrow{-webkit-align-self:center;align-self:center;-webkit-flex:0 0 auto;flex:0 0 auto}\n.",[1],"code-list{background-color:#f7f7f7;border-radius:6px;box-sizing:border-box;font-size:",[0,28],";margin-bottom:",[0,30],";margin-left:10%;padding:",[0,20],";position:relative;width:80%}\n.",[1],"two-columns{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"show-panel{border:none;border-bottom-left-radius:8px;border-bottom-right-radius:8px;margin:0 ",[0,25]," ",[0,25],";padding:0;position:relative}\n.",[1],"show-panel .",[1],"show{border-left:1px solid #d8d8d8;border-right:1px solid #d8d8d8;border-top:none;padding:",[0,24]," ",[0,30],";position:relative}\n.",[1],"show-panel .",[1],"show .",[1],"movie-name-container{-webkit-align-self:center;align-self:center;display:-webkit-flex;display:flex;margin-bottom:",[0,10],";vertical-align:middle}\n.",[1],"show-panel .",[1],"show .",[1],"movie-name-container .",[1],"movie-name{font-size:",[0,35],"}\n.",[1],"show-panel .",[1],"show .",[1],"movie-name-container .",[1],"migrate-label{-webkit-align-items:center;align-items:center;-webkit-align-self:center;align-self:center;background:#52b0eb;border-radius:2px;color:#fff;display:-webkit-flex;display:flex;font-size:",[0,20],";height:",[0,22],";margin-left:10px;padding:",[0,4]," ",[0,8],";text-align:center}\n.",[1],"show-panel .",[1],"show-content{width:",[0,590],"}\n.",[1],"show-panel .",[1],"show-info,.",[1],"show-panel .",[1],"show-time{color:#f34d41;display:inline-block!important}\n.",[1],"show-panel .",[1],"show .",[1],"seats .",[1],"seats-text{display:inline-block;margin-right:",[0,20],"}\n.",[1],"show-panel .",[1],"take-ticket-info{height:",[0,36],";overflow:hidden;position:relative;width:100%}\n.",[1],"show-panel .",[1],"take-ticket-info .",[1],"take-text{background-color:#fff;color:#8bb7ce;font-family:PingFangSC-Regular;font-size:",[0,24],";height:",[0,33],";left:50%;line-height:",[0,33],";padding:0 ",[0,12],";position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);white-space:nowrap;z-index:100}\n.",[1],"show-panel .",[1],"take-ticket-info .",[1],"take-line{border-bottom:",[0,1]," dashed #d8d8d8;border-top:",[0,1]," dashed #d8d8d8;height:0;left:",[0,28],";position:absolute;top:",[0,17],";width:",[0,644],"}\n.",[1],"show-panel .",[1],"take-ticket-info .",[1],"left-circle,.",[1],"show-panel .",[1],"take-ticket-info .",[1],"right-circle{background-color:#f5f5f5;border-radius:50%;box-sizing:border-box;height:",[0,36],";position:absolute;-webkit-transform:rotate(-45deg);transform:rotate(-45deg);width:",[0,36],"}\n.",[1],"show-panel .",[1],"take-ticket-info .",[1],"left-circle{border-color:transparent #d8d8d8 #d8d8d8 transparent;border-style:dashed solid solid dashed;border-width:1px;left:",[0,-18],"}\n.",[1],"show-panel .",[1],"take-ticket-info .",[1],"right-circle{border-color:#d8d8d8 transparent transparent #d8d8d8;border-style:solid dashed dashed solid;border-width:1px;right:",[0,-18],"}\n.",[1],"show-panel .",[1],"order-info{border:1px solid #d8d8d8;border-bottom-left-radius:8px;border-bottom-right-radius:8px;border-top:none;font-size:",[0,34],";min-height:",[0,20],";padding:",[0,30]," ",[0,30]," ",[0,24],";position:relative}\n.",[1],"show-panel .",[1],"order-info .",[1],"key{color:#666}\n.",[1],"show-panel .",[1],"order-info .",[1],"key::after{content:\x22：\x22}\n.",[1],"show-panel .",[1],"order-info .",[1],"qrcode{border:",[0,1]," solid #ebebeb;border-radius:",[0,4],";display:block;height:",[0,400],";margin:",[0,10]," auto 0;overflow:hidden;width:",[0,400],"}\n.",[1],"show-panel .",[1],"order-info .",[1],"qrcode .",[1],"qrcode-img{height:",[0,500],";margin:",[0,-50],";width:",[0,500],"}\n.",[1],"show-panel .",[1],"order-info .",[1],"stamp{height:",[0,112],";position:absolute;right:0;top:",[0,-96],";width:",[0,112],";z-index:1}\n.",[1],"show-panel .",[1],"order-info.",[1],"filter-gray,.",[1],"show-panel .",[1],"order-info.",[1],"filter-gray .",[1],"key{color:#999}\n.",[1],"show-panel .",[1],"order-info.",[1],"filter-gray .",[1],"qrcode{opacity:.4}\n.",[1],"order-panel{height:",[0,160],"}\n.",[1],"cinema-panel,.",[1],"service-panel{height:",[0,145],"}\n.",[1],"button{border:1px solid #ef4238;border-radius:",[0,6],";color:#ef4238;font-size:",[0,24],";line-height:",[0,50],";margin:",[0,10]," 0;padding:0 ",[0,17],";text-align:center;white-space:nowrap}\n.",[1],"button-noborder{border:none;color:#999}\n.",[1],"button-migrate{border:1px solid #52b0eb;color:#52b0eb}\n.",[1],"button-box{-webkit-flex-shrink:0;flex-shrink:0;margin:auto}\n.",[1],"button-disabled{border:1px solid #999;color:#999}\n.",[1],"modal{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.7);border-radius:0;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center;left:0;padding:0;position:fixed;top:0;width:100%;z-index:900}\n.",[1],"modal-container{background:#fff;border-radius:4px;margin:auto ",[0,55],";width:",[0,640],"}\n.",[1],"modal-body{margin:",[0,40]," ",[0,30],"}\n.",[1],"modal-body .",[1],"content{display:-webkit-flex;display:flex;margin:",[0,40]," 0}\n.",[1],"modal-body .",[1],"content .",[1],"icon{height:55px;width:55px}\n.",[1],"modal-body .",[1],"content .",[1],"text{color:#999;font-size:",[0,26],";margin:auto 0;padding-left:",[0,25],";vertical-align:middle}\n.",[1],"modal-body .",[1],"tips{color:#999;font-size:",[0,22],";margin:",[0,40]," 0}\n.",[1],"modal-title{font-size:",[0,32],";line-height:",[0,90],";position:relative;text-align:center}\n.",[1],"modal-title .",[1],"close{content:\x22x\x22;line-height:",[0,90],";position:absolute;right:",[0,20],";top:0;width:10px}\n.",[1],"hide{display:none}\n@-webkit-keyframes ticket-show{0%{top:",[0,-80],"}\n100%{top:",[0,20],"}\n}@keyframes ticket-show{0%{top:",[0,-80],"}\n100%{top:",[0,20],"}\n}.",[1],"order-result{padding:",[0,40]," ",[0,31],";text-align:center}\n.",[1],"order-result .",[1],"ticket-state{position:relative}\n.",[1],"order-result .",[1],"ticket-state-icon{height:",[0,220],";width:",[0,220],"}\n.",[1],"order-result-title{color:#000;font-size:",[0,40],";margin:",[0,28]," 0 ",[0,22],"}\n.",[1],"order-result-help{color:#666;font-size:",[0,28],"}\n.",[1],"order-result-small{text-align:center}\n.",[1],"order-result-small .",[1],"ticket-state{height:",[0,120],";width:",[0,120],"}\n.",[1],"order-result-small-title{color:#000;font-size:",[0,32],";margin:",[0,27]," 0}\n.",[1],"order-result-small-help{color:#999;font-size:",[0,26],"}\n.",[1],"order .",[1],"tips-container{font-size:",[0,24],";line-height:1.5;padding:",[0,22]," 0}\n.",[1],"order .",[1],"tips-container .",[1],"flex{-webkit-align-items:center;align-items:center}\n.",[1],"order .",[1],"tips-container .",[1],"tip{color:#ffb400}\n.",[1],"order .",[1],"tips-container .",[1],"tip-icon{-webkit-flex-shrink:0;flex-shrink:0;height:",[0,24],";margin-right:",[0,10],";width:",[0,24],"}\n.",[1],"order .",[1],"tips-container .",[1],"tip-disabled{color:#999}\n.",[1],"dontmove{height:100%;position:fixed;width:100%}\n.",[1],"share-tips{background-color:rgba(0,0,0,.6);bottom:0;left:0;position:fixed;right:0;top:0;z-index:1000}\n.",[1],"share-tips .",[1],"banner{background-color:#fff;border-radius:",[0,10],";left:0;margin:0 auto;position:absolute;right:0;top:",[0,58],";width:",[0,690],"}\n.",[1],"share-tips .",[1],"banner .",[1],"banner-img{border-radius:",[0,10]," ",[0,10]," 0 0;height:",[0,390],";margin-bottom:",[0,30],";width:100%}\n.",[1],"share-tips .",[1],"banner .",[1],"show-text-btn{background-color:#f90;border-radius:",[0,10],";color:#fff;font-size:",[0,36],";line-height:",[0,90],";margin:0 ",[0,130]," ",[0,25],";text-align:center;width:",[0,430],"}\n.",[1],"share-tips .",[1],"banner wx-view wx-text{color:#999;font-size:",[0,28],";height:",[0,40],";text-align:center}\n.",[1],"share-tips .",[1],"banner .",[1],"tips-text{margin-bottom:",[0,72],"}\n.",[1],"share-tips .",[1],"banner .",[1],"close{bottom:",[0,-138],";height:",[0,78],";left:0;margin:auto;position:absolute;right:0;width:",[0,78],"}\n.",[1],"error-page .",[1],"redirect{border:1px solid #ef4238;border-radius:",[0,6],";color:#ef4238;font-size:",[0,32],";margin-top:",[0,15],";padding:",[0,5]," ",[0,20],"}\n.",[1],"recommend-snack-modal{background-color:#fff8eb;bottom:0;color:#fa5939;height:",[0,224],";position:fixed;width:100%}\n.",[1],"recommend-snack-modal\x3e.",[1],"recommend-snack-modal-view{margin:",[0,24],"}\n.",[1],"recommend-snack-modal wx-text{display:inline}\n.",[1],"recommend-snack-modal .",[1],"recommend-snack-modal-image{-webkit-flex:0 0 auto;flex:0 0 auto;height:",[0,176],";width:",[0,131],"}\n.",[1],"recommend-snack-modal .",[1],"middle-content{-webkit-flex:1 1 auto;flex:1 1 auto;margin-left:",[0,20],";margin-top:",[0,20],"}\n.",[1],"recommend-snack-modal .",[1],"price-text{font-size:",[0,30],"}\n.",[1],"recommend-snack-modal .",[1],"price{font-size:",[0,46],"}\n.",[1],"recommend-snack-modal .",[1],"slogan{background-color:#fda703;border-radius:",[0,8],";color:#fff;display:inline-block;font-size:",[0,24],";margin-top:",[0,10],";padding:",[0,14]," ",[0,15],"}\n.",[1],"recommend-snack-modal .",[1],"buy-btn{-webkit-align-self:flex-end;align-self:flex-end;border:1px solid #fa5939;border-radius:",[0,50],";-webkit-flex:0 0 auto;flex:0 0 auto;font-size:",[0,30],";padding:",[0,16]," ",[0,30],"}\n.",[1],"recommend-snack-modal .",[1],"close{background:url(https://s0.pipi.cn/wxapp/images/close-dark.png)no-repeat;background-size:",[0,24],";height:",[0,24],";width:",[0,24],"}\n@-webkit-keyframes shake{0%,39%{-webkit-transform:rotate(0);transform:rotate(0)}\n45%{-webkit-transform:rotate(10deg);transform:rotate(10deg)}\n55%{-webkit-transform:rotate(-10deg);transform:rotate(-10deg)}\n100%,61%{-webkit-transform:rotate(0);transform:rotate(0)}\n}@keyframes shake{0%,39%{-webkit-transform:rotate(0);transform:rotate(0)}\n45%{-webkit-transform:rotate(10deg);transform:rotate(10deg)}\n55%{-webkit-transform:rotate(-10deg);transform:rotate(-10deg)}\n100%,61%{-webkit-transform:rotate(0);transform:rotate(0)}\n}.",[1],"bonusmodal-container{height:",[0,884],";left:",[0,32],";padding:0;position:absolute;top:",[0,124],";width:",[0,684],"}\n.",[1],"bonusmodal-share-btn,.",[1],"bonusmodal-share-packet-btn{background:0 0!important;padding:0!important}\n.",[1],"bonusmodal-share-packet-btn{height:0;left:0;overflow:visible;position:absolute;top:0;width:0}\n.",[1],"bonusmodal-shade{border:1px dashed transparent;border-radius:",[0,44],";box-sizing:border-box;height:",[0,92],";left:",[0,116],";overflow:hidden;position:absolute;top:",[0,658],";width:",[0,454],"}\n@-webkit-keyframes flashing{0%{left:",[0,-458],"}\n100%{left:",[0,8],"}\n}@keyframes flashing{0%{left:",[0,-458],"}\n100%{left:",[0,8],"}\n}.",[1],"bonusmodal-flashing{-webkit-animation-direction:normal;animation-direction:normal;-webkit-animation-duration:1.2s;animation-duration:1.2s;-webkit-animation-iteration-count:infinite;animation-iteration-count:infinite;-webkit-animation-name:flashing;animation-name:flashing;-webkit-animation-play-state:running;animation-play-state:running;-webkit-animation-timing-function:cubic-bezier(.455,.03,.515,.955);animation-timing-function:cubic-bezier(.455,.03,.515,.955);height:",[0,194],";left:",[0,-458],";position:absolute;top:",[0,-76],";width:",[0,612],"}\n.",[1],"bonusmodal-bg{height:",[0,884],";width:",[0,684],"}\n.",[1],"bonusmodal-avatar{border-radius:",[0,72],";height:",[0,144],";left:",[0,270],";position:absolute;top:",[0,302],";width:",[0,144],";z-index:100}\n.",[1],"bonusmodal-close{height:",[0,36],"!important;position:absolute;right:",[0,76],";top:",[0,64],";width:",[0,36],"!important}\n.",[1],"goods{background-color:#fff;font-family:PingFangSC-Regular;margin:",[0,21]," 0 ",[0,29],"}\n.",[1],"goods-header{display:-webkit-flex;display:flex;height:",[0,88],";-webkit-justify-content:space-between;justify-content:space-between;overflow:hidden;padding:0 ",[0,30],"}\n.",[1],"goods-title{color:#333;font-size:",[0,30],";height:",[0,84],";line-height:",[0,84],"}\n.",[1],"goods-more{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,84],"}\n.",[1],"goods-more-text{color:#999;font-size:",[0,26],"}\n.",[1],"goods-arrow{display:inline-block;height:",[0,25],";margin-left:",[0,8],";width:",[0,16],"}\n.",[1],"goods-list{height:",[0,296],";padding-bottom:",[0,28],";white-space:nowrap}\n.",[1],"goods-item{display:inline-block;margin-left:",[0,30],";width:",[0,200],"}\n.",[1],"goods-img{border:",[0,1]," solid #e6e6e6;box-sizing:border-box;height:",[0,200],";margin-bottom:",[0,16],";width:",[0,200],"}\n.",[1],"goods-name{color:#333;font-size:",[0,26],";height:",[0,37],";line-height:",[0,37],";margin-bottom:",[0,6],";text-align:center}\n.",[1],"goods-info{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start;width:",[0,200],"}\n.",[1],"goods-price{color:#f03d37;font-size:",[0,28],";height:",[0,40],";line-height:",[0,40],"}\n.",[1],"goods-sold{color:#999;font-size:",[0,22],";height:",[0,32],";line-height:",[0,32],";margin-left:",[0,16],"}\n.",[1],"qixi-button{-webkit-align-items:center!important;align-items:center!important;background:0 0!important;border-radius:0!important;display:-webkit-flex!important;display:flex!important;-webkit-justify-content:center!important;justify-content:center!important;padding:0!important;position:static!important}\n.",[1],"deal wx-text{display:inline}\n.",[1],"none-container,.",[1],"none-remind{height:100%;width:100%}\n.",[1],"none-remind{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.",[1],"none-remind .",[1],"node-remind-text{color:#999;font-size:",[0,30],"}\n.",[1],"none-remind .",[1],"none-img{height:",[0,169],";margin-bottom:",[0,27],";width:",[0,170],"}\n.",[1],"none-remind .",[1],"none-remind-button{background-color:#fff!important;color:#f03d37!important;font-size:",[0,30],"!important;height:",[0,70],";line-height:",[0,70],";margin-top:",[0,44],";width:",[0,240],"}\n.",[1],"net-error-img{height:",[0,160],";width:",[0,200],"}\n.",[1],"click-refresh{background-color:#fff;border:",[0,1]," solid #ccc;border-radius:",[0,10],";color:#f03d37;font-size:",[0,30],";height:",[0,80],";line-height:",[0,80],";margin-top:",[0,25],";text-align:center;width:",[0,180],"}\n.",[1],"preview-card-container{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.7);display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;top:0;width:100%;z-index:1000}\n.",[1],"preview-card-container .",[1],"card{height:",[0,974],"}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-container{background-color:#fff}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-container,.",[1],"preview-card-container .",[1],"card .",[1],"card-container .",[1],"card-container-img{border-radius:",[0,16]," ",[0,16]," 0 0;height:",[0,640],";width:",[0,610],"}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-content{background-color:#fff;border-radius:0 0 ",[0,16]," ",[0,16],";height:",[0,334],";width:",[0,610],"}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-content .",[1],"person-info{height:",[0,100],";position:relative}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-content .",[1],"person-info .",[1],"person-info-avatar{left:",[0,30],";position:absolute;top:",[0,30],"}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-content .",[1],"person-info .",[1],"person-info-avatar-img{border-radius:50%;height:",[0,70],";width:",[0,70],"}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-content .",[1],"person-info .",[1],"name{color:#333;font-family:PingFang-SC-Bold;font-size:",[0,28],";left:",[0,113],";line-height:",[0,30],";position:absolute;top:",[0,34],"}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-content .",[1],"person-info .",[1],"time{color:#666;font-family:PingFang-SC-Medium;font-size:",[0,22],";left:",[0,113],";line-height:",[0,24],";position:absolute;top:",[0,75],"}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-content .",[1],"person-info .",[1],"sound{background:#ef4238;border-radius:50%;box-shadow:0 ",[0,8]," ",[0,20]," 0 rgba(239,66,56,.3);height:",[0,70],";position:absolute;right:",[0,30],";top:",[0,30],";width:",[0,70],"}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-content .",[1],"person-info .",[1],"sound-all-img{height:",[0,70],";width:",[0,70],"}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-content .",[1],"card-txt{color:#333;font-family:PingFangSC-Medium;font-size:",[0,28],";letter-spacing:0;padding:",[0,30]," ",[0,30]," ",[0,42],";text-align:justify}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-content .",[1],"card-txt .",[1],"card-txt-text{display:inline-block;height:",[0,40],";max-width:",[0,550],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-content .",[1],"btn-content{height:",[0,80],";width:",[0,610],"}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-content .",[1],"btn-content .",[1],"btn-detail{background:#ef4238;border-radius:",[0,48],";box-shadow:0 ",[0,8]," ",[0,20]," 0 rgba(239,66,56,.3);height:",[0,80],";line-height:",[0,80],";margin:0 auto;text-align:center;width:",[0,550],"}\n.",[1],"preview-card-container .",[1],"card .",[1],"card-content .",[1],"btn-content .",[1],"btn-detail-text{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,32],";line-height:",[0,80],"}\n.",[1],"preview-card-container .",[1],"delete{margin-top:",[0,50],"}\n.",[1],"preview-card-container .",[1],"delete .",[1],"delete-img{height:",[0,60],";width:",[0,60],"}\n.",[1],"ticket-dialog-wrapper{height:100vh;left:0;overflow:hidden;position:fixed;top:0;width:100vw;z-index:11}\n.",[1],"ticket-dialog-wrapper .",[1],"mask{background-color:hsla(0,0%,7%,.7);height:100%;position:absolute;width:100%}\n.",[1],"ticket-dialog-wrapper .",[1],"content{height:",[0,510],";left:50%;padding-top:",[0,70],";position:absolute;top:50%;-webkit-transform:translate(-50%,-60%);transform:translate(-50%,-60%);width:",[0,540],";z-index:12}\n.",[1],"ticket-dialog-wrapper .",[1],"content .",[1],"btn-close{background-color:inherit!important;color:inherit!important;height:",[0,50],";position:absolute;right:0;top:0;width:",[0,50],"}\n.",[1],"ticket-dialog-wrapper .",[1],"content .",[1],"btn-close::after{content:none}\n.",[1],"ticket-dialog-wrapper .",[1],"content .",[1],"content-ticket{background-color:#f5f5f5;border-radius:",[0,24],";height:",[0,508],";position:relative}\n.",[1],"ticket-dialog-wrapper .",[1],"content .",[1],"content-ticket .",[1],"pic-avatar{border:",[0,4]," solid #fff;border-radius:50%;height:",[0,90],";left:50%;margin:auto;position:absolute;top:",[0,-45],";-webkit-transform:translate(-50%,0);transform:translate(-50%,0);width:",[0,90],"}\n.",[1],"ticket-dialog-wrapper .",[1],"content .",[1],"content-ticket .",[1],"pic{height:",[0,253],";width:",[0,540],";z-index:13}\n.",[1],"ticket-dialog-wrapper .",[1],"content .",[1],"content-ticket .",[1],"text{color:#333;font-size:",[0,30],";position:absolute;text-align:center;top:",[0,56],";width:100%;z-index:14}\n.",[1],"ticket-dialog-wrapper .",[1],"content .",[1],"content-ticket .",[1],"pic-ticket-background{height:",[0,320],";left:0;position:absolute;top:",[0,98],";width:",[0,540],"}\n.",[1],"ticket-dialog-wrapper .",[1],"content .",[1],"content-ticket .",[1],"pic-ticket{border-radius:",[0,12],";height:",[0,240],";left:",[0,42],";position:absolute;top:",[0,132],";width:",[0,176],"}\n.",[1],"ticket-dialog-wrapper .",[1],"content .",[1],"content-ticket .",[1],"ticket-button{background-color:#fff!important;border-bottom-left-radius:",[0,24],";border-bottom-right-radius:",[0,24],";bottom:0;color:#222!important;font-size:",[0,32],";height:",[0,90],";left:0;position:absolute;text-align:center;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/ticketShare/index.wxss:1:9299)",{path:"./pages/ticketShare/index.wxss"});
}
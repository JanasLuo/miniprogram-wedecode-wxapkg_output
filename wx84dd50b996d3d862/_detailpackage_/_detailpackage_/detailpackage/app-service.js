var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['detailpackage/component/article-author/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/article-doc-option/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/article-guide-add/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/article-like-row/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/article-pagination/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/banner/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/carshow-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/check-code/check-code.json'] = {"component":true,"usingComponents":{"pop-up":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/club-banner/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/comment-float/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/comment-input-box/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/comment-list-pop/index.json'] = {"component":true,"usingComponents":{"pop-up":"/component/pop-up/index","comment-list":"/detailpackage/component/comment-list/index","comment-list-sub-pop":"/detailpackage/component/comment-list-sub-pop/index","comment-input-box":"/detailpackage/component/comment-input-box/index","list-loading":"/component/common/list-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/comment-list-sub-pop/index.json'] = {"component":true,"usingComponents":{"pop-up":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/comment-list/comment-item/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/comment-list/index.json'] = {"component":true,"usingComponents":{"comment-item":"./comment-item/index","comment-list-sub-pop":"../comment-list-sub-pop/index","list-loading":"/component/common/list-loading/index","list-nodata":"/component/common/list-nodata/index","comment-input-box":"/detailpackage/component/comment-input-box/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/detail-inquiry/index.json'] = {"component":true,"usingComponents":{"pop-up":"/component/pop-up/index","samelevel":"./series-samelevel/index","check-code":"../check-code/check-code","safe-icon":"../relevant-car/safe-icon/index","privacy-policy":"/component/app-privacy-policy/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/detail-inquiry/series-samelevel/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/interactive/fixed/index.json'] = {"component":true,"usingComponents":{"app-guide-share":"/component/app-guide-share/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/interactive/poster/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/jia-comment/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/joint-creation/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/previous-videos/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/recommend-about/index.json'] = {"component":true,"usingComponents":{"feed-card":"/component/feed-card/index","list-card":"/component/list-card/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/relevant-car/index.json'] = {"component":true,"usingComponents":{"check-code":"../check-code/check-code","safe-icon":"./safe-icon/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/relevant-car/safe-icon/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/relevant-series/relevant-series.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/travel-mask/index.json'] = {"component":true,"usingComponents":{"interactive-forward":"/component/interactive/forward/index","interactive-poster":"/detailpackage/component/interactive/poster/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/video-full-screen-inquiry/index.json'] = {"component":true,"usingComponents":{"auto-popup":"/component/auto-popup/index","check-code":"/component/app-inquiry-merge/check-code/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/video-mask/index.json'] = {"component":true,"usingComponents":{"interactive-poster":"/component/interactive/playbill/index","interactive-forward":"/component/interactive/forward/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/component/video-wrap/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/aigc-qa/index.json'] = {"usingComponents":{"page-nodata":"/component/common/list-nodata/index","article-author":"/component/article-author/index","list-card":"/component/list-card/index","relevant-series":"./relevant-series/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/aigc-qa/relevant-series/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/carshow/carshow.json'] = {"usingComponents":{"interactive-forward":"/component/interactive/forward/index","interactive-poster":"/component/interactive/playbill/index","interactive-fixed":"/detailpackage/component/interactive/fixed/index","page-nodata":"/component/common/list-nodata/index","article-author":"/component/article-author/index","ad-wx-banner":"/component/ad-wx-banner/index","carshow-card":"../../component/carshow-card/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/chejiahao-article/index.json'] = {"usingComponents":{"interactive-forward":"/component/interactive/forward/index","interactive-poster":"/component/interactive/playbill/index","interactive-fixed":"/detailpackage/component/interactive/fixed/index","page-nodata":"/component/common/list-nodata/index","resources-banner":"/component/resources-banner/index","article-author":"/component/article-author/index","article-pagination":"../../component/article-pagination/index","article-doc-option":"../../component/article-doc-option/index","ad-wx-banner":"/component/ad-wx-banner/index","recommend-about":"../../component/recommend-about/index","app-full-screen":"/component/app-full-screen/index","detail-inquiry":"/detailpackage/component/detail-inquiry/index","relevant-series":"/detailpackage/component/relevant-series/relevant-series","relevant-car":"/detailpackage/component/relevant-car/index","comment-list":"/detailpackage/component/comment-list/index","article-guide-add":"/detailpackage/component/article-guide-add/index","joint-creation":"../../component/joint-creation/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/chejiahao-video/index.json'] = {"navigationBarTextStyle":"black","usingComponents":{"interactive-forward":"/component/interactive/forward/index","interactive-poster":"/component/interactive/playbill/index","interactive-fixed":"/detailpackage/component/interactive/fixed/index","page-nodata":"/component/common/list-nodata/index","article-author":"/component/article-author/index","ad-wx-banner":"/component/ad-wx-banner/index","app-full-screen":"/component/app-full-screen/index","article-doc-option":"/detailpackage/component/article-doc-option/index","article-like-row":"/detailpackage/component/article-like-row/index","recommend-about":"/detailpackage/component/recommend-about/index","detail-inquiry":"/detailpackage/component/detail-inquiry/index","relevant-series":"/detailpackage/component/relevant-series/relevant-series","relevant-car":"/detailpackage/component/relevant-car/index","comment-list":"/detailpackage/component/comment-list/index","previous-videos":"/detailpackage/component/previous-videos/index","article-guide-add":"/detailpackage/component/article-guide-add/index","video-full-screen-inquiry":"../../component/video-full-screen-inquiry/index","joint-creation":"../../component/joint-creation/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/club-littlevideo/index.json'] = {"usingComponents":{"app-loading":"/component/common/page-loading/index","video-wrap":"/detailpackage/component/video-wrap/index","travel-mask":"/detailpackage/component/travel-mask/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/club-picdetail/index.json'] = {"usingComponents":{"app-loading":"/component/common/page-loading/index","app-nodata":"/component/common/list-nodata/index","article-author":"/component/article-author/index","interactive-forward":"/component/interactive/forward/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/commentDetail/index.json'] = {"usingComponents":{"interactive-forward":"/component/interactive/forward/index","interactive-poster":"/component/interactive/playbill/index","interactive-fixed":"/detailpackage/component/interactive/fixed/index","page-nodata":"/component/common/list-nodata/index","article-author":"/component/article-author/index","comment-float":"../../component/comment-float/index","recommend-about":"../../component/recommend-about/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/cyq-pics/index.json'] = {"usingComponents":{"page-nodata":"/component/common/list-nodata/index","article-author":"/component/article-author/index","recommend-about":"../../component/recommend-about/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/koubei-detail/index.json'] = {"navigationBarTitleText":"口碑详情","usingComponents":{"interactive-forward":"/component/interactive/forward/index","interactive-poster":"/component/interactive/playbill/index","interactive-fixed":"/detailpackage/component/interactive/fixed/index","page-nodata":"/component/common/list-nodata/index","article-author":"/detailpackage/component/article-author/index","ad-wx-banner":"/component/ad-wx-banner/index","detail-inquiry":"/detailpackage/component/detail-inquiry/index","relevant-series":"/detailpackage/component/relevant-series/relevant-series","comment-list":"/detailpackage/component/comment-list/index","relevant-car":"/detailpackage/component/relevant-car/index","article-doc-option":"/detailpackage/component/article-doc-option/index","recommend-about":"/detailpackage/component/recommend-about/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/lighttext/lighttext.json'] = {"usingComponents":{"recommend-about":"../../component/recommend-about/index","interactive-forward":"/component/interactive/forward/index","interactive-poster":"/component/interactive/playbill/index","interactive-fixed":"/detailpackage/component/interactive/fixed/index","article-doc-option":"../../component/article-doc-option/index","ad-wx-banner":"/component/ad-wx-banner/index","page-nodata":"/component/common/list-nodata/index","resources-banner":"/component/resources-banner/index","article-author":"/component/article-author/index","comment-list":"/detailpackage/component/comment-list/index","Banner":"/detailpackage/component/banner/index","relevant-series":"/detailpackage/component/relevant-series/relevant-series","relevant-car":"/detailpackage/component/relevant-car/index","detail-inquiry":"/detailpackage/component/detail-inquiry/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/little-video/index.json'] = {"disableScroll":true,"navigationBarTextStyle":"white","usingComponents":{"app-loading":"/component/common/page-loading/index","video-wrap":"/detailpackage/component/video-wrap/index","video-mask":"/detailpackage/component/video-mask/index","comment-list-pop":"/detailpackage/component/comment-list-pop/index","app-guide-share":"/component/app-guide-share/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/littlevideo/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/original-article/index.json'] = {"usingComponents":{"interactive-forward":"/component/interactive/forward/index","interactive-poster":"/component/interactive/playbill/index","interactive-fixed":"/detailpackage/component/interactive/fixed/index","page-nodata":"/component/common/list-nodata/index","resources-banner":"/component/resources-banner/index","article-author":"/component/article-author/index","article-pagination":"../../component/article-pagination/index","article-doc-option":"../../component/article-doc-option/index","ad-wx-banner":"/component/ad-wx-banner/index","recommend-about":"../../component/recommend-about/index","jia-comment":"../..//component/jia-comment/index","app-full-screen":"/component/app-full-screen/index","detail-inquiry":"/detailpackage/component/detail-inquiry/index","relevant-series":"/detailpackage/component/relevant-series/relevant-series","relevant-car":"/detailpackage/component/relevant-car/index","comment-list":"/detailpackage/component/comment-list/index","article-guide-add":"/detailpackage/component/article-guide-add/index","joint-creation":"../../component/joint-creation/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/original-pics/index.json'] = {"disableScroll":true,"navigationBarTextStyle":"white","usingComponents":{"interactive-forward":"/component/interactive/forward/index","interactive-poster":"/component/interactive/playbill/index","interactive-fixed":"/detailpackage/component/interactive/fixed/index","recommend-about":"../../component/recommend-about/index","page-nodata":"/component/common/list-nodata/index","article-author":"/component/article-author/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/original-video/index.json'] = {"navigationBarTextStyle":"black","usingComponents":{"interactive-forward":"/component/interactive/forward/index","interactive-poster":"/component/interactive/playbill/index","interactive-fixed":"/detailpackage/component/interactive/fixed/index","page-nodata":"/component/common/list-nodata/index","resources-banner":"/component/resources-banner/index","article-author":"/component/article-author/index","ad-wx-banner":"/component/ad-wx-banner/index","article-doc-option":"../../component/article-doc-option/index","article-like-row":"../../component/article-like-row/index","recommend-about":"../../component/recommend-about/index","app-full-screen":"/component/app-full-screen/index","detail-inquiry":"/detailpackage/component/detail-inquiry/index","relevant-series":"/detailpackage/component/relevant-series/relevant-series","relevant-car":"/detailpackage/component/relevant-car/index","comment-list":"/detailpackage/component/comment-list/index","previous-videos":"/detailpackage/component/previous-videos/index","article-guide-add":"/detailpackage/component/article-guide-add/index","video-full-screen-inquiry":"../../component/video-full-screen-inquiry/index","joint-creation":"../../component/joint-creation/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/post-detail/index.json'] = {"usingComponents":{"interactive-forward":"/component/interactive/forward/index","interactive-poster":"/component/interactive/playbill/index","interactive-fixed":"/detailpackage/component/interactive/fixed/index","resources-banner":"/component/resources-banner/index","page-nodata":"/component/common/list-nodata/index","article-author":"/component/article-author/index","article-doc-option":"../../component/article-doc-option/index","article-like-row":"../../component/article-like-row/index","ad-wx-banner":"/component/ad-wx-banner/index","recommend-about":"../../component/recommend-about/index","app-full-screen":"/component/app-full-screen/index","detail-inquiry":"/detailpackage/component/detail-inquiry/index","relevant-series":"/detailpackage/component/relevant-series/relevant-series","relevant-car":"/detailpackage/component/relevant-car/index","video-full-screen-inquiry":"../../component/video-full-screen-inquiry/index","comment-list":"/detailpackage/component/comment-list/index","club-banner":"/detailpackage/component/club-banner/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/short-article/index.json'] = {"usingComponents":{"recommend-about":"../../component/recommend-about/index","interactive-forward":"/component/interactive/forward/index","interactive-poster":"/component/interactive/playbill/index","interactive-fixed":"/detailpackage/component/interactive/fixed/index","article-doc-option":"../../component/article-doc-option/index","ad-wx-banner":"/component/ad-wx-banner/index","page-nodata":"/component/common/list-nodata/index","resources-banner":"/component/resources-banner/index","article-author":"/component/article-author/index","comment-list":"/detailpackage/component/comment-list/index","Banner":"/detailpackage/component/banner/index","relevant-series":"/detailpackage/component/relevant-series/relevant-series","relevant-car":"/detailpackage/component/relevant-car/index","detail-inquiry":"/detailpackage/component/detail-inquiry/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/switch/index.json'] = {"disableScroll":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/travel-article/index.json'] = {"usingComponents":{"interactive-forward":"/component/interactive/forward/index","interactive-poster":"/component/interactive/playbill/index","interactive-fixed":"/detailpackage/component/interactive/fixed/index","water-flow":"/component/water-flow/index","app-loading":"/component/common/page-loading/index","list-loading":"/component/common/list-loading/index","recommend-series":"/component/recommend-series/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/travel-detail/index.json'] = {"onReachBottomDistance":100,"usingComponents":{"interactive-forward":"/component/interactive/forward/index","interactive-poster":"/component/interactive/playbill/index","interactive-fixed":"/detailpackage/component/interactive/fixed/index","page-nodata":"/component/common/list-nodata/index","article-author":"/component/article-author/index","ad-wx-banner":"/component/ad-wx-banner/index","recommend-about":"../../component/recommend-about/index","app-full-screen":"/component/app-full-screen/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/travel-video/index.json'] = {"disableScroll":true,"usingComponents":{"app-loading":"/component/common/page-loading/index","video-wrap":"/detailpackage/component/video-wrap/index","travel-mask":"/detailpackage/component/travel-mask/index","app-guide-share":"/component/app-guide-share/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/usedCar/carDetail/index.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/vgc/components/article-author/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/vgc/components/check-code/check-code.json'] = {"component":true,"usingComponents":{"pop-up":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/vgc/components/detail-inquiry/index.json'] = {"component":true,"usingComponents":{"pop-up":"/component/pop-up/index","check-code":"../check-code/check-code","safe-icon":"../safe-icon/index","privacy-policy":"/component/app-privacy-policy/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/vgc/components/relevant-series/relevant-series.json'] = {"component":true,"usingComponents":{"safe-icon":"../safe-icon/index","check-code":"../check-code/check-code","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/vgc/components/safe-icon/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/vgc/detail/index.json'] = {"navigationBarTitleText":"汽车之家","usingComponents":{"page-nodata":"/component/common/list-nodata/index","article-author":"./../components/article-author/index","detail-inquiry":"../components/detail-inquiry/index","relevant-series":"../components/relevant-series/relevant-series","check-code":"../components/check-code/check-code","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['detailpackage/pages/xiaoshipin/index.json'] = {"navigationBarTitleText":"","navigationBarBackgroundColor":"#000","navigationBarTextStyle":"white","disableScroll":true,"usingComponents":{"interactive-poster":"/component/little-poster/index","switchtap":"/component/switchvideo/switchvideo","comment-list-pop":"/detailpackage/component/comment-list-pop/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"},"enablePassiveEvent":{"touchstart":false}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./detailpackage/component/comment-list-pop/index.wxml"]=["./detailpackage/component/comment-list/templates/index.wxml",];__WXML_DEP__["./detailpackage/component/comment-list-sub-pop/index.wxml"]=["./detailpackage/component/comment-list/templates/index.wxml",];__WXML_DEP__["./detailpackage/component/comment-list/comment-item/index.wxml"]=["./detailpackage/component/comment-list/templates/index.wxml",];__WXML_DEP__["./detailpackage/pages/aigc-qa/index.wxml"]=["./detailpackage/wxParse/wxParse.wxml",];__WXML_DEP__["./detailpackage/pages/chejiahao-article/index.wxml"]=["./detailpackage/wxParse/wxParse.wxml",];__WXML_DEP__["./detailpackage/pages/commentDetail/index.wxml"]=["./detailpackage/wxParse/wxParse.wxml",];__WXML_DEP__["./detailpackage/pages/original-article/index.wxml"]=["./detailpackage/wxParse/wxParse.wxml",];__WXML_DEP__["./detailpackage/pages/post-detail/index.wxml"]=["./detailpackage/wxParse/wxParse.wxml",];__WXML_DEP__["./detailpackage/pages/short-article/index.wxml"]=["./detailpackage/wxParse/wxParse.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7 || [];
function gz$gwx7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_1)return __WXML_GLOBAL__.ops_cached.$gwx7_1
__WXML_GLOBAL__.ops_cached.$gwx7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'comment-main'])
Z([3,'clickReply'])
Z([3,'comment__info'])
Z([[7],[3,'commentItem']])
Z([3,'comment__detail'])
Z([[6],[[7],[3,'commentItem']],[3,'replyTargetName']])
Z([[6],[[7],[3,'commentItem']],[3,'contentClassify']])
Z([3,'index'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,3]])
Z([[6],[[7],[3,'commentItem']],[3,'ipLocation']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_1);return __WXML_GLOBAL__.ops_cached.$gwx7_1
}
function gz$gwx7_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_2)return __WXML_GLOBAL__.ops_cached.$gwx7_2
__WXML_GLOBAL__.ops_cached.$gwx7_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wxParseVideo'])
Z([3,'wxParseImg'])
Z([[6],[[7],[3,'item']],[3,'customStyleStr']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'customStyleStr']]])
Z([3,'WxEmojiView'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'node']],[1,'text']],[[6],[[7],[3,'item']],[3,'userSelect']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'node']],[1,'text']],[[2,'!'],[[6],[[7],[3,'item']],[3,'userSelect']]]])
Z([3,'WxParseBr'])
Z([3,'wxParse'])
Z([[7],[3,'wxParseData']])
Z([3,'index'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'moduleList',[[7],[3,'moduleList']]]],[[8],'videoInfo',[[7],[3,'videoInfo']]]],[[8],'videoFullScreen',[[7],[3,'videoFullScreen']]]],[[8],'relatedSeriesId',[[7],[3,'relatedSeriesId']]]],[[8],'cityInfo',[[7],[3,'cityInfo']]]])
Z([3,'wxParse0'])
Z([3,'customEmoji'])
Z([3,'customLink'])
Z([3,'customInsertVideo'])
Z([3,'customVideoBox'])
Z([a,[3,'insertVideo-'],[[6],[[7],[3,'item']],[3,'videoid']]])
Z([[2,'!'],[[6],[[6],[[7],[3,'videoInfo']],[[6],[[7],[3,'item']],[3,'videoid']]],[3,'play']]])
Z([[6],[[6],[[7],[3,'videoInfo']],[[6],[[7],[3,'item']],[3,'videoid']]],[3,'play']])
Z([1,true])
Z([3,'contentFullScreenChange'])
Z([3,'customVideo__cover'])
Z([[6],[[7],[3,'item']],[3,'poster']])
Z([[6],[[6],[[7],[3,'videoInfo']],[[6],[[7],[3,'item']],[3,'videoid']]],[3,'cSrc']])
Z([[2,'&&'],[[7],[3,'videoFullScreen']],[[7],[3,'relatedSeriesId']]])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([[7],[3,'relatedSeriesId']])
Z([3,'customVote'])
Z([3,'customVoteBox'])
Z([3,'customVote__subtitle'])
Z([[2,'=='],[[6],[[7],[3,'voteData']],[3,'status']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'voteData']],[3,'status']],[1,2]])
Z([[6],[[7],[3,'voteData']],[3,'options']])
Z(z[10])
Z([3,'customVoteOptionClick'])
Z([a,[3,'customVote__optionbox '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'voteData']],[3,'isvoted']],[[6],[[7],[3,'item']],[3,'checked']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'optionid']])
Z([[6],[[7],[3,'voteData']],[3,'voteid']])
Z([3,'customVote__option'])
Z([[6],[[7],[3,'item']],[3,'imgurl']])
Z([[2,'!'],[[6],[[7],[3,'voteData']],[3,'isvoted']]])
Z([[6],[[7],[3,'voteData']],[3,'isvoted']])
Z(z[41])
Z([3,'customPk'])
Z(z[29])
Z([[2,'!'],[[6],[[7],[3,'voteData']],[3,'ispked']]])
Z(z[33])
Z(z[10])
Z([3,'customVote__pkbox__item'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'optionid']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'optionid']],[1,1]])
Z([[6],[[7],[3,'voteData']],[3,'ispked']])
Z(z[52])
Z(z[33])
Z(z[10])
Z(z[49])
Z(z[50])
Z(z[51])
Z(z[12])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'node']],[1,'element']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'button']])
Z([3,'item'])
Z([[6],[[7],[3,'item']],[3,'nodes']])
Z(z[10])
Z([[8],'item',[[7],[3,'item']]])
Z([3,'wxParse1'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'li']])
Z(z[62])
Z(z[63])
Z(z[10])
Z([[9],[[8],'item',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]])
Z(z[66])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'ul']])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[66])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'ol']])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[66])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'video']])
Z(z[71])
Z(z[0])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'img']])
Z(z[71])
Z(z[1])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'a']])
Z([3,'wxParseTagATap'])
Z([a,[3,'wxParse-inline '],[[6],[[7],[3,'item']],[3,'classStr']],[3,' wxParse-'],[[6],[[7],[3,'item']],[3,'tag']]])
Z([[6],[[6],[[7],[3,'item']],[3,'attr']],[3,'href']])
Z([[6],[[7],[3,'item']],[3,'styleStr']])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[66])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'table']])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[66])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'br']])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'hr']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'emoji']])
Z(z[71])
Z(z[13])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'series-link']])
Z(z[71])
Z(z[14])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'insert-video']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'videoInfo',[[7],[3,'videoInfo']]]],[[8],'videoFullScreen',[[7],[3,'videoFullScreen']]]],[[8],'relatedSeriesId',[[7],[3,'relatedSeriesId']]]],[[8],'cityInfo',[[7],[3,'cityInfo']]]])
Z(z[15])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'vote-box']])
Z([[9],[[8],'voteData',[[6],[[7],[3,'moduleList']],[[6],[[7],[3,'item']],[3,'id']]]],[[8],'index',[[7],[3,'index']]]])
Z(z[28])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'pk-box']])
Z(z[120])
Z(z[44])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'table-rowspan']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'link-a']])
Z(z[92])
Z([a,z[93][1],z[93][2],z[93][3],z[93][4]])
Z(z[94])
Z(z[95])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[66])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'tag']],[1,'p']],[[6],[[7],[3,'item']],[3,'paraid']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'nodes']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'nodes']],[3,'length']],[1,0]]])
Z(z[62])
Z(z[63])
Z(z[10])
Z([[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'videoInfo',[[7],[3,'videoInfo']]]])
Z(z[66])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tagType']],[1,'block']])
Z(z[137])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[141])
Z(z[66])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[66])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'node']],[1,'text']])
Z(z[65])
Z(z[4])
Z(z[66])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z([3,'wxParse2'])
Z(z[67])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[165])
Z(z[73])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[165])
Z(z[79])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[165])
Z(z[85])
Z(z[65])
Z(z[0])
Z(z[88])
Z(z[65])
Z(z[1])
Z(z[91])
Z(z[92])
Z([a,z[93][1],z[93][2],z[93][3],z[93][4]])
Z(z[94])
Z(z[95])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[165])
Z(z[107])
Z(z[7])
Z(z[109])
Z(z[110])
Z(z[65])
Z(z[13])
Z(z[113])
Z(z[65])
Z(z[14])
Z(z[116])
Z([[9],[[8],'item',[[7],[3,'item']]],[[8],'videoInfo',[[7],[3,'videoInfo']]]])
Z(z[15])
Z(z[126])
Z(z[92])
Z([a,z[93][1],z[93][2],z[93][3],z[93][4]])
Z(z[94])
Z(z[95])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[165])
Z(z[136])
Z(z[137])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[210])
Z(z[165])
Z(z[143])
Z(z[137])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[210])
Z(z[165])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[165])
Z(z[155])
Z(z[65])
Z(z[4])
Z(z[165])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z([3,'wxParse3'])
Z(z[67])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[251])
Z(z[73])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[251])
Z(z[79])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[251])
Z(z[85])
Z(z[65])
Z(z[0])
Z(z[88])
Z(z[65])
Z(z[1])
Z(z[91])
Z(z[92])
Z([a,z[93][1],z[93][2],z[93][3],z[93][4]])
Z(z[94])
Z(z[95])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[251])
Z(z[107])
Z(z[7])
Z(z[109])
Z(z[110])
Z(z[65])
Z(z[13])
Z(z[113])
Z(z[65])
Z(z[14])
Z(z[116])
Z(z[210])
Z(z[15])
Z(z[126])
Z(z[92])
Z([a,z[93][1],z[93][2],z[93][3],z[93][4]])
Z(z[94])
Z(z[95])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[251])
Z(z[136])
Z(z[137])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[210])
Z(z[251])
Z(z[143])
Z(z[137])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[251])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[251])
Z(z[155])
Z(z[65])
Z(z[4])
Z(z[251])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z([3,'wxParse4'])
Z(z[67])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[337])
Z(z[73])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[337])
Z(z[79])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[337])
Z(z[85])
Z(z[65])
Z(z[0])
Z(z[88])
Z(z[65])
Z(z[1])
Z(z[91])
Z(z[92])
Z([a,z[93][1],z[93][2],z[93][3],z[93][4]])
Z(z[94])
Z(z[95])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[337])
Z(z[107])
Z(z[7])
Z(z[109])
Z(z[110])
Z(z[65])
Z(z[13])
Z(z[113])
Z(z[65])
Z(z[14])
Z(z[143])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[337])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[337])
Z(z[155])
Z(z[65])
Z(z[4])
Z(z[337])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z([3,'wxParse5'])
Z(z[67])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[402])
Z(z[73])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[402])
Z(z[79])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[402])
Z(z[85])
Z(z[65])
Z(z[0])
Z(z[88])
Z(z[65])
Z(z[1])
Z(z[91])
Z(z[92])
Z([a,z[93][1],z[93][2],z[93][3],z[93][4]])
Z(z[94])
Z(z[95])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[402])
Z(z[107])
Z(z[7])
Z(z[109])
Z(z[110])
Z(z[65])
Z(z[13])
Z(z[113])
Z(z[65])
Z(z[14])
Z(z[143])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[402])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[402])
Z(z[155])
Z(z[65])
Z(z[4])
Z(z[402])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z([3,'wxParse6'])
Z(z[67])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[467])
Z(z[73])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[467])
Z(z[79])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[467])
Z(z[85])
Z(z[65])
Z(z[0])
Z(z[88])
Z(z[65])
Z(z[1])
Z(z[91])
Z(z[92])
Z([a,z[93][1],z[93][2],z[93][3],z[93][4]])
Z(z[94])
Z(z[95])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[467])
Z(z[107])
Z(z[7])
Z(z[109])
Z(z[110])
Z(z[65])
Z(z[13])
Z(z[113])
Z(z[65])
Z(z[14])
Z(z[143])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[467])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[467])
Z(z[155])
Z(z[65])
Z(z[4])
Z(z[467])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z([3,'wxParse7'])
Z(z[67])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[532])
Z(z[73])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[532])
Z(z[79])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[532])
Z(z[85])
Z(z[65])
Z(z[0])
Z(z[88])
Z(z[65])
Z(z[1])
Z(z[91])
Z(z[92])
Z([a,z[93][1],z[93][2],z[93][3],z[93][4]])
Z(z[94])
Z(z[95])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[532])
Z(z[107])
Z(z[7])
Z(z[109])
Z(z[110])
Z(z[65])
Z(z[13])
Z(z[113])
Z(z[65])
Z(z[14])
Z(z[143])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[532])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[532])
Z(z[155])
Z(z[65])
Z(z[4])
Z(z[532])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z([3,'wxParse8'])
Z(z[67])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[597])
Z(z[73])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[597])
Z(z[79])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[597])
Z(z[85])
Z(z[65])
Z(z[0])
Z(z[88])
Z(z[65])
Z(z[1])
Z(z[91])
Z(z[92])
Z([a,z[93][1],z[93][2],z[93][3],z[93][4]])
Z(z[94])
Z(z[95])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[597])
Z(z[107])
Z(z[7])
Z(z[143])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[597])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[597])
Z(z[155])
Z(z[65])
Z(z[4])
Z(z[597])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z([3,'wxParse9'])
Z(z[67])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[655])
Z(z[73])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[655])
Z(z[79])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[655])
Z(z[85])
Z(z[65])
Z(z[0])
Z(z[88])
Z(z[65])
Z(z[1])
Z(z[91])
Z(z[92])
Z([a,z[93][1],z[93][2],z[93][3],z[93][4]])
Z(z[94])
Z(z[95])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[655])
Z(z[107])
Z(z[7])
Z(z[143])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[655])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[655])
Z(z[155])
Z(z[65])
Z(z[4])
Z(z[655])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z([3,'wxParse10'])
Z(z[67])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[713])
Z(z[73])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[713])
Z(z[79])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[713])
Z(z[85])
Z(z[65])
Z(z[0])
Z(z[88])
Z(z[65])
Z(z[1])
Z(z[91])
Z(z[92])
Z([a,z[93][1],z[93][2],z[93][3],z[93][4]])
Z(z[94])
Z(z[95])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[713])
Z(z[107])
Z(z[7])
Z(z[143])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[713])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[713])
Z(z[155])
Z(z[65])
Z(z[4])
Z(z[713])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z([3,'wxParse11'])
Z(z[67])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[771])
Z(z[73])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[771])
Z(z[79])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[771])
Z(z[85])
Z(z[65])
Z(z[0])
Z(z[88])
Z(z[65])
Z(z[1])
Z(z[91])
Z(z[92])
Z([a,z[93][1],z[93][2],z[93][3],z[93][4]])
Z(z[94])
Z(z[95])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[771])
Z(z[107])
Z(z[7])
Z(z[143])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[771])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[771])
Z(z[155])
Z(z[65])
Z(z[4])
Z(z[771])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z([3,'wxParse12'])
Z(z[67])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[829])
Z(z[73])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[829])
Z(z[79])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[71])
Z(z[829])
Z(z[85])
Z(z[65])
Z(z[0])
Z(z[88])
Z(z[65])
Z(z[1])
Z(z[91])
Z(z[92])
Z([a,z[93][1],z[93][2],z[93][3],z[93][4]])
Z(z[94])
Z(z[95])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[829])
Z(z[107])
Z(z[7])
Z(z[143])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[829])
Z(z[62])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[829])
Z(z[155])
Z(z[65])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx7_2);return __WXML_GLOBAL__.ops_cached.$gwx7_2
}
__WXML_GLOBAL__.ops_set.$gwx7=z;
__WXML_GLOBAL__.ops_init.$gwx7=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./detailpackage/component/comment-list/templates/index.wxml','./detailpackage/wxParse/wxParse.wxml'];d_[x[0]]={}
d_[x[0]]["comment-main"]=function(e,s,r,gg){
var z=gz$gwx7_1()
var b=x[0]+':comment-main'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/component/comment-list/templates/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-item',2],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',4,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,5,e,s,gg)){oD.wxVkey=1
}
var cF=_v()
_(xC,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,8,cI,oH,gg)){aL.wxVkey=1
}
var tM=_v()
_(oJ,tM)
if(_oz(z,9,cI,oH,gg)){tM.wxVkey=1
}
var eN=_v()
_(oJ,eN)
if(_oz(z,10,cI,oH,gg)){eN.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
return oJ
}
cF.wxXCkey=2
_2z(z,6,hG,e,s,gg,cF,'item','index','index')
var fE=_v()
_(xC,fE)
if(_oz(z,11,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["wxParseVideo"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParseVideo'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["wxParseImg"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParseImg'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,2,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["WxEmojiView"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':WxEmojiView'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,5,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,6,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["WxParseBr"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':WxParseBr'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["wxParse"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParse'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,12,fE,oD,gg)
var oJ=_gd(x[1],cI,e_,d_)
if(oJ){
var lK=_1z(z,11,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[1],10,90)
return cF
}
oB.wxXCkey=2
_2z(z,9,xC,e,s,gg,oB,'item','index','index')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["customEmoji"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':customEmoji'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["customLink"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':customLink'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["customInsertVideo"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':customInsertVideo'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',16,'id',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,18,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,19,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'video',['autoplay',20,'bindfullscreenchange',1,'class',2,'poster',3,'src',4],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,25,e,s,gg)){cF.wxVkey=1
var hG=_mz(z,'video-full-screen-inquiry',['cityId',26,'seriesId',1],[],e,s,gg)
_(cF,hG)
}
cF.wxXCkey=1
cF.wxXCkey=3
_(oD,fE)
}
xC.wxXCkey=1
oD.wxXCkey=1
oD.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["customVote"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':customVote'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',29,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',30,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,31,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,32,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
var hG=_v()
_(oB,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_mz(z,'view',['bindtap',35,'class',1,'data-optionid',2,'data-voteid',3],[],oJ,cI,gg)
var bO=_n('view')
_rz(z,bO,'class',39,oJ,cI,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,40,oJ,cI,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,41,oJ,cI,gg)){xQ.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(tM,bO)
var eN=_v()
_(tM,eN)
if(_oz(z,42,oJ,cI,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
_(lK,tM)
return lK
}
hG.wxXCkey=2
_2z(z,33,oH,e,s,gg,hG,'item','index','index')
var xC=_v()
_(oB,xC)
if(_oz(z,43,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["customPk"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':customPk'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',45,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,46,e,s,gg)){xC.wxVkey=1
var cF=_v()
_(xC,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_n('view')
_rz(z,aL,'class',49,cI,oH,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,50,cI,oH,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,51,cI,oH,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,aL)
return oJ
}
cF.wxXCkey=2
_2z(z,47,hG,e,s,gg,cF,'item','index','index')
}
var oD=_v()
_(oB,oD)
if(_oz(z,52,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,53,e,s,gg)){fE.wxVkey=1
var bO=_v()
_(fE,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_n('view')
_rz(z,hU,'class',56,oR,xQ,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,57,oR,xQ,gg)){oV.wxVkey=1
}
var cW=_v()
_(hU,cW)
if(_oz(z,58,oR,xQ,gg)){cW.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
_(fS,hU)
return fS
}
bO.wxXCkey=2
_2z(z,54,oP,e,s,gg,bO,'item','index','index')
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["wxParse0"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParse0'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,60,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,61,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,66,hG,cF,gg)
var aL=_gd(x[1],lK,e_,d_)
if(aL){
var tM=_1z(z,65,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[1],22,227)
return oH
}
oD.wxXCkey=2
_2z(z,63,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,67,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,72,xQ,oP,gg)
var oV=_gd(x[1],hU,e_,d_)
if(oV){
var cW=_1z(z,71,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[1],22,571)
return oR
}
eN.wxXCkey=2
_2z(z,69,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,73,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
var x5=_oz(z,78,t1,aZ,gg)
var o6=_gd(x[1],x5,e_,d_)
if(o6){
var f7=_1z(z,77,t1,aZ,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[1],22,1083)
return e2
}
oX.wxXCkey=2
_2z(z,75,lY,e,s,gg,oX,'item','index','index')
}
else if(_oz(z,79,e,s,gg)){xC.wxVkey=4
var c8=_v()
_(xC,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,84,cAB,o0,gg)
var eFB=_gd(x[1],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,83,cAB,o0,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[1],22,1629)
return oBB
}
c8.wxXCkey=2
_2z(z,81,h9,e,s,gg,c8,'item','index','index')
}
else if(_oz(z,85,e,s,gg)){xC.wxVkey=5
var oHB=_v()
_(xC,oHB)
var xIB=_oz(z,87,e,s,gg)
var oJB=_gd(x[1],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,86,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[1],22,1770)
}
else if(_oz(z,88,e,s,gg)){xC.wxVkey=6
var cLB=_v()
_(xC,cLB)
var hMB=_oz(z,90,e,s,gg)
var oNB=_gd(x[1],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,89,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[1],22,1873)
}
else if(_oz(z,91,e,s,gg)){xC.wxVkey=7
var oPB=_mz(z,'view',['bindtap',92,'class',1,'data-src',2,'style',3],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
var oXB=_oz(z,100,eTB,tSB,gg)
var fYB=_gd(x[1],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,99,eTB,tSB,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[1],22,2187)
return bUB
}
lQB.wxXCkey=2
_2z(z,97,aRB,e,s,gg,lQB,'item','index','index')
_(xC,oPB)
}
else if(_oz(z,101,e,s,gg)){xC.wxVkey=8
var h1B=_v()
_(xC,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_v()
_(l5B,t7B)
var e8B=_oz(z,106,o4B,c3B,gg)
var b9B=_gd(x[1],e8B,e_,d_)
if(b9B){
var o0B=_1z(z,105,o4B,c3B,gg) || {}
var cur_globalf=gg.f
t7B.wxXCkey=3
b9B(o0B,o0B,t7B,gg)
gg.f=cur_globalf
}
else _w(e8B,x[1],22,2450)
return l5B
}
h1B.wxXCkey=2
_2z(z,103,o2B,e,s,gg,h1B,'item','index','index')
}
else if(_oz(z,107,e,s,gg)){xC.wxVkey=9
var xAC=_v()
_(xC,xAC)
var oBC=_oz(z,108,e,s,gg)
var fCC=_gd(x[1],oBC,e_,d_)
if(fCC){
var cDC={}
var cur_globalf=gg.f
xAC.wxXCkey=3
fCC(cDC,cDC,xAC,gg)
gg.f=cur_globalf
}
else _w(oBC,x[1],22,2564)
}
else if(_oz(z,109,e,s,gg)){xC.wxVkey=10
}
else if(_oz(z,110,e,s,gg)){xC.wxVkey=11
var hEC=_v()
_(xC,hEC)
var oFC=_oz(z,112,e,s,gg)
var cGC=_gd(x[1],oFC,e_,d_)
if(cGC){
var oHC=_1z(z,111,e,s,gg) || {}
var cur_globalf=gg.f
hEC.wxXCkey=3
cGC(oHC,oHC,hEC,gg)
gg.f=cur_globalf
}
else _w(oFC,x[1],22,2741)
}
else if(_oz(z,113,e,s,gg)){xC.wxVkey=12
var lIC=_v()
_(xC,lIC)
var aJC=_oz(z,115,e,s,gg)
var tKC=_gd(x[1],aJC,e_,d_)
if(tKC){
var eLC=_1z(z,114,e,s,gg) || {}
var cur_globalf=gg.f
lIC.wxXCkey=3
tKC(eLC,eLC,lIC,gg)
gg.f=cur_globalf
}
else _w(aJC,x[1],22,2860)
}
else if(_oz(z,116,e,s,gg)){xC.wxVkey=13
var bMC=_v()
_(xC,bMC)
var oNC=_oz(z,118,e,s,gg)
var xOC=_gd(x[1],oNC,e_,d_)
if(xOC){
var oPC=_1z(z,117,e,s,gg) || {}
var cur_globalf=gg.f
bMC.wxXCkey=3
xOC(oPC,oPC,bMC,gg)
gg.f=cur_globalf
}
else _w(oNC,x[1],22,2979)
}
else if(_oz(z,119,e,s,gg)){xC.wxVkey=14
var fQC=_v()
_(xC,fQC)
var cRC=_oz(z,121,e,s,gg)
var hSC=_gd(x[1],cRC,e_,d_)
if(hSC){
var oTC=_1z(z,120,e,s,gg) || {}
var cur_globalf=gg.f
fQC.wxXCkey=3
hSC(oTC,oTC,fQC,gg)
gg.f=cur_globalf
}
else _w(cRC,x[1],22,3153)
}
else if(_oz(z,122,e,s,gg)){xC.wxVkey=15
var cUC=_v()
_(xC,cUC)
var oVC=_oz(z,124,e,s,gg)
var lWC=_gd(x[1],oVC,e_,d_)
if(lWC){
var aXC=_1z(z,123,e,s,gg) || {}
var cur_globalf=gg.f
cUC.wxXCkey=3
lWC(aXC,aXC,cUC,gg)
gg.f=cur_globalf
}
else _w(oVC,x[1],22,3293)
}
else if(_oz(z,125,e,s,gg)){xC.wxVkey=16
}
else if(_oz(z,126,e,s,gg)){xC.wxVkey=17
var tYC=_mz(z,'view',['bindtap',127,'class',1,'data-src',2,'style',3],[],e,s,gg)
var eZC=_v()
_(tYC,eZC)
var b1C=function(x3C,o2C,o4C,gg){
var c6C=_v()
_(o4C,c6C)
var h7C=_oz(z,135,x3C,o2C,gg)
var o8C=_gd(x[1],h7C,e_,d_)
if(o8C){
var c9C=_1z(z,134,x3C,o2C,gg) || {}
var cur_globalf=gg.f
c6C.wxXCkey=3
o8C(c9C,c9C,c6C,gg)
gg.f=cur_globalf
}
else _w(h7C,x[1],22,3758)
return o4C
}
eZC.wxXCkey=2
_2z(z,132,b1C,e,s,gg,eZC,'item','index','index')
_(xC,tYC)
}
else if(_oz(z,136,e,s,gg)){xC.wxVkey=18
var o0C=_v()
_(xC,o0C)
if(_oz(z,137,e,s,gg)){o0C.wxVkey=1
var lAD=_v()
_(o0C,lAD)
var aBD=function(eDD,tCD,bED,gg){
var xGD=_v()
_(bED,xGD)
var oHD=_oz(z,142,eDD,tCD,gg)
var fID=_gd(x[1],oHD,e_,d_)
if(fID){
var cJD=_1z(z,141,eDD,tCD,gg) || {}
var cur_globalf=gg.f
xGD.wxXCkey=3
fID(cJD,cJD,xGD,gg)
gg.f=cur_globalf
}
else _w(oHD,x[1],22,4113)
return bED
}
lAD.wxXCkey=2
_2z(z,139,aBD,e,s,gg,lAD,'item','index','index')
}
o0C.wxXCkey=1
}
else if(_oz(z,143,e,s,gg)){xC.wxVkey=19
var hKD=_v()
_(xC,hKD)
if(_oz(z,144,e,s,gg)){hKD.wxVkey=1
var oLD=_v()
_(hKD,oLD)
var cMD=function(lOD,oND,aPD,gg){
var eRD=_v()
_(aPD,eRD)
var bSD=_oz(z,149,lOD,oND,gg)
var oTD=_gd(x[1],bSD,e_,d_)
if(oTD){
var xUD=_1z(z,148,lOD,oND,gg) || {}
var cur_globalf=gg.f
eRD.wxXCkey=3
oTD(xUD,xUD,eRD,gg)
gg.f=cur_globalf
}
else _w(bSD,x[1],22,4439)
return aPD
}
oLD.wxXCkey=2
_2z(z,146,cMD,e,s,gg,oLD,'item','index','index')
}
hKD.wxXCkey=1
}
else{xC.wxVkey=20
var oVD=_v()
_(xC,oVD)
var fWD=function(hYD,cXD,oZD,gg){
var o2D=_v()
_(oZD,o2D)
var l3D=_oz(z,154,hYD,cXD,gg)
var a4D=_gd(x[1],l3D,e_,d_)
if(a4D){
var t5D=_1z(z,153,hYD,cXD,gg) || {}
var cur_globalf=gg.f
o2D.wxXCkey=3
a4D(t5D,t5D,o2D,gg)
gg.f=cur_globalf
}
else _w(l3D,x[1],22,4704)
return oZD
}
oVD.wxXCkey=2
_2z(z,151,fWD,e,s,gg,oVD,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,155,e,s,gg)){oB.wxVkey=2
var e6D=_v()
_(oB,e6D)
var b7D=_oz(z,157,e,s,gg)
var o8D=_gd(x[1],b7D,e_,d_)
if(o8D){
var x9D=_1z(z,156,e,s,gg) || {}
var cur_globalf=gg.f
e6D.wxXCkey=3
o8D(x9D,x9D,e6D,gg)
gg.f=cur_globalf
}
else _w(b7D,x[1],22,4821)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["wxParse1"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParse1'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,159,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,160,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,165,hG,cF,gg)
var aL=_gd(x[1],lK,e_,d_)
if(aL){
var tM=_1z(z,164,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[1],24,227)
return oH
}
oD.wxXCkey=2
_2z(z,162,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,166,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,171,xQ,oP,gg)
var oV=_gd(x[1],hU,e_,d_)
if(oV){
var cW=_1z(z,170,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[1],24,571)
return oR
}
eN.wxXCkey=2
_2z(z,168,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,172,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
var x5=_oz(z,177,t1,aZ,gg)
var o6=_gd(x[1],x5,e_,d_)
if(o6){
var f7=_1z(z,176,t1,aZ,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[1],24,1076)
return e2
}
oX.wxXCkey=2
_2z(z,174,lY,e,s,gg,oX,'item','index','index')
}
else if(_oz(z,178,e,s,gg)){xC.wxVkey=4
var c8=_v()
_(xC,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,183,cAB,o0,gg)
var eFB=_gd(x[1],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,182,cAB,o0,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[1],24,1622)
return oBB
}
c8.wxXCkey=2
_2z(z,180,h9,e,s,gg,c8,'item','index','index')
}
else if(_oz(z,184,e,s,gg)){xC.wxVkey=5
var oHB=_v()
_(xC,oHB)
var xIB=_oz(z,186,e,s,gg)
var oJB=_gd(x[1],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,185,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[1],24,1763)
}
else if(_oz(z,187,e,s,gg)){xC.wxVkey=6
var cLB=_v()
_(xC,cLB)
var hMB=_oz(z,189,e,s,gg)
var oNB=_gd(x[1],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,188,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[1],24,1858)
}
else if(_oz(z,190,e,s,gg)){xC.wxVkey=7
var oPB=_mz(z,'view',['bindtap',191,'class',1,'data-src',2,'style',3],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
var oXB=_oz(z,199,eTB,tSB,gg)
var fYB=_gd(x[1],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,198,eTB,tSB,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[1],24,2165)
return bUB
}
lQB.wxXCkey=2
_2z(z,196,aRB,e,s,gg,lQB,'item','index','index')
_(xC,oPB)
}
else if(_oz(z,200,e,s,gg)){xC.wxVkey=8
var h1B=_v()
_(xC,h1B)
var o2B=_oz(z,201,e,s,gg)
var c3B=_gd(x[1],o2B,e_,d_)
if(c3B){
var o4B={}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[1],24,2272)
}
else if(_oz(z,202,e,s,gg)){xC.wxVkey=9
}
else if(_oz(z,203,e,s,gg)){xC.wxVkey=10
var l5B=_v()
_(xC,l5B)
var a6B=_oz(z,205,e,s,gg)
var t7B=_gd(x[1],a6B,e_,d_)
if(t7B){
var e8B=_1z(z,204,e,s,gg) || {}
var cur_globalf=gg.f
l5B.wxXCkey=3
t7B(e8B,e8B,l5B,gg)
gg.f=cur_globalf
}
else _w(a6B,x[1],24,2449)
}
else if(_oz(z,206,e,s,gg)){xC.wxVkey=11
var b9B=_v()
_(xC,b9B)
var o0B=_oz(z,208,e,s,gg)
var xAC=_gd(x[1],o0B,e_,d_)
if(xAC){
var oBC=_1z(z,207,e,s,gg) || {}
var cur_globalf=gg.f
b9B.wxXCkey=3
xAC(oBC,oBC,b9B,gg)
gg.f=cur_globalf
}
else _w(o0B,x[1],24,2561)
}
else if(_oz(z,209,e,s,gg)){xC.wxVkey=12
var fCC=_v()
_(xC,fCC)
var cDC=_oz(z,211,e,s,gg)
var hEC=_gd(x[1],cDC,e_,d_)
if(hEC){
var oFC=_1z(z,210,e,s,gg) || {}
var cur_globalf=gg.f
fCC.wxXCkey=3
hEC(oFC,oFC,fCC,gg)
gg.f=cur_globalf
}
else _w(cDC,x[1],24,2673)
}
else if(_oz(z,212,e,s,gg)){xC.wxVkey=13
var cGC=_mz(z,'view',['bindtap',213,'class',1,'data-src',2,'style',3],[],e,s,gg)
var oHC=_v()
_(cGC,oHC)
var lIC=function(tKC,aJC,eLC,gg){
var oNC=_v()
_(eLC,oNC)
var xOC=_oz(z,221,tKC,aJC,gg)
var oPC=_gd(x[1],xOC,e_,d_)
if(oPC){
var fQC=_1z(z,220,tKC,aJC,gg) || {}
var cur_globalf=gg.f
oNC.wxXCkey=3
oPC(fQC,fQC,oNC,gg)
gg.f=cur_globalf
}
else _w(xOC,x[1],24,3013)
return eLC
}
oHC.wxXCkey=2
_2z(z,218,lIC,e,s,gg,oHC,'item','index','index')
_(xC,cGC)
}
else if(_oz(z,222,e,s,gg)){xC.wxVkey=14
var cRC=_v()
_(xC,cRC)
if(_oz(z,223,e,s,gg)){cRC.wxVkey=1
var hSC=_v()
_(cRC,hSC)
var oTC=function(oVC,cUC,lWC,gg){
var tYC=_v()
_(lWC,tYC)
var eZC=_oz(z,228,oVC,cUC,gg)
var b1C=_gd(x[1],eZC,e_,d_)
if(b1C){
var o2C=_1z(z,227,oVC,cUC,gg) || {}
var cur_globalf=gg.f
tYC.wxXCkey=3
b1C(o2C,o2C,tYC,gg)
gg.f=cur_globalf
}
else _w(eZC,x[1],24,3361)
return lWC
}
hSC.wxXCkey=2
_2z(z,225,oTC,e,s,gg,hSC,'item','index','index')
}
cRC.wxXCkey=1
}
else if(_oz(z,229,e,s,gg)){xC.wxVkey=15
var x3C=_v()
_(xC,x3C)
if(_oz(z,230,e,s,gg)){x3C.wxVkey=1
var o4C=_v()
_(x3C,o4C)
var f5C=function(h7C,c6C,o8C,gg){
var o0C=_v()
_(o8C,o0C)
var lAD=_oz(z,235,h7C,c6C,gg)
var aBD=_gd(x[1],lAD,e_,d_)
if(aBD){
var tCD=_1z(z,234,h7C,c6C,gg) || {}
var cur_globalf=gg.f
o0C.wxXCkey=3
aBD(tCD,tCD,o0C,gg)
gg.f=cur_globalf
}
else _w(lAD,x[1],24,3680)
return o8C
}
o4C.wxXCkey=2
_2z(z,232,f5C,e,s,gg,o4C,'item','index','index')
}
x3C.wxXCkey=1
}
else{xC.wxVkey=16
var eDD=_v()
_(xC,eDD)
var bED=function(xGD,oFD,oHD,gg){
var cJD=_v()
_(oHD,cJD)
var hKD=_oz(z,240,xGD,oFD,gg)
var oLD=_gd(x[1],hKD,e_,d_)
if(oLD){
var cMD=_1z(z,239,xGD,oFD,gg) || {}
var cur_globalf=gg.f
cJD.wxXCkey=3
oLD(cMD,cMD,cJD,gg)
gg.f=cur_globalf
}
else _w(hKD,x[1],24,3938)
return oHD
}
eDD.wxXCkey=2
_2z(z,237,bED,e,s,gg,eDD,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,241,e,s,gg)){oB.wxVkey=2
var oND=_v()
_(oB,oND)
var lOD=_oz(z,243,e,s,gg)
var aPD=_gd(x[1],lOD,e_,d_)
if(aPD){
var tQD=_1z(z,242,e,s,gg) || {}
var cur_globalf=gg.f
oND.wxXCkey=3
aPD(tQD,tQD,oND,gg)
gg.f=cur_globalf
}
else _w(lOD,x[1],24,4048)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["wxParse2"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParse2'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,245,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,246,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,251,hG,cF,gg)
var aL=_gd(x[1],lK,e_,d_)
if(aL){
var tM=_1z(z,250,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[1],26,227)
return oH
}
oD.wxXCkey=2
_2z(z,248,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,252,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,257,xQ,oP,gg)
var oV=_gd(x[1],hU,e_,d_)
if(oV){
var cW=_1z(z,256,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[1],26,571)
return oR
}
eN.wxXCkey=2
_2z(z,254,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,258,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
var x5=_oz(z,263,t1,aZ,gg)
var o6=_gd(x[1],x5,e_,d_)
if(o6){
var f7=_1z(z,262,t1,aZ,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[1],26,1076)
return e2
}
oX.wxXCkey=2
_2z(z,260,lY,e,s,gg,oX,'item','index','index')
}
else if(_oz(z,264,e,s,gg)){xC.wxVkey=4
var c8=_v()
_(xC,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,269,cAB,o0,gg)
var eFB=_gd(x[1],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,268,cAB,o0,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[1],26,1622)
return oBB
}
c8.wxXCkey=2
_2z(z,266,h9,e,s,gg,c8,'item','index','index')
}
else if(_oz(z,270,e,s,gg)){xC.wxVkey=5
var oHB=_v()
_(xC,oHB)
var xIB=_oz(z,272,e,s,gg)
var oJB=_gd(x[1],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,271,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[1],26,1763)
}
else if(_oz(z,273,e,s,gg)){xC.wxVkey=6
var cLB=_v()
_(xC,cLB)
var hMB=_oz(z,275,e,s,gg)
var oNB=_gd(x[1],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,274,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[1],26,1858)
}
else if(_oz(z,276,e,s,gg)){xC.wxVkey=7
var oPB=_mz(z,'view',['bindtap',277,'class',1,'data-src',2,'style',3],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
var oXB=_oz(z,285,eTB,tSB,gg)
var fYB=_gd(x[1],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,284,eTB,tSB,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[1],26,2165)
return bUB
}
lQB.wxXCkey=2
_2z(z,282,aRB,e,s,gg,lQB,'item','index','index')
_(xC,oPB)
}
else if(_oz(z,286,e,s,gg)){xC.wxVkey=8
var h1B=_v()
_(xC,h1B)
var o2B=_oz(z,287,e,s,gg)
var c3B=_gd(x[1],o2B,e_,d_)
if(c3B){
var o4B={}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[1],26,2272)
}
else if(_oz(z,288,e,s,gg)){xC.wxVkey=9
}
else if(_oz(z,289,e,s,gg)){xC.wxVkey=10
var l5B=_v()
_(xC,l5B)
var a6B=_oz(z,291,e,s,gg)
var t7B=_gd(x[1],a6B,e_,d_)
if(t7B){
var e8B=_1z(z,290,e,s,gg) || {}
var cur_globalf=gg.f
l5B.wxXCkey=3
t7B(e8B,e8B,l5B,gg)
gg.f=cur_globalf
}
else _w(a6B,x[1],26,2449)
}
else if(_oz(z,292,e,s,gg)){xC.wxVkey=11
var b9B=_v()
_(xC,b9B)
var o0B=_oz(z,294,e,s,gg)
var xAC=_gd(x[1],o0B,e_,d_)
if(xAC){
var oBC=_1z(z,293,e,s,gg) || {}
var cur_globalf=gg.f
b9B.wxXCkey=3
xAC(oBC,oBC,b9B,gg)
gg.f=cur_globalf
}
else _w(o0B,x[1],26,2561)
}
else if(_oz(z,295,e,s,gg)){xC.wxVkey=12
var fCC=_v()
_(xC,fCC)
var cDC=_oz(z,297,e,s,gg)
var hEC=_gd(x[1],cDC,e_,d_)
if(hEC){
var oFC=_1z(z,296,e,s,gg) || {}
var cur_globalf=gg.f
fCC.wxXCkey=3
hEC(oFC,oFC,fCC,gg)
gg.f=cur_globalf
}
else _w(cDC,x[1],26,2673)
}
else if(_oz(z,298,e,s,gg)){xC.wxVkey=13
var cGC=_mz(z,'view',['bindtap',299,'class',1,'data-src',2,'style',3],[],e,s,gg)
var oHC=_v()
_(cGC,oHC)
var lIC=function(tKC,aJC,eLC,gg){
var oNC=_v()
_(eLC,oNC)
var xOC=_oz(z,307,tKC,aJC,gg)
var oPC=_gd(x[1],xOC,e_,d_)
if(oPC){
var fQC=_1z(z,306,tKC,aJC,gg) || {}
var cur_globalf=gg.f
oNC.wxXCkey=3
oPC(fQC,fQC,oNC,gg)
gg.f=cur_globalf
}
else _w(xOC,x[1],26,3013)
return eLC
}
oHC.wxXCkey=2
_2z(z,304,lIC,e,s,gg,oHC,'item','index','index')
_(xC,cGC)
}
else if(_oz(z,308,e,s,gg)){xC.wxVkey=14
var cRC=_v()
_(xC,cRC)
if(_oz(z,309,e,s,gg)){cRC.wxVkey=1
var hSC=_v()
_(cRC,hSC)
var oTC=function(oVC,cUC,lWC,gg){
var tYC=_v()
_(lWC,tYC)
var eZC=_oz(z,314,oVC,cUC,gg)
var b1C=_gd(x[1],eZC,e_,d_)
if(b1C){
var o2C=_1z(z,313,oVC,cUC,gg) || {}
var cur_globalf=gg.f
tYC.wxXCkey=3
b1C(o2C,o2C,tYC,gg)
gg.f=cur_globalf
}
else _w(eZC,x[1],26,3361)
return lWC
}
hSC.wxXCkey=2
_2z(z,311,oTC,e,s,gg,hSC,'item','index','index')
}
cRC.wxXCkey=1
}
else if(_oz(z,315,e,s,gg)){xC.wxVkey=15
var x3C=_v()
_(xC,x3C)
if(_oz(z,316,e,s,gg)){x3C.wxVkey=1
var o4C=_v()
_(x3C,o4C)
var f5C=function(h7C,c6C,o8C,gg){
var o0C=_v()
_(o8C,o0C)
var lAD=_oz(z,321,h7C,c6C,gg)
var aBD=_gd(x[1],lAD,e_,d_)
if(aBD){
var tCD=_1z(z,320,h7C,c6C,gg) || {}
var cur_globalf=gg.f
o0C.wxXCkey=3
aBD(tCD,tCD,o0C,gg)
gg.f=cur_globalf
}
else _w(lAD,x[1],26,3680)
return o8C
}
o4C.wxXCkey=2
_2z(z,318,f5C,e,s,gg,o4C,'item','index','index')
}
x3C.wxXCkey=1
}
else{xC.wxVkey=16
var eDD=_v()
_(xC,eDD)
var bED=function(xGD,oFD,oHD,gg){
var cJD=_v()
_(oHD,cJD)
var hKD=_oz(z,326,xGD,oFD,gg)
var oLD=_gd(x[1],hKD,e_,d_)
if(oLD){
var cMD=_1z(z,325,xGD,oFD,gg) || {}
var cur_globalf=gg.f
cJD.wxXCkey=3
oLD(cMD,cMD,cJD,gg)
gg.f=cur_globalf
}
else _w(hKD,x[1],26,3927)
return oHD
}
eDD.wxXCkey=2
_2z(z,323,bED,e,s,gg,eDD,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,327,e,s,gg)){oB.wxVkey=2
var oND=_v()
_(oB,oND)
var lOD=_oz(z,329,e,s,gg)
var aPD=_gd(x[1],lOD,e_,d_)
if(aPD){
var tQD=_1z(z,328,e,s,gg) || {}
var cur_globalf=gg.f
oND.wxXCkey=3
aPD(tQD,tQD,oND,gg)
gg.f=cur_globalf
}
else _w(lOD,x[1],26,4037)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["wxParse3"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParse3'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,331,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,332,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,337,hG,cF,gg)
var aL=_gd(x[1],lK,e_,d_)
if(aL){
var tM=_1z(z,336,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[1],28,227)
return oH
}
oD.wxXCkey=2
_2z(z,334,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,338,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,343,xQ,oP,gg)
var oV=_gd(x[1],hU,e_,d_)
if(oV){
var cW=_1z(z,342,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[1],28,571)
return oR
}
eN.wxXCkey=2
_2z(z,340,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,344,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
var x5=_oz(z,349,t1,aZ,gg)
var o6=_gd(x[1],x5,e_,d_)
if(o6){
var f7=_1z(z,348,t1,aZ,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[1],28,1076)
return e2
}
oX.wxXCkey=2
_2z(z,346,lY,e,s,gg,oX,'item','index','index')
}
else if(_oz(z,350,e,s,gg)){xC.wxVkey=4
var c8=_v()
_(xC,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,355,cAB,o0,gg)
var eFB=_gd(x[1],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,354,cAB,o0,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[1],28,1622)
return oBB
}
c8.wxXCkey=2
_2z(z,352,h9,e,s,gg,c8,'item','index','index')
}
else if(_oz(z,356,e,s,gg)){xC.wxVkey=5
var oHB=_v()
_(xC,oHB)
var xIB=_oz(z,358,e,s,gg)
var oJB=_gd(x[1],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,357,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[1],28,1763)
}
else if(_oz(z,359,e,s,gg)){xC.wxVkey=6
var cLB=_v()
_(xC,cLB)
var hMB=_oz(z,361,e,s,gg)
var oNB=_gd(x[1],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,360,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[1],28,1858)
}
else if(_oz(z,362,e,s,gg)){xC.wxVkey=7
var oPB=_mz(z,'view',['bindtap',363,'class',1,'data-src',2,'style',3],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
var oXB=_oz(z,371,eTB,tSB,gg)
var fYB=_gd(x[1],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,370,eTB,tSB,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[1],28,2165)
return bUB
}
lQB.wxXCkey=2
_2z(z,368,aRB,e,s,gg,lQB,'item','index','index')
_(xC,oPB)
}
else if(_oz(z,372,e,s,gg)){xC.wxVkey=8
var h1B=_v()
_(xC,h1B)
var o2B=_oz(z,373,e,s,gg)
var c3B=_gd(x[1],o2B,e_,d_)
if(c3B){
var o4B={}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[1],28,2272)
}
else if(_oz(z,374,e,s,gg)){xC.wxVkey=9
}
else if(_oz(z,375,e,s,gg)){xC.wxVkey=10
var l5B=_v()
_(xC,l5B)
var a6B=_oz(z,377,e,s,gg)
var t7B=_gd(x[1],a6B,e_,d_)
if(t7B){
var e8B=_1z(z,376,e,s,gg) || {}
var cur_globalf=gg.f
l5B.wxXCkey=3
t7B(e8B,e8B,l5B,gg)
gg.f=cur_globalf
}
else _w(a6B,x[1],28,2449)
}
else if(_oz(z,378,e,s,gg)){xC.wxVkey=11
var b9B=_v()
_(xC,b9B)
var o0B=_oz(z,380,e,s,gg)
var xAC=_gd(x[1],o0B,e_,d_)
if(xAC){
var oBC=_1z(z,379,e,s,gg) || {}
var cur_globalf=gg.f
b9B.wxXCkey=3
xAC(oBC,oBC,b9B,gg)
gg.f=cur_globalf
}
else _w(o0B,x[1],28,2561)
}
else if(_oz(z,381,e,s,gg)){xC.wxVkey=12
var fCC=_v()
_(xC,fCC)
var cDC=function(oFC,hEC,cGC,gg){
var lIC=_v()
_(cGC,lIC)
var aJC=_oz(z,386,oFC,hEC,gg)
var tKC=_gd(x[1],aJC,e_,d_)
if(tKC){
var eLC=_1z(z,385,oFC,hEC,gg) || {}
var cur_globalf=gg.f
lIC.wxXCkey=3
tKC(eLC,eLC,lIC,gg)
gg.f=cur_globalf
}
else _w(aJC,x[1],28,2816)
return cGC
}
fCC.wxXCkey=2
_2z(z,383,cDC,e,s,gg,fCC,'item','index','index')
}
else{xC.wxVkey=13
var bMC=_v()
_(xC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_v()
_(fQC,hSC)
var oTC=_oz(z,391,oPC,xOC,gg)
var cUC=_gd(x[1],oTC,e_,d_)
if(cUC){
var oVC=_1z(z,390,oPC,xOC,gg) || {}
var cur_globalf=gg.f
hSC.wxXCkey=3
cUC(oVC,oVC,hSC,gg)
gg.f=cur_globalf
}
else _w(oTC,x[1],28,3063)
return fQC
}
bMC.wxXCkey=2
_2z(z,388,oNC,e,s,gg,bMC,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,392,e,s,gg)){oB.wxVkey=2
var lWC=_v()
_(oB,lWC)
var aXC=_oz(z,394,e,s,gg)
var tYC=_gd(x[1],aXC,e_,d_)
if(tYC){
var eZC=_1z(z,393,e,s,gg) || {}
var cur_globalf=gg.f
lWC.wxXCkey=3
tYC(eZC,eZC,lWC,gg)
gg.f=cur_globalf
}
else _w(aXC,x[1],28,3173)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["wxParse4"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParse4'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,396,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,397,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,402,hG,cF,gg)
var aL=_gd(x[1],lK,e_,d_)
if(aL){
var tM=_1z(z,401,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[1],30,227)
return oH
}
oD.wxXCkey=2
_2z(z,399,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,403,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,408,xQ,oP,gg)
var oV=_gd(x[1],hU,e_,d_)
if(oV){
var cW=_1z(z,407,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[1],30,571)
return oR
}
eN.wxXCkey=2
_2z(z,405,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,409,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
var x5=_oz(z,414,t1,aZ,gg)
var o6=_gd(x[1],x5,e_,d_)
if(o6){
var f7=_1z(z,413,t1,aZ,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[1],30,1076)
return e2
}
oX.wxXCkey=2
_2z(z,411,lY,e,s,gg,oX,'item','index','index')
}
else if(_oz(z,415,e,s,gg)){xC.wxVkey=4
var c8=_v()
_(xC,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,420,cAB,o0,gg)
var eFB=_gd(x[1],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,419,cAB,o0,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[1],30,1622)
return oBB
}
c8.wxXCkey=2
_2z(z,417,h9,e,s,gg,c8,'item','index','index')
}
else if(_oz(z,421,e,s,gg)){xC.wxVkey=5
var oHB=_v()
_(xC,oHB)
var xIB=_oz(z,423,e,s,gg)
var oJB=_gd(x[1],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,422,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[1],30,1763)
}
else if(_oz(z,424,e,s,gg)){xC.wxVkey=6
var cLB=_v()
_(xC,cLB)
var hMB=_oz(z,426,e,s,gg)
var oNB=_gd(x[1],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,425,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[1],30,1858)
}
else if(_oz(z,427,e,s,gg)){xC.wxVkey=7
var oPB=_mz(z,'view',['bindtap',428,'class',1,'data-src',2,'style',3],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
var oXB=_oz(z,436,eTB,tSB,gg)
var fYB=_gd(x[1],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,435,eTB,tSB,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[1],30,2165)
return bUB
}
lQB.wxXCkey=2
_2z(z,433,aRB,e,s,gg,lQB,'item','index','index')
_(xC,oPB)
}
else if(_oz(z,437,e,s,gg)){xC.wxVkey=8
var h1B=_v()
_(xC,h1B)
var o2B=_oz(z,438,e,s,gg)
var c3B=_gd(x[1],o2B,e_,d_)
if(c3B){
var o4B={}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[1],30,2272)
}
else if(_oz(z,439,e,s,gg)){xC.wxVkey=9
}
else if(_oz(z,440,e,s,gg)){xC.wxVkey=10
var l5B=_v()
_(xC,l5B)
var a6B=_oz(z,442,e,s,gg)
var t7B=_gd(x[1],a6B,e_,d_)
if(t7B){
var e8B=_1z(z,441,e,s,gg) || {}
var cur_globalf=gg.f
l5B.wxXCkey=3
t7B(e8B,e8B,l5B,gg)
gg.f=cur_globalf
}
else _w(a6B,x[1],30,2449)
}
else if(_oz(z,443,e,s,gg)){xC.wxVkey=11
var b9B=_v()
_(xC,b9B)
var o0B=_oz(z,445,e,s,gg)
var xAC=_gd(x[1],o0B,e_,d_)
if(xAC){
var oBC=_1z(z,444,e,s,gg) || {}
var cur_globalf=gg.f
b9B.wxXCkey=3
xAC(oBC,oBC,b9B,gg)
gg.f=cur_globalf
}
else _w(o0B,x[1],30,2561)
}
else if(_oz(z,446,e,s,gg)){xC.wxVkey=12
var fCC=_v()
_(xC,fCC)
var cDC=function(oFC,hEC,cGC,gg){
var lIC=_v()
_(cGC,lIC)
var aJC=_oz(z,451,oFC,hEC,gg)
var tKC=_gd(x[1],aJC,e_,d_)
if(tKC){
var eLC=_1z(z,450,oFC,hEC,gg) || {}
var cur_globalf=gg.f
lIC.wxXCkey=3
tKC(eLC,eLC,lIC,gg)
gg.f=cur_globalf
}
else _w(aJC,x[1],30,2816)
return cGC
}
fCC.wxXCkey=2
_2z(z,448,cDC,e,s,gg,fCC,'item','index','index')
}
else{xC.wxVkey=13
var bMC=_v()
_(xC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_v()
_(fQC,hSC)
var oTC=_oz(z,456,oPC,xOC,gg)
var cUC=_gd(x[1],oTC,e_,d_)
if(cUC){
var oVC=_1z(z,455,oPC,xOC,gg) || {}
var cur_globalf=gg.f
hSC.wxXCkey=3
cUC(oVC,oVC,hSC,gg)
gg.f=cur_globalf
}
else _w(oTC,x[1],30,3063)
return fQC
}
bMC.wxXCkey=2
_2z(z,453,oNC,e,s,gg,bMC,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,457,e,s,gg)){oB.wxVkey=2
var lWC=_v()
_(oB,lWC)
var aXC=_oz(z,459,e,s,gg)
var tYC=_gd(x[1],aXC,e_,d_)
if(tYC){
var eZC=_1z(z,458,e,s,gg) || {}
var cur_globalf=gg.f
lWC.wxXCkey=3
tYC(eZC,eZC,lWC,gg)
gg.f=cur_globalf
}
else _w(aXC,x[1],30,3173)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["wxParse5"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParse5'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,461,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,462,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,467,hG,cF,gg)
var aL=_gd(x[1],lK,e_,d_)
if(aL){
var tM=_1z(z,466,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[1],32,227)
return oH
}
oD.wxXCkey=2
_2z(z,464,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,468,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,473,xQ,oP,gg)
var oV=_gd(x[1],hU,e_,d_)
if(oV){
var cW=_1z(z,472,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[1],32,571)
return oR
}
eN.wxXCkey=2
_2z(z,470,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,474,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
var x5=_oz(z,479,t1,aZ,gg)
var o6=_gd(x[1],x5,e_,d_)
if(o6){
var f7=_1z(z,478,t1,aZ,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[1],32,1076)
return e2
}
oX.wxXCkey=2
_2z(z,476,lY,e,s,gg,oX,'item','index','index')
}
else if(_oz(z,480,e,s,gg)){xC.wxVkey=4
var c8=_v()
_(xC,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,485,cAB,o0,gg)
var eFB=_gd(x[1],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,484,cAB,o0,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[1],32,1622)
return oBB
}
c8.wxXCkey=2
_2z(z,482,h9,e,s,gg,c8,'item','index','index')
}
else if(_oz(z,486,e,s,gg)){xC.wxVkey=5
var oHB=_v()
_(xC,oHB)
var xIB=_oz(z,488,e,s,gg)
var oJB=_gd(x[1],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,487,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[1],32,1763)
}
else if(_oz(z,489,e,s,gg)){xC.wxVkey=6
var cLB=_v()
_(xC,cLB)
var hMB=_oz(z,491,e,s,gg)
var oNB=_gd(x[1],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,490,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[1],32,1858)
}
else if(_oz(z,492,e,s,gg)){xC.wxVkey=7
var oPB=_mz(z,'view',['bindtap',493,'class',1,'data-src',2,'style',3],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
var oXB=_oz(z,501,eTB,tSB,gg)
var fYB=_gd(x[1],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,500,eTB,tSB,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[1],32,2165)
return bUB
}
lQB.wxXCkey=2
_2z(z,498,aRB,e,s,gg,lQB,'item','index','index')
_(xC,oPB)
}
else if(_oz(z,502,e,s,gg)){xC.wxVkey=8
var h1B=_v()
_(xC,h1B)
var o2B=_oz(z,503,e,s,gg)
var c3B=_gd(x[1],o2B,e_,d_)
if(c3B){
var o4B={}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[1],32,2272)
}
else if(_oz(z,504,e,s,gg)){xC.wxVkey=9
}
else if(_oz(z,505,e,s,gg)){xC.wxVkey=10
var l5B=_v()
_(xC,l5B)
var a6B=_oz(z,507,e,s,gg)
var t7B=_gd(x[1],a6B,e_,d_)
if(t7B){
var e8B=_1z(z,506,e,s,gg) || {}
var cur_globalf=gg.f
l5B.wxXCkey=3
t7B(e8B,e8B,l5B,gg)
gg.f=cur_globalf
}
else _w(a6B,x[1],32,2449)
}
else if(_oz(z,508,e,s,gg)){xC.wxVkey=11
var b9B=_v()
_(xC,b9B)
var o0B=_oz(z,510,e,s,gg)
var xAC=_gd(x[1],o0B,e_,d_)
if(xAC){
var oBC=_1z(z,509,e,s,gg) || {}
var cur_globalf=gg.f
b9B.wxXCkey=3
xAC(oBC,oBC,b9B,gg)
gg.f=cur_globalf
}
else _w(o0B,x[1],32,2561)
}
else if(_oz(z,511,e,s,gg)){xC.wxVkey=12
var fCC=_v()
_(xC,fCC)
var cDC=function(oFC,hEC,cGC,gg){
var lIC=_v()
_(cGC,lIC)
var aJC=_oz(z,516,oFC,hEC,gg)
var tKC=_gd(x[1],aJC,e_,d_)
if(tKC){
var eLC=_1z(z,515,oFC,hEC,gg) || {}
var cur_globalf=gg.f
lIC.wxXCkey=3
tKC(eLC,eLC,lIC,gg)
gg.f=cur_globalf
}
else _w(aJC,x[1],32,2816)
return cGC
}
fCC.wxXCkey=2
_2z(z,513,cDC,e,s,gg,fCC,'item','index','index')
}
else{xC.wxVkey=13
var bMC=_v()
_(xC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_v()
_(fQC,hSC)
var oTC=_oz(z,521,oPC,xOC,gg)
var cUC=_gd(x[1],oTC,e_,d_)
if(cUC){
var oVC=_1z(z,520,oPC,xOC,gg) || {}
var cur_globalf=gg.f
hSC.wxXCkey=3
cUC(oVC,oVC,hSC,gg)
gg.f=cur_globalf
}
else _w(oTC,x[1],32,3063)
return fQC
}
bMC.wxXCkey=2
_2z(z,518,oNC,e,s,gg,bMC,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,522,e,s,gg)){oB.wxVkey=2
var lWC=_v()
_(oB,lWC)
var aXC=_oz(z,524,e,s,gg)
var tYC=_gd(x[1],aXC,e_,d_)
if(tYC){
var eZC=_1z(z,523,e,s,gg) || {}
var cur_globalf=gg.f
lWC.wxXCkey=3
tYC(eZC,eZC,lWC,gg)
gg.f=cur_globalf
}
else _w(aXC,x[1],32,3173)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["wxParse6"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParse6'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,526,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,527,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,532,hG,cF,gg)
var aL=_gd(x[1],lK,e_,d_)
if(aL){
var tM=_1z(z,531,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[1],34,227)
return oH
}
oD.wxXCkey=2
_2z(z,529,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,533,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,538,xQ,oP,gg)
var oV=_gd(x[1],hU,e_,d_)
if(oV){
var cW=_1z(z,537,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[1],34,571)
return oR
}
eN.wxXCkey=2
_2z(z,535,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,539,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
var x5=_oz(z,544,t1,aZ,gg)
var o6=_gd(x[1],x5,e_,d_)
if(o6){
var f7=_1z(z,543,t1,aZ,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[1],34,1076)
return e2
}
oX.wxXCkey=2
_2z(z,541,lY,e,s,gg,oX,'item','index','index')
}
else if(_oz(z,545,e,s,gg)){xC.wxVkey=4
var c8=_v()
_(xC,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,550,cAB,o0,gg)
var eFB=_gd(x[1],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,549,cAB,o0,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[1],34,1622)
return oBB
}
c8.wxXCkey=2
_2z(z,547,h9,e,s,gg,c8,'item','index','index')
}
else if(_oz(z,551,e,s,gg)){xC.wxVkey=5
var oHB=_v()
_(xC,oHB)
var xIB=_oz(z,553,e,s,gg)
var oJB=_gd(x[1],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,552,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[1],34,1763)
}
else if(_oz(z,554,e,s,gg)){xC.wxVkey=6
var cLB=_v()
_(xC,cLB)
var hMB=_oz(z,556,e,s,gg)
var oNB=_gd(x[1],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,555,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[1],34,1858)
}
else if(_oz(z,557,e,s,gg)){xC.wxVkey=7
var oPB=_mz(z,'view',['bindtap',558,'class',1,'data-src',2,'style',3],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
var oXB=_oz(z,566,eTB,tSB,gg)
var fYB=_gd(x[1],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,565,eTB,tSB,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[1],34,2165)
return bUB
}
lQB.wxXCkey=2
_2z(z,563,aRB,e,s,gg,lQB,'item','index','index')
_(xC,oPB)
}
else if(_oz(z,567,e,s,gg)){xC.wxVkey=8
var h1B=_v()
_(xC,h1B)
var o2B=_oz(z,568,e,s,gg)
var c3B=_gd(x[1],o2B,e_,d_)
if(c3B){
var o4B={}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[1],34,2272)
}
else if(_oz(z,569,e,s,gg)){xC.wxVkey=9
}
else if(_oz(z,570,e,s,gg)){xC.wxVkey=10
var l5B=_v()
_(xC,l5B)
var a6B=_oz(z,572,e,s,gg)
var t7B=_gd(x[1],a6B,e_,d_)
if(t7B){
var e8B=_1z(z,571,e,s,gg) || {}
var cur_globalf=gg.f
l5B.wxXCkey=3
t7B(e8B,e8B,l5B,gg)
gg.f=cur_globalf
}
else _w(a6B,x[1],34,2449)
}
else if(_oz(z,573,e,s,gg)){xC.wxVkey=11
var b9B=_v()
_(xC,b9B)
var o0B=_oz(z,575,e,s,gg)
var xAC=_gd(x[1],o0B,e_,d_)
if(xAC){
var oBC=_1z(z,574,e,s,gg) || {}
var cur_globalf=gg.f
b9B.wxXCkey=3
xAC(oBC,oBC,b9B,gg)
gg.f=cur_globalf
}
else _w(o0B,x[1],34,2561)
}
else if(_oz(z,576,e,s,gg)){xC.wxVkey=12
var fCC=_v()
_(xC,fCC)
var cDC=function(oFC,hEC,cGC,gg){
var lIC=_v()
_(cGC,lIC)
var aJC=_oz(z,581,oFC,hEC,gg)
var tKC=_gd(x[1],aJC,e_,d_)
if(tKC){
var eLC=_1z(z,580,oFC,hEC,gg) || {}
var cur_globalf=gg.f
lIC.wxXCkey=3
tKC(eLC,eLC,lIC,gg)
gg.f=cur_globalf
}
else _w(aJC,x[1],34,2816)
return cGC
}
fCC.wxXCkey=2
_2z(z,578,cDC,e,s,gg,fCC,'item','index','index')
}
else{xC.wxVkey=13
var bMC=_v()
_(xC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_v()
_(fQC,hSC)
var oTC=_oz(z,586,oPC,xOC,gg)
var cUC=_gd(x[1],oTC,e_,d_)
if(cUC){
var oVC=_1z(z,585,oPC,xOC,gg) || {}
var cur_globalf=gg.f
hSC.wxXCkey=3
cUC(oVC,oVC,hSC,gg)
gg.f=cur_globalf
}
else _w(oTC,x[1],34,3063)
return fQC
}
bMC.wxXCkey=2
_2z(z,583,oNC,e,s,gg,bMC,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,587,e,s,gg)){oB.wxVkey=2
var lWC=_v()
_(oB,lWC)
var aXC=_oz(z,589,e,s,gg)
var tYC=_gd(x[1],aXC,e_,d_)
if(tYC){
var eZC=_1z(z,588,e,s,gg) || {}
var cur_globalf=gg.f
lWC.wxXCkey=3
tYC(eZC,eZC,lWC,gg)
gg.f=cur_globalf
}
else _w(aXC,x[1],34,3173)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["wxParse7"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParse7'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,591,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,592,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,597,hG,cF,gg)
var aL=_gd(x[1],lK,e_,d_)
if(aL){
var tM=_1z(z,596,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[1],37,227)
return oH
}
oD.wxXCkey=2
_2z(z,594,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,598,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,603,xQ,oP,gg)
var oV=_gd(x[1],hU,e_,d_)
if(oV){
var cW=_1z(z,602,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[1],37,571)
return oR
}
eN.wxXCkey=2
_2z(z,600,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,604,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
var x5=_oz(z,609,t1,aZ,gg)
var o6=_gd(x[1],x5,e_,d_)
if(o6){
var f7=_1z(z,608,t1,aZ,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[1],37,1076)
return e2
}
oX.wxXCkey=2
_2z(z,606,lY,e,s,gg,oX,'item','index','index')
}
else if(_oz(z,610,e,s,gg)){xC.wxVkey=4
var c8=_v()
_(xC,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,615,cAB,o0,gg)
var eFB=_gd(x[1],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,614,cAB,o0,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[1],37,1622)
return oBB
}
c8.wxXCkey=2
_2z(z,612,h9,e,s,gg,c8,'item','index','index')
}
else if(_oz(z,616,e,s,gg)){xC.wxVkey=5
var oHB=_v()
_(xC,oHB)
var xIB=_oz(z,618,e,s,gg)
var oJB=_gd(x[1],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,617,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[1],37,1763)
}
else if(_oz(z,619,e,s,gg)){xC.wxVkey=6
var cLB=_v()
_(xC,cLB)
var hMB=_oz(z,621,e,s,gg)
var oNB=_gd(x[1],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,620,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[1],37,1858)
}
else if(_oz(z,622,e,s,gg)){xC.wxVkey=7
var oPB=_mz(z,'view',['bindtap',623,'class',1,'data-src',2,'style',3],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
var oXB=_oz(z,631,eTB,tSB,gg)
var fYB=_gd(x[1],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,630,eTB,tSB,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[1],37,2165)
return bUB
}
lQB.wxXCkey=2
_2z(z,628,aRB,e,s,gg,lQB,'item','index','index')
_(xC,oPB)
}
else if(_oz(z,632,e,s,gg)){xC.wxVkey=8
var h1B=_v()
_(xC,h1B)
var o2B=_oz(z,633,e,s,gg)
var c3B=_gd(x[1],o2B,e_,d_)
if(c3B){
var o4B={}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[1],37,2272)
}
else if(_oz(z,634,e,s,gg)){xC.wxVkey=9
var l5B=_v()
_(xC,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_v()
_(b9B,xAC)
var oBC=_oz(z,639,e8B,t7B,gg)
var fCC=_gd(x[1],oBC,e_,d_)
if(fCC){
var cDC=_1z(z,638,e8B,t7B,gg) || {}
var cur_globalf=gg.f
xAC.wxXCkey=3
fCC(cDC,cDC,xAC,gg)
gg.f=cur_globalf
}
else _w(oBC,x[1],37,2510)
return b9B
}
l5B.wxXCkey=2
_2z(z,636,a6B,e,s,gg,l5B,'item','index','index')
}
else{xC.wxVkey=10
var hEC=_v()
_(xC,hEC)
var oFC=function(oHC,cGC,lIC,gg){
var tKC=_v()
_(lIC,tKC)
var eLC=_oz(z,644,oHC,cGC,gg)
var bMC=_gd(x[1],eLC,e_,d_)
if(bMC){
var oNC=_1z(z,643,oHC,cGC,gg) || {}
var cur_globalf=gg.f
tKC.wxXCkey=3
bMC(oNC,oNC,tKC,gg)
gg.f=cur_globalf
}
else _w(eLC,x[1],37,2757)
return lIC
}
hEC.wxXCkey=2
_2z(z,641,oFC,e,s,gg,hEC,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,645,e,s,gg)){oB.wxVkey=2
var xOC=_v()
_(oB,xOC)
var oPC=_oz(z,647,e,s,gg)
var fQC=_gd(x[1],oPC,e_,d_)
if(fQC){
var cRC=_1z(z,646,e,s,gg) || {}
var cur_globalf=gg.f
xOC.wxXCkey=3
fQC(cRC,cRC,xOC,gg)
gg.f=cur_globalf
}
else _w(oPC,x[1],37,2867)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["wxParse8"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParse8'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,649,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,650,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,655,hG,cF,gg)
var aL=_gd(x[1],lK,e_,d_)
if(aL){
var tM=_1z(z,654,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[1],39,227)
return oH
}
oD.wxXCkey=2
_2z(z,652,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,656,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,661,xQ,oP,gg)
var oV=_gd(x[1],hU,e_,d_)
if(oV){
var cW=_1z(z,660,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[1],39,571)
return oR
}
eN.wxXCkey=2
_2z(z,658,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,662,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
var x5=_oz(z,667,t1,aZ,gg)
var o6=_gd(x[1],x5,e_,d_)
if(o6){
var f7=_1z(z,666,t1,aZ,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[1],39,1076)
return e2
}
oX.wxXCkey=2
_2z(z,664,lY,e,s,gg,oX,'item','index','index')
}
else if(_oz(z,668,e,s,gg)){xC.wxVkey=4
var c8=_v()
_(xC,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,673,cAB,o0,gg)
var eFB=_gd(x[1],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,672,cAB,o0,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[1],39,1622)
return oBB
}
c8.wxXCkey=2
_2z(z,670,h9,e,s,gg,c8,'item','index','index')
}
else if(_oz(z,674,e,s,gg)){xC.wxVkey=5
var oHB=_v()
_(xC,oHB)
var xIB=_oz(z,676,e,s,gg)
var oJB=_gd(x[1],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,675,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[1],39,1763)
}
else if(_oz(z,677,e,s,gg)){xC.wxVkey=6
var cLB=_v()
_(xC,cLB)
var hMB=_oz(z,679,e,s,gg)
var oNB=_gd(x[1],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,678,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[1],39,1858)
}
else if(_oz(z,680,e,s,gg)){xC.wxVkey=7
var oPB=_mz(z,'view',['bindtap',681,'class',1,'data-src',2,'style',3],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
var oXB=_oz(z,689,eTB,tSB,gg)
var fYB=_gd(x[1],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,688,eTB,tSB,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[1],39,2165)
return bUB
}
lQB.wxXCkey=2
_2z(z,686,aRB,e,s,gg,lQB,'item','index','index')
_(xC,oPB)
}
else if(_oz(z,690,e,s,gg)){xC.wxVkey=8
var h1B=_v()
_(xC,h1B)
var o2B=_oz(z,691,e,s,gg)
var c3B=_gd(x[1],o2B,e_,d_)
if(c3B){
var o4B={}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[1],39,2272)
}
else if(_oz(z,692,e,s,gg)){xC.wxVkey=9
var l5B=_v()
_(xC,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_v()
_(b9B,xAC)
var oBC=_oz(z,697,e8B,t7B,gg)
var fCC=_gd(x[1],oBC,e_,d_)
if(fCC){
var cDC=_1z(z,696,e8B,t7B,gg) || {}
var cur_globalf=gg.f
xAC.wxXCkey=3
fCC(cDC,cDC,xAC,gg)
gg.f=cur_globalf
}
else _w(oBC,x[1],39,2510)
return b9B
}
l5B.wxXCkey=2
_2z(z,694,a6B,e,s,gg,l5B,'item','index','index')
}
else{xC.wxVkey=10
var hEC=_v()
_(xC,hEC)
var oFC=function(oHC,cGC,lIC,gg){
var tKC=_v()
_(lIC,tKC)
var eLC=_oz(z,702,oHC,cGC,gg)
var bMC=_gd(x[1],eLC,e_,d_)
if(bMC){
var oNC=_1z(z,701,oHC,cGC,gg) || {}
var cur_globalf=gg.f
tKC.wxXCkey=3
bMC(oNC,oNC,tKC,gg)
gg.f=cur_globalf
}
else _w(eLC,x[1],39,2757)
return lIC
}
hEC.wxXCkey=2
_2z(z,699,oFC,e,s,gg,hEC,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,703,e,s,gg)){oB.wxVkey=2
var xOC=_v()
_(oB,xOC)
var oPC=_oz(z,705,e,s,gg)
var fQC=_gd(x[1],oPC,e_,d_)
if(fQC){
var cRC=_1z(z,704,e,s,gg) || {}
var cur_globalf=gg.f
xOC.wxXCkey=3
fQC(cRC,cRC,xOC,gg)
gg.f=cur_globalf
}
else _w(oPC,x[1],39,2867)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["wxParse9"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParse9'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,707,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,708,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,713,hG,cF,gg)
var aL=_gd(x[1],lK,e_,d_)
if(aL){
var tM=_1z(z,712,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[1],41,227)
return oH
}
oD.wxXCkey=2
_2z(z,710,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,714,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,719,xQ,oP,gg)
var oV=_gd(x[1],hU,e_,d_)
if(oV){
var cW=_1z(z,718,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[1],41,572)
return oR
}
eN.wxXCkey=2
_2z(z,716,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,720,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
var x5=_oz(z,725,t1,aZ,gg)
var o6=_gd(x[1],x5,e_,d_)
if(o6){
var f7=_1z(z,724,t1,aZ,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[1],41,1078)
return e2
}
oX.wxXCkey=2
_2z(z,722,lY,e,s,gg,oX,'item','index','index')
}
else if(_oz(z,726,e,s,gg)){xC.wxVkey=4
var c8=_v()
_(xC,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,731,cAB,o0,gg)
var eFB=_gd(x[1],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,730,cAB,o0,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[1],41,1625)
return oBB
}
c8.wxXCkey=2
_2z(z,728,h9,e,s,gg,c8,'item','index','index')
}
else if(_oz(z,732,e,s,gg)){xC.wxVkey=5
var oHB=_v()
_(xC,oHB)
var xIB=_oz(z,734,e,s,gg)
var oJB=_gd(x[1],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,733,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[1],41,1767)
}
else if(_oz(z,735,e,s,gg)){xC.wxVkey=6
var cLB=_v()
_(xC,cLB)
var hMB=_oz(z,737,e,s,gg)
var oNB=_gd(x[1],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,736,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[1],41,1862)
}
else if(_oz(z,738,e,s,gg)){xC.wxVkey=7
var oPB=_mz(z,'view',['bindtap',739,'class',1,'data-src',2,'style',3],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
var oXB=_oz(z,747,eTB,tSB,gg)
var fYB=_gd(x[1],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,746,eTB,tSB,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[1],41,2169)
return bUB
}
lQB.wxXCkey=2
_2z(z,744,aRB,e,s,gg,lQB,'item','index','index')
_(xC,oPB)
}
else if(_oz(z,748,e,s,gg)){xC.wxVkey=8
var h1B=_v()
_(xC,h1B)
var o2B=_oz(z,749,e,s,gg)
var c3B=_gd(x[1],o2B,e_,d_)
if(c3B){
var o4B={}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[1],41,2277)
}
else if(_oz(z,750,e,s,gg)){xC.wxVkey=9
var l5B=_v()
_(xC,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_v()
_(b9B,xAC)
var oBC=_oz(z,755,e8B,t7B,gg)
var fCC=_gd(x[1],oBC,e_,d_)
if(fCC){
var cDC=_1z(z,754,e8B,t7B,gg) || {}
var cur_globalf=gg.f
xAC.wxXCkey=3
fCC(cDC,cDC,xAC,gg)
gg.f=cur_globalf
}
else _w(oBC,x[1],41,2515)
return b9B
}
l5B.wxXCkey=2
_2z(z,752,a6B,e,s,gg,l5B,'item','index','index')
}
else{xC.wxVkey=10
var hEC=_v()
_(xC,hEC)
var oFC=function(oHC,cGC,lIC,gg){
var tKC=_v()
_(lIC,tKC)
var eLC=_oz(z,760,oHC,cGC,gg)
var bMC=_gd(x[1],eLC,e_,d_)
if(bMC){
var oNC=_1z(z,759,oHC,cGC,gg) || {}
var cur_globalf=gg.f
tKC.wxXCkey=3
bMC(oNC,oNC,tKC,gg)
gg.f=cur_globalf
}
else _w(eLC,x[1],41,2763)
return lIC
}
hEC.wxXCkey=2
_2z(z,757,oFC,e,s,gg,hEC,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,761,e,s,gg)){oB.wxVkey=2
var xOC=_v()
_(oB,xOC)
var oPC=_oz(z,763,e,s,gg)
var fQC=_gd(x[1],oPC,e_,d_)
if(fQC){
var cRC=_1z(z,762,e,s,gg) || {}
var cur_globalf=gg.f
xOC.wxXCkey=3
fQC(cRC,cRC,xOC,gg)
gg.f=cur_globalf
}
else _w(oPC,x[1],41,2874)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["wxParse10"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParse10'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,765,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,766,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,771,hG,cF,gg)
var aL=_gd(x[1],lK,e_,d_)
if(aL){
var tM=_1z(z,770,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[1],43,228)
return oH
}
oD.wxXCkey=2
_2z(z,768,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,772,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,777,xQ,oP,gg)
var oV=_gd(x[1],hU,e_,d_)
if(oV){
var cW=_1z(z,776,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[1],43,573)
return oR
}
eN.wxXCkey=2
_2z(z,774,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,778,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
var x5=_oz(z,783,t1,aZ,gg)
var o6=_gd(x[1],x5,e_,d_)
if(o6){
var f7=_1z(z,782,t1,aZ,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[1],43,1079)
return e2
}
oX.wxXCkey=2
_2z(z,780,lY,e,s,gg,oX,'item','index','index')
}
else if(_oz(z,784,e,s,gg)){xC.wxVkey=4
var c8=_v()
_(xC,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,789,cAB,o0,gg)
var eFB=_gd(x[1],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,788,cAB,o0,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[1],43,1626)
return oBB
}
c8.wxXCkey=2
_2z(z,786,h9,e,s,gg,c8,'item','index','index')
}
else if(_oz(z,790,e,s,gg)){xC.wxVkey=5
var oHB=_v()
_(xC,oHB)
var xIB=_oz(z,792,e,s,gg)
var oJB=_gd(x[1],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,791,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[1],43,1768)
}
else if(_oz(z,793,e,s,gg)){xC.wxVkey=6
var cLB=_v()
_(xC,cLB)
var hMB=_oz(z,795,e,s,gg)
var oNB=_gd(x[1],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,794,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[1],43,1863)
}
else if(_oz(z,796,e,s,gg)){xC.wxVkey=7
var oPB=_mz(z,'view',['bindtap',797,'class',1,'data-src',2,'style',3],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
var oXB=_oz(z,805,eTB,tSB,gg)
var fYB=_gd(x[1],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,804,eTB,tSB,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[1],43,2170)
return bUB
}
lQB.wxXCkey=2
_2z(z,802,aRB,e,s,gg,lQB,'item','index','index')
_(xC,oPB)
}
else if(_oz(z,806,e,s,gg)){xC.wxVkey=8
var h1B=_v()
_(xC,h1B)
var o2B=_oz(z,807,e,s,gg)
var c3B=_gd(x[1],o2B,e_,d_)
if(c3B){
var o4B={}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[1],43,2278)
}
else if(_oz(z,808,e,s,gg)){xC.wxVkey=9
var l5B=_v()
_(xC,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_v()
_(b9B,xAC)
var oBC=_oz(z,813,e8B,t7B,gg)
var fCC=_gd(x[1],oBC,e_,d_)
if(fCC){
var cDC=_1z(z,812,e8B,t7B,gg) || {}
var cur_globalf=gg.f
xAC.wxXCkey=3
fCC(cDC,cDC,xAC,gg)
gg.f=cur_globalf
}
else _w(oBC,x[1],43,2516)
return b9B
}
l5B.wxXCkey=2
_2z(z,810,a6B,e,s,gg,l5B,'item','index','index')
}
else{xC.wxVkey=10
var hEC=_v()
_(xC,hEC)
var oFC=function(oHC,cGC,lIC,gg){
var tKC=_v()
_(lIC,tKC)
var eLC=_oz(z,818,oHC,cGC,gg)
var bMC=_gd(x[1],eLC,e_,d_)
if(bMC){
var oNC=_1z(z,817,oHC,cGC,gg) || {}
var cur_globalf=gg.f
tKC.wxXCkey=3
bMC(oNC,oNC,tKC,gg)
gg.f=cur_globalf
}
else _w(eLC,x[1],43,2764)
return lIC
}
hEC.wxXCkey=2
_2z(z,815,oFC,e,s,gg,hEC,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,819,e,s,gg)){oB.wxVkey=2
var xOC=_v()
_(oB,xOC)
var oPC=_oz(z,821,e,s,gg)
var fQC=_gd(x[1],oPC,e_,d_)
if(fQC){
var cRC=_1z(z,820,e,s,gg) || {}
var cur_globalf=gg.f
xOC.wxXCkey=3
fQC(cRC,cRC,xOC,gg)
gg.f=cur_globalf
}
else _w(oPC,x[1],43,2875)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["wxParse11"]=function(e,s,r,gg){
var z=gz$gwx7_2()
var b=x[1]+':wxParse11'
r.wxVkey=b
gg.f=$gdc(f_["./detailpackage/wxParse/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,823,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,824,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,829,hG,cF,gg)
var aL=_gd(x[1],lK,e_,d_)
if(aL){
var tM=_1z(z,828,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[1],45,228)
return oH
}
oD.wxXCkey=2
_2z(z,826,fE,e,s,gg,oD,'item','index','index')
}
else if(_oz(z,830,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,835,xQ,oP,gg)
var oV=_gd(x[1],hU,e_,d_)
if(oV){
var cW=_1z(z,834,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[1],45,573)
return oR
}
eN.wxXCkey=2
_2z(z,832,bO,e,s,gg,eN,'item','index','index')
}
else if(_oz(z,836,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
var x5=_oz(z,841,t1,aZ,gg)
var o6=_gd(x[1],x5,e_,d_)
if(o6){
var f7=_1z(z,840,t1,aZ,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[1],45,1079)
return e2
}
oX.wxXCkey=2
_2z(z,838,lY,e,s,gg,oX,'item','index','index')
}
else if(_oz(z,842,e,s,gg)){xC.wxVkey=4
var c8=_v()
_(xC,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,847,cAB,o0,gg)
var eFB=_gd(x[1],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,846,cAB,o0,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[1],45,1626)
return oBB
}
c8.wxXCkey=2
_2z(z,844,h9,e,s,gg,c8,'item','index','index')
}
else if(_oz(z,848,e,s,gg)){xC.wxVkey=5
var oHB=_v()
_(xC,oHB)
var xIB=_oz(z,850,e,s,gg)
var oJB=_gd(x[1],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,849,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[1],45,1768)
}
else if(_oz(z,851,e,s,gg)){xC.wxVkey=6
var cLB=_v()
_(xC,cLB)
var hMB=_oz(z,853,e,s,gg)
var oNB=_gd(x[1],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,852,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[1],45,1863)
}
else if(_oz(z,854,e,s,gg)){xC.wxVkey=7
var oPB=_mz(z,'view',['bindtap',855,'class',1,'data-src',2,'style',3],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_v()
_(bUB,xWB)
var oXB=_oz(z,863,eTB,tSB,gg)
var fYB=_gd(x[1],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,862,eTB,tSB,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[1],45,2170)
return bUB
}
lQB.wxXCkey=2
_2z(z,860,aRB,e,s,gg,lQB,'item','index','index')
_(xC,oPB)
}
else if(_oz(z,864,e,s,gg)){xC.wxVkey=8
var h1B=_v()
_(xC,h1B)
var o2B=_oz(z,865,e,s,gg)
var c3B=_gd(x[1],o2B,e_,d_)
if(c3B){
var o4B={}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[1],45,2278)
}
else if(_oz(z,866,e,s,gg)){xC.wxVkey=9
var l5B=_v()
_(xC,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_v()
_(b9B,xAC)
var oBC=_oz(z,871,e8B,t7B,gg)
var fCC=_gd(x[1],oBC,e_,d_)
if(fCC){
var cDC=_1z(z,870,e8B,t7B,gg) || {}
var cur_globalf=gg.f
xAC.wxXCkey=3
fCC(cDC,cDC,xAC,gg)
gg.f=cur_globalf
}
else _w(oBC,x[1],45,2516)
return b9B
}
l5B.wxXCkey=2
_2z(z,868,a6B,e,s,gg,l5B,'item','index','index')
}
else{xC.wxVkey=10
var hEC=_v()
_(xC,hEC)
var oFC=function(oHC,cGC,lIC,gg){
var tKC=_v()
_(lIC,tKC)
var eLC=_oz(z,876,oHC,cGC,gg)
var bMC=_gd(x[1],eLC,e_,d_)
if(bMC){
var oNC=_1z(z,875,oHC,cGC,gg) || {}
var cur_globalf=gg.f
tKC.wxXCkey=3
bMC(oNC,oNC,tKC,gg)
gg.f=cur_globalf
}
else _w(eLC,x[1],45,2764)
return lIC
}
hEC.wxXCkey=2
_2z(z,873,oFC,e,s,gg,hEC,'item','index','index')
}
xC.wxXCkey=1
}
else if(_oz(z,877,e,s,gg)){oB.wxVkey=2
var xOC=_v()
_(oB,xOC)
var oPC=_oz(z,879,e,s,gg)
var fQC=_gd(x[1],oPC,e_,d_)
if(fQC){
var cRC=_1z(z,878,e,s,gg) || {}
var cur_globalf=gg.f
xOC.wxXCkey=3
fQC(cRC,cRC,xOC,gg)
gg.f=cur_globalf
}
else _w(oPC,x[1],45,2875)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx7_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/comment-list/templates/index.wxml'] = [$gwx7, './detailpackage/component/comment-list/templates/index.wxml'];else __wxAppCode__['detailpackage/component/comment-list/templates/index.wxml'] = $gwx7( './detailpackage/component/comment-list/templates/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/wxParse/wxParse.wxml'] = [$gwx7, './detailpackage/wxParse/wxParse.wxml'];else __wxAppCode__['detailpackage/wxParse/wxParse.wxml'] = $gwx7( './detailpackage/wxParse/wxParse.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("detailpackage/behaviors/video-ad.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=Behavior({methods:{videoAdLoad:function(o){console.log("广告加载成功的回调",o)},videoAdError:function(o){console.log("广告加载失败的回调",o)},videoAdClose:function(o){console.log("广告关闭的回调",o)},videoAdPlay:function(o){console.log("广告开始，结束播放的回调",o)}}});
},{isPage:false,isComponent:false,currentFile:'detailpackage/behaviors/video-ad.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("detailpackage/utils/handleArticleParagraph.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../@babel/runtime/helpers/classCallCheck"),i=require("../../@babel/runtime/helpers/createClass"),t="article_paragraph_read_show",a=function(){function a(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e(this,a),this._self=i.self,this.object_id=i.bizId,this.typeid=this.bizType2typeId(i.bizType,i.infoType),this.series_id=i.seriesIds||"",this.paraidsInfo={},this.backInitParaids=[],this.pageLifeTimeInit()}return i(a,[{key:"bizType2typeId",value:function(e,i){switch(e){case 1:return"0101";case 12:return"0201";case 13:return"0202"}}},{key:"pageLifeTimeInit",value:function(){var e,i=this,t=this._self;t.onShow&&(e=t.onShow,t.onShow=function(){var t=(new Date).getTime();i.backInitParaids.map((function(e){i.showClick(e,t)})),i.backInitParaids=[],e.call(this,arguments)}),t.onHide&&function(){var e=t.onHide;t.onHide=function(){i.endClick("hide"),e.call(this,arguments)}}(),t.onUnload&&function(){var e=t.onUnload;t.onUnload=function(){i.endClick(),e.call(this,arguments)}}()}},{key:"getShowData",value:function(e){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;return{object_id:this.object_id,typeid:this.typeid,series_id:this.series_id,pragraph_id:e<0?0:e,duration:i}}},{key:"showClick",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,i=arguments.length>1?arguments[1]:void 0;this.paraidsInfo[e]=i;var a=this.getShowData(e);getApp().AH_STAT.Event.stat("evt","show",t,a)}},{key:"hideClick",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,i=arguments.length>1?arguments[1]:void 0;e=parseInt(e);var t=((i-this.paraidsInfo[e])/1e3).toFixed(2),a=this.getShowData(e,t);getApp().AH_STAT.Event.stat("evt","show","article_paragraph_read_times_status",a),this.paraidsInfo[e]=0}},{key:"endClick",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=this,t=this._self,a=(new Date).getTime();for(var n in i.paraidsInfo)i.paraidsInfo[n]&&(i.backInitParaids.push(n),i.hideClick(n,a));!e&&t.__observerParagrah&&(i.paraidsInfo={},i.backInitParaids=[],t.__observerParagrah.disconnect())}}]),a}();exports.default=a;
},{isPage:false,isComponent:false,currentFile:'detailpackage/utils/handleArticleParagraph.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("detailpackage/wxParse/be-content-video.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=i(require("../../utils/debounce")),t=i(require("../../requests/request"));function i(e){return e&&e.__esModule?e:{default:e}}module.exports=Behavior({methods:{customVideoPlayClick:(0,e.default)((function(e){var i=this,a=e.currentTarget.dataset.mid,o=this.data.videoInfo;o=o||{},t.default.getVideoSrc({data:{mid:a}}).then((function(e){if(e.mediainfos.length>0){var t=e.mediainfos[0];for(var r in o[a]={cover:t.img,copies:t.copies.map((function(e){return e.playurl})),cSrc:t.copies[0].playurl},o)o[r].play=!1;i.setData({videoInfo:o},(function(){i.customVideoPlayStart(a)}))}}))}),300),customVideoPlayStart:(0,e.default)((function(e){var t=this.data.videoInfo;t[e].play=!0,this.setData({videoInfo:t})}))}});
},{isPage:false,isComponent:false,currentFile:'detailpackage/wxParse/be-content-video.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("detailpackage/wxParse/customTool.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.uncodeUtf16=exports.replaceBbsLink=exports.removeHtmlUnlawfulContent=exports.removeHTMLTag=exports.handleHtml2jsonResult=exports.handleEmoji2gif=exports.handleBbsLinkByKey=void 0;var t=require("../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../@babel/runtime/helpers/asyncToGenerator");require("../../@babel/runtime/helpers/Arrayincludes");var r=require("../../utils/ImageCommon.js"),a=["更多阅读","相关阅读","相关链接","相关文章链接","想了解更详细","想了解更多","延伸阅读","http://","https://","立刻参与","有奖调研","了解优惠详情"],n=["相关视频","更多精彩视频","立刻参与","了解优惠详情"],o=["参数配置对比"];function i(t){var e=[];return"text"==t.node?t.text:t.nodes?(t.nodes.forEach((function(t){return e.push(i(t))})),e.join("")):""}function c(t){return t.replace(/\[url=([^\]]+)\]\[img\]([^\[]+)\[\/img\]\[\/url\]/g,'<a href="$1"><img src="$2" /></a>')}function s(t){var e=t.replace(/\s/g,""),r=e.match(/width:(\d+)/),a=e.match(/height:(\d+)/),n=e.match(/WIDTH:(\d+)/),o=e.match(/HEIGHT:(\d+)/);if(!(r&&a||n&&o))return t;n&&(r=n,a=o);var i=parseInt(r[1]),c=parseInt(a[1]);return i<375?"max-width:100%;width:".concat(2*i,"rpx !important;height:").concat(2*c,"rpx;margin:0 auto;"):"width:686rpx;height:".concat((686*c/i).toFixed(2),"rpx;")}var l=exports.uncodeUtf16=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=/\&#.*?;/g,r=t.replace(e,(function(t){var e,r,a;return 9==t.length?(a=parseInt(t.match(/[0-9]+/g)),e=Math.floor((a-65536)/1024)+55296,r=(a-65536)%1024+56320,unescape("%u"+e.toString(16)+"%u"+r.toString(16))):t}));return r},p=exports.handleEmoji2gif=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e="[微笑],[撇嘴],[色],[发呆],[得意],[流泪],[害羞],[闭嘴],[睡],[大哭],[尴尬],[发怒],[调皮],[嘻嘻],[惊讶],[难过],[酷],[冷汗],[抓狂],[吐],[偷笑],[可爱],[白眼],[傲慢],[饥饿],[困],[惊恐],[汗],[憨笑],[大兵],[奋斗],[咒骂],[疑问],[嘘],[晕],[折磨],[衰],[骷髅],[敲打],[再见],[擦汗],[挖鼻],[鼓掌],[糗大了],[坏笑],[左哼哼],[右哼哼],[哈欠],[鄙视],[委屈],[快哭了],[阴险],[亲亲],[吓],[可怜],[菜刀],[西瓜],[啤酒],[篮球],[乒乓],[咖啡],[饭],[猪头],[玫瑰],[凋零],[示爱],[爱心],[心碎],[蛋糕],[闪电],[炸弹],[刀],[足球],[瓢虫],[便便],[月亮],[太阳],[礼物],[拥抱],[强],[弱],[握手],[胜利],[抱拳],[勾引],[拳头],[差劲],[爱你],[NO],[OK]",r=e.split(","),a=r.indexOf(t);return-1===a?t:"http://x.autoimg.cn/club/smiles/".concat(a,".gif")};exports.removeHTMLTag=function(t){try{return t=(t=(t=t.replace(/<\/?[^>]*>/g,"")).replace(/[ | ]*\n/g,"\n")).replace(/ /gi,"")}catch(t){return""}},exports.removeHtmlUnlawfulContent=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r="<p></p>"+t;return 1===e&&(r=(r=r.replace(/\s*(?:&nbsp;)*\s*\[[^\]]*\](?:&nbsp;)*\s*/,"")).replace(/(<p\s[^>]*>)\s*(&nbsp;|\s)*/gi,"$1")),r=r.replace(/&nbsp;/gi," "),[5].includes(e)&&(r=(r=r.replace(/&nbsp/gi," ")).replace(/" helvetica"/gi,'"helvetica"'),r=(r=(r=c(r=l(r))).replace(/title="(.*?)"/g,"")).replace(/<p>/gi,'<p class="customP">')),[5].includes(e)||(r=r.replace(/<br \/>/gi,"")),r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=(r=r.replace(/ {4}/g,"　")).replace(/[\r]/g,"")).replace(/&#8226;/gi,"·")).replace(/&auml;/gi,"ä")).replace(/&#65380;/gi,"、")).replace(/&middot;/gi,"·")).replace(/((&gt;){1,2}(.+?)(&lt;){1,2}|&lt;|&gt;|&quot;|&ldquo;|&rdquo;|&mdash;)/gi,"")).replace(/<br>/gi,"")).replace(/<p><\/p>/gi,"")).replace(/<strong>/gi,"")).replace(/<\/strong>/gi,"")).replace(/<p \/>/gi,"")).replace(/<P/gi,"<p")).replace(/<\/P>/gi,"</p>")).replace(/<A/gi,"<a")).replace(/<\/a>/gi,"</a>")).replace(/<o:p><\/o:p>/gi,"")).replace(/<o:p>/gi,"")).replace(/<\/o:p>/gi,"")).replace(/<pre>/gi,"")).replace(/<\/pre>/gi,"")).replace(/https:=".*?"/gi,"")).replace(/false=".*?"/gi,"")).replace(/0=""/gi,"")).replace(/544px=""/gi,"")).replace(/<!--[\w\W\r\n]*?-->/gim,"")},exports.handleHtml2jsonResult=function(t,e,c){var l=0,d=t.imageUrls,g=t.images,h=t.nodes,u=[];return d=[],g=[],function t(h){h.forEach((function(m,f){if(5===c&&(f||!["div","p"].includes(m.tag)||m.classStr||(m.nodes=[]),"quoteparagraph-list-wrap"===m.classStr&&(m.nodes=[])),m.tag&&"div"===m.tag){if(m.attr&&m.attr["vote-id"]&&(m.tag="vote-box",m.id=m.attr["vote-id"]),m.attr&&m.attr["pk-id"]&&(m.tag="pk-box",m.id=m.attr["pk-id"]),m.attr&&m.attr["ahe-role"]&&"video"===m.attr["ahe-role"]&&(m.tag="insert-video",m.videoid=m.attr["data-vid"],m.attr["data-poster"])){m.poster=m.attr["data-poster"];try{m.poster=r.ImageCommon.ConvartImage(m.attr["data-poster"],"686x386_c43_")}catch(t){console.error(m.attr["data-poster"])}}5===c&&m.attr&&m.attr["data-vid"]&&(m.tag="insert-video",m.videoid=m.attr["data-vid"],m.poster=m.poster||"",u.push({index:m.index,videoid:m.videoid}))}if(m.tag&&"span"===m.tag){if(m.attr&&m.attr["data-lexical-emoji"]&&"smiley"===m.attr["data-lexical-emoji"]&&m.nodes&&m.nodes.length&&"text"===m.nodes[0].node&&(m.tag="emoji",m.attr.src=p(m.nodes[0].text),m.styleStr="display: inline-block; width: 34rpx; height: 34rpx; vertical-align: middle; transform: translateY(-0.1em);"),m.attr&&m.attr["data-sercarid"]&&(m.tag="series-link",m.linkid="xs_wxapp_9999999999_WZWZXQYXJCL_0000_xMzg5kj7",m.seriesid=m.attr["data-sercarid"],m.seriesname=m.attr["data-word"],getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:m.linkid,seriesid:m.seriesid})),m.attr&&m.attr.videoid&&(m.tag="insert-video",m.videoid=m.attr.videoid,m.attr.cover)){m.poster=m.attr.cover;try{m.poster=r.ImageCommon.ConvartImage(m.attr.cover,"686x386_c43_")}catch(t){console.error(m.attr.cover)}}m.nodes&&m.nodes.length&&"img"===m.nodes[0].tag&&(m.styleStr="display: block; width: 100%;","spic"===m.nodes[0].classStr&&(m.styleStr="display: inline-block;")),m.nodes&&m.nodes.length&&m.nodes[0].attr&&m.nodes[0].attr.videoid&&(m.styleStr="display: block; width: 100%;")}if(m.tag&&"table"===m.tag&&m.nodes){var b="tbody"===m.nodes[0].tag&&m.nodes[0].nodes||m.nodes,x=!1;b.some((function(t){if(t.nodes&&t.nodes.some((function(t){if(t.attr&&(t.attr.rowspan||t.attr.ROWSPAN))return x=!0})),x)return!0})),x&&(m.isRichText=!0,m.tag="table-rowspan",m.name="table",m.attr.class="table-rowspan")}if(m.tag&&"p"===m.tag){if(y=i(m).replace(/(\n|　| )/gi,""),a.some((function(t){return y.indexOf(t)>=0&&y.indexOf(t)<=3}))||o.some((function(t){return y.indexOf(t)>=0}))){var v=f+1;h[v]&&"p"===h[v].tag&&h[v].tag}m.attr&&"center"===m.attr.align&&(m.classStr="customFlexCenter"),m.attr&&m.attr["data-paraid"]&&(m.paraid=m.attr["data-paraid"]),12===c&&(m.paraid=l||-1,l+=1)}var y;if(m.tag&&"a"===m.tag&&(function(t){var e=i(t).replace(/(\n|　| )/gi,"");return n.some((function(t){return e.indexOf(t)>=0&&e.indexOf(t)<=3}))||o.some((function(t){return e.indexOf(t)>=0}))}(m)&&m.nodes&&(m.nodes=""),m.nodes&&m.nodes.length&&"img"===m.nodes[0].tag&&(m.styleStr="display: block; width: 100%;"),[1194605,1195407,1233206].includes(e)&&(m.tag="link-a",m.styleStr="display: inline-block; color: #05f;",m.nodes&&"img"===m.nodes[0].tag&&(m.nodes[0].disPreivew=!0,m.styleStr="display: block; width: 100%;"))),m.tag&&"img"===m.tag){if(m.attr.src=m.attr["data-src"]||m.attr.src,m.attr&&m.attr["data-width"]&&m.attr["data-height"]&&(m.styleStr="",m.customStyleStr=s("width:".concat(m.attr["data-width"],"px;height:").concat(m.attr["data-height"],"px;"))),5===c&&m.styleStr&&(m.customStyleStr=s(m.styleStr)),m.attr&&0===m.attr.src.indexOf("//")&&(m.attr.src=m.attr.src.replace("//","https://")),m.attr&&m.attr.src)try{m.attr.src=r.ImageCommon.ConvartImage(m.attr.src,"686x0_1_"),5===c&&107386755===e&&(m.attr.src=m.attr.src+"?v=20240127")}catch(t){console.error(m.attr.src)}m.classStr&&"spic"===m.classStr?(m.tag="emoji",m.styleStr="display: inline-block; width: 34rpx; height: 34rpx; vertical-align: middle; transform: translateY(-0.1em);"):(g.push(m),d.push(m.attr.src))}if(m.tag&&"hr"===m.tag&&(m.attr||(m.attr={color:"#333333"}),m.attr&&m.attr.color&&(m.styleStr="width: 100%; height: 1rpx; background-color: ".concat(m.attr.color,";"))),m.tag&&"link-a"===m.tag&&m.attr&&m.attr.btype&&"bbs"==m.attr.btype&&(m.styleStr="color: #0088FF"),m.isRichText){(m.nodes||[]).forEach((function(t){t.isRichText=!0})),m.attrs=m.attr||{};try{Array.isArray(m.attrs.style)&&(m.attrs.style=m.attrs.style?m.attrs.style.join(""):"")}catch(t){}m.name=m.name?m.name:m.tag,m.name?m.type="node":(m.name="text",m.type="text"),"td"==m.name&&(m.attr.class="table-rowspan-td"),m.children=m.nodes||[],delete m.attr,delete m.nodes}m.nodes&&m.nodes.length>0&&t(m.nodes),m.isRichText&&m.children&&m.children.length>0&&t(m.children)}))}(h),{node:"article",videoInfos:u,imageUrls:d,images:g,nodes:h}},exports.handleBbsLinkByKey=function(){var r=e(t().mark((function r(a,n){return t().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.abrupt("return",new Promise(function(){var r=e(t().mark((function e(r,o){var i,c,s,l,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=[{reg:/https?:\/\/club.autohome.com.cn\/(bbs|BBS)\/thread-[a|c|o]-([0-9]+)-([0-9]+)-([0-9]+).html/g,pos:3},{reg:/https?:\/\/club.m.autohome.com.cn\/(bbs|BBS)\/thread-[a|c|o]-([0-9]+)-([0-9]+)-([0-9]+).html/g,pos:3},{reg:/https?:\/\/club.autohome.com.cn\/(bbs|BBS)\/threadowner-[a|c|o]-([0-9]+)-([0-9]+)-([0-9]+).html/g,pos:3},{reg:/https?:\/\/club.m.autohome.com.cn\/(bbs|BBS)\/threadowner-[a|c|o]-([0-9]+)-([0-9]+)-([0-9]+).html/g,pos:3},{reg:/https?:\/\/club.autohome.com.cn\/(bbs|BBS)\/threadqa-[a|c|o]-([0-9]+)-([0-9]+)-([0-9]+).html/g,pos:3},{reg:/https?:\/\/club.m.autohome.com.cn\/(bbs|BBS)\/threadqa-[a|c|o]-([0-9]+)-([0-9]+)-([0-9]+).html/g,pos:3},{reg:/https?:\/\/club.autohome.com.cn\/(bbs|BBS)\/thread\/([^\/\.\-]+)\/([0-9]+)-([0-9]+).html/g,pos:3},{reg:/https?:\/\/club.autohome.com.cn\/(bbs|BBS)\/threadowner\/([^\/\.\-]+)\/([0-9]+)-([0-9]+).html/g,pos:3},{reg:/https?:\/\/club.m.autohome.com.cn\/(bbs|BBS)\/thread\/([^\/]+)\/([0-9]+)-([0-9]+).html/g,pos:3},{reg:/https?:\/\/club.m.autohome.com.cn\/(bbs|BBS)\/threadowner\/([^\/]+)\/([0-9]+)-([0-9]+).html/g,pos:3}],c="",s=new RegExp("".concat(n,"([0-9]+)").concat(n),"g"),l=[],p=[],c=a,i.forEach((function(t){if(t.reg.test(c)){var e=(c=c.replace(t.reg,"".concat(n,"$").concat(t.pos).concat(n))).match(s);e&&e.length>0&&e.forEach((function(e){p=p.concat(a.match(t.reg)),l.push(e.replace(new RegExp("".concat(n),"g"),""))}))}})),l.length<=0?r({content:a}):r({content:c,bbsIds:l,key:n,matchUrls:p});case 8:case"end":return t.stop()}}),e)})));return function(t,e){return r.apply(this,arguments)}}()));case 1:case"end":return r.stop()}}),r)})));return function(t,e){return r.apply(this,arguments)}}();exports.replaceBbsLink=function(t,e){var r=e.content.replace(new RegExp("".concat(e.key,"([0-9]+)").concat(e.key,"#(([a-zA-Z0-9]+)=([0-9]+)|([0-9]+))"),"g"),(function(t,r){return"".concat(e.key).concat(r).concat(e.key)}));return r=(r=r.replace(new RegExp("".concat(e.key,"([0-9]+)").concat(e.key),"g"),(function(r,a){return function(t,e,r){var a=t.find((function(t){return t.topicid==e})),n="";return a?n='<link-a btype="bbs" objectid="'.concat(a.topicid,'" href="/detailpackage/pages/post-detail/index?objectid=').concat(a.topicid,'">').concat(a.title,"</link-a>"):r.forEach((function(t){if(t.indexOf(e)>-1)return n=t,!1})),n}(t,a,e.matchUrls)}))).replace(/href="<link-a(.*?)href="(.*?)"(.*?)<\/link-a>(.*?)"(.*?)>/g,(function(t,e,r){return'href="'.concat(r,'" style="color:#0088FF;" target="_blank">')}))};
},{isPage:false,isComponent:false,currentFile:'detailpackage/wxParse/customTool.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("detailpackage/wxParse/html2json.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e={},t=require("./wxDiscode.js"),r=require("./htmlparser.js"),a=(o("area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr"),o("br,a,code,address,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video")),s=o("abbr,acronym,applet,b,basefont,bdo,big,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var"),n=o("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr");o("checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected"),o("wxxxcode-style,script,style,view,scroll-view,block");function o(e){for(var t={},r=e.split(","),a=0;a<r.length;a++)t[r[a]]=!0;return t}function i(t){var r=[];if(0=="".length||!e)return(i={node:"text"}).text=t,s=[i];t=t.replace(/\[([^\[\]]+)\]/g,":$1:");for(var a=new RegExp("[:]"),s=t.split(a),n=0;n<s.length;n++){var o=s[n],i={};e[o]?(i.node="element",i.tag="emoji",i.text=e[o],i.baseSrc=""):(i.node="text",i.text=o),r.push(i)}return r}module.exports={html2json:function(e,o){e=function(e){return e.replace(/\r?\n+/g,"").replace(/<!--.*?-->/gi,"").replace(/\/\*.*?\*\//gi,"").replace(/[ ]+</gi,"<")}(e=function(e){return e.replace(/<\?xml.*\?>\n/,"").replace(/<.*!doctype.*\>\n/,"").replace(/<.*!DOCTYPE.*\>\n/,"")}(e)),e=t.strDiscode(e);var l=[],d={node:o,nodes:[],images:[],imageUrls:[]},c=0;return r(e,{start:function(e,r,i){var p,u={node:"element",tag:e};0===l.length?(u.index=c.toString(),c+=1):(void 0===(p=l[0]).nodes&&(p.nodes=[]),u.index=p.index+"."+p.nodes.length);if(a[e]?u.tagType="block":s[e]?u.tagType="inline":n[e]&&(u.tagType="closeSelf"),0!==r.length&&(u.attr=r.reduce((function(e,t){var r=t.name,a=t.value;return"class"==r&&(u.classStr=a),"style"==r&&(u.styleStr=a),a.match(/ /)&&(a=a.split(" ")),e[r]?Array.isArray(e[r])?e[r].push(a):e[r]=[e[r],a]:e[r]=a,e}),{})),"img"===u.tag){u.imgIndex=d.images.length;var g=u.attr.src;""==g[0]&&g.splice(0,1),g=t.urlToHttpUrl(g,"https"),u.attr.src=g,u.from=o,d.images.push(u),d.imageUrls.push(g)}if("font"===u.tag){var m=["x-small","small","medium","large","x-large","xx-large","-webkit-xxx-large"],f={color:"color",face:"font-family",size:"font-size"};for(var h in u.attr&&u.attr.style||(u.attr=u.attr||{},u.attr.style=[]),u.styleStr||(u.styleStr=""),f)if(u.attr[h]){var x="size"===h?m[u.attr[h]-1]:u.attr[h];u.attr.style.push(f[h]),u.attr.style.push(x),u.styleStr+=f[h]+": "+x+";"}}("source"===u.tag&&(d.source=u.attr.src),i)?(void 0===(p=l[0]||d).nodes&&(p.nodes=[]),p.nodes.push(u)):l.unshift(u)},end:function(e){var t=l.shift();if(t.tag!==e&&console.error("invalid state: mismatch end tag"),"video"===t.tag&&d.source&&(t.attr.src=d.source,delete d.source),0===l.length)d.nodes.push(t);else{var r=l[0];void 0===r.nodes&&(r.nodes=[]),r.nodes.push(t)}},chars:function(e){var t={node:"text",text:e,textArray:i(e)};if(0===l.length)t.index=c.toString(),c+=1,d.nodes.push(t);else{var r=l[0];void 0===r.nodes&&(r.nodes=[]),t.index=r.index+"."+r.nodes.length,r.nodes.push(t)}},comment:function(e){}}),d}};
},{isPage:false,isComponent:false,currentFile:'detailpackage/wxParse/html2json.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("detailpackage/wxParse/htmlparser.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=/^<([-A-Za-z0-9_]+)((?:\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\s*=\s*(?:(?:"[^"]*")|(?:'[^']*')|[^>\s]+))?)*)\s*(\/?)>/,t=/^<\/([-A-Za-z0-9_]+)[^>]*>/,r=/([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:(?:"((?:\\.|[^"])*)")|(?:'((?:\\.|[^'])*)')|([^>\s]+)))?/g,s=c("area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr"),a=c("a,address,code,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video"),n=c("abbr,acronym,applet,b,basefont,bdo,big,br,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var"),i=c("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr"),o=c("checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected"),l=c("wxxxcode-style,script,style,view,scroll-view,block");function c(e){for(var t={},r=e.split(","),s=0;s<r.length;s++)t[r[s]]=!0;return t}module.exports=function(c,d){var f,p,u,h=[],b=c;for(h.last=function(){return this[this.length-1]};c;){if(p=!0,h.last()&&l[h.last()])c=c.replace(new RegExp("([\\s\\S]*?)</"+h.last()+"[^>]*>"),(function(e,t){return t=t.replace(/<!--([\s\S]*?)-->|<!\[CDATA\[([\s\S]*?)]]>/g,"$1$2"),d.chars&&d.chars(t),""})),v("",h.last());else if(0==c.indexOf("\x3c!--")?(f=c.indexOf("--\x3e"))>=0&&(d.comment&&d.comment(c.substring(4,f)),c=c.substring(f+3),p=!1):0==c.indexOf("</")?(u=c.match(t))&&(c=c.substring(u[0].length),u[0].replace(t,v),p=!1):0==c.indexOf("<")&&(u=c.match(e))&&(c=c.substring(u[0].length),u[0].replace(e,g),p=!1),p){f=c.indexOf("<");for(var m="";0===f;)m+="<",f=(c=c.substring(1)).indexOf("<");m+=f<0?c:c.substring(0,f),c=f<0?"":c.substring(f),d.chars&&d.chars(m)}if(c==b)throw"Parse Error: "+c;b=c}function g(e,t,l,c){if(t=t.toLowerCase(),a[t])for(;h.last()&&n[h.last()];)v("",h.last());if(i[t]&&h.last()==t&&v("",t),(c=s[t]||!!c)||h.push(t),d.start){var f=[];l.replace(r,(function(e,t){var r=arguments[2]?arguments[2]:arguments[3]?arguments[3]:arguments[4]?arguments[4]:o[t]?t:"";f.push({name:t,value:r,escaped:r.replace(/(^|[^\\])"/g,'$1\\"')})})),d.start&&d.start(t,f,c)}}function v(e,t){if(t){t=t.toLowerCase();for(r=h.length-1;r>=0&&h[r]!=t;r--);}else var r=0;if(r>=0){for(var s=h.length-1;s>=r;s--)d.end&&d.end(h[s]);h.length=r}}v()};
},{isPage:false,isComponent:false,currentFile:'detailpackage/wxParse/htmlparser.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("detailpackage/wxParse/showdown.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof");function r(e){var r={omitExtraWLInCodeBlocks:{defaultValue:!1,describe:"Omit the default extra whiteline added to code blocks",type:"boolean"},noHeaderId:{defaultValue:!1,describe:"Turn on/off generated header id",type:"boolean"},prefixHeaderId:{defaultValue:!1,describe:"Specify a prefix to generated header ids",type:"string"},headerLevelStart:{defaultValue:!1,describe:"The header blocks level start",type:"integer"},parseImgDimensions:{defaultValue:!1,describe:"Turn on/off image dimension parsing",type:"boolean"},simplifiedAutoLink:{defaultValue:!1,describe:"Turn on/off GFM autolink style",type:"boolean"},literalMidWordUnderscores:{defaultValue:!1,describe:"Parse midword underscores as literal underscores",type:"boolean"},strikethrough:{defaultValue:!1,describe:"Turn on/off strikethrough support",type:"boolean"},tables:{defaultValue:!1,describe:"Turn on/off tables support",type:"boolean"},tablesHeaderId:{defaultValue:!1,describe:"Add an id to table headers",type:"boolean"},ghCodeBlocks:{defaultValue:!0,describe:"Turn on/off GFM fenced code blocks support",type:"boolean"},tasklists:{defaultValue:!1,describe:"Turn on/off GFM tasklist support",type:"boolean"},smoothLivePreview:{defaultValue:!1,describe:"Prevents weird effects in live previews due to incomplete input",type:"boolean"},smartIndentationFix:{defaultValue:!1,description:"Tries to smartly fix identation in es6 strings",type:"boolean"}};if(!1===e)return JSON.parse(JSON.stringify(r));var t={};for(var n in r)r.hasOwnProperty(n)&&(t[n]=r[n].defaultValue);return t}var t={},n={},s={},a=r(!0),o={github:{omitExtraWLInCodeBlocks:!0,prefixHeaderId:"user-content-",simplifiedAutoLink:!0,literalMidWordUnderscores:!0,strikethrough:!0,tables:!0,tablesHeaderId:!0,ghCodeBlocks:!0,tasklists:!0},vanilla:r(!0)};function i(r,n){var s=n?"Error in "+n+" extension->":"Error in unnamed extension",a={valid:!0,error:""};t.helper.isArray(r)||(r=[r]);for(var o=0;o<r.length;++o){var i=s+" sub-extension "+o+": ",l=r[o];if("object"!==e(l))return a.valid=!1,a.error=i+"must be an object, but "+e(l)+" given",a;if(!t.helper.isString(l.type))return a.valid=!1,a.error=i+'property "type" must be a string, but '+e(l.type)+" given",a;var c=l.type=l.type.toLowerCase();if("language"===c&&(c=l.type="lang"),"html"===c&&(c=l.type="output"),"lang"!==c&&"output"!==c&&"listener"!==c)return a.valid=!1,a.error=i+"type "+c+' is not recognized. Valid values: "lang/language", "output/html" or "listener"',a;if("listener"===c){if(t.helper.isUndefined(l.listeners))return a.valid=!1,a.error=i+'. Extensions of type "listener" must have a property called "listeners"',a}else if(t.helper.isUndefined(l.filter)&&t.helper.isUndefined(l.regex))return a.valid=!1,a.error=i+c+' extensions must define either a "regex" property or a "filter" method',a;if(l.listeners){if("object"!==e(l.listeners))return a.valid=!1,a.error=i+'"listeners" property must be an object but '+e(l.listeners)+" given",a;for(var u in l.listeners)if(l.listeners.hasOwnProperty(u)&&"function"!=typeof l.listeners[u])return a.valid=!1,a.error=i+'"listeners" property must be an hash of [event name]: [callback]. listeners.'+u+" must be a function but "+e(l.listeners[u])+" given",a}if(l.filter){if("function"!=typeof l.filter)return a.valid=!1,a.error=i+'"filter" must be a function, but '+e(l.filter)+" given",a}else if(l.regex){if(t.helper.isString(l.regex)&&(l.regex=new RegExp(l.regex,"g")),!l.regex instanceof RegExp)return a.valid=!1,a.error=i+'"regex" property must either be a string or a RegExp object, but '+e(l.regex)+" given",a;if(t.helper.isUndefined(l.replace))return a.valid=!1,a.error=i+'"regex" extensions must implement a replace string or function',a}}return a}function l(e,r){return"~E"+r.charCodeAt(0)+"E"}t.helper={},t.extensions={},t.setOption=function(e,r){return a[e]=r,this},t.getOption=function(e){return a[e]},t.getOptions=function(){return a},t.resetOptions=function(){a=r(!0)},t.setFlavor=function(e){if(o.hasOwnProperty(e)){var r=o[e];for(var t in r)r.hasOwnProperty(t)&&(a[t]=r[t])}},t.getDefaultOptions=function(e){return r(e)},t.subParser=function(e,r){if(t.helper.isString(e)){if(void 0===r){if(n.hasOwnProperty(e))return n[e];throw Error("SubParser named "+e+" not registered!")}n[e]=r}},t.extension=function(e,r){if(!t.helper.isString(e))throw Error("Extension 'name' must be a string");if(e=t.helper.stdExtName(e),t.helper.isUndefined(r)){if(!s.hasOwnProperty(e))throw Error("Extension named "+e+" is not registered!");return s[e]}"function"==typeof r&&(r=r()),t.helper.isArray(r)||(r=[r]);var n=i(r,e);if(!n.valid)throw Error(n.error);s[e]=r},t.getAllExtensions=function(){return s},t.removeExtension=function(e){delete s[e]},t.resetExtensions=function(){s={}},t.validateExtension=function(e){var r=i(e,null);return!!r.valid||(console.warn(r.error),!1)},t.hasOwnProperty("helper")||(t.helper={}),t.helper.isString=function(e){return"string"==typeof e||e instanceof String},t.helper.isFunction=function(e){return e&&"[object Function]"==={}.toString.call(e)},t.helper.forEach=function(e,r){if("function"==typeof e.forEach)e.forEach(r);else for(var t=0;t<e.length;t++)r(e[t],t,e)},t.helper.isArray=function(e){return e.constructor===Array},t.helper.isUndefined=function(e){return void 0===e},t.helper.stdExtName=function(e){return e.replace(/[_-]||\s/g,"").toLowerCase()},t.helper.escapeCharactersCallback=l,t.helper.escapeCharacters=function(e,r,t){var n="(["+r.replace(/([\[\]\\])/g,"\\$1")+"])";t&&(n="\\\\"+n);var s=new RegExp(n,"g");return e=e.replace(s,l)};var c=function(e,r,t,n){var s,a,o,i,l,c=n||"",u=c.indexOf("g")>-1,p=new RegExp(r+"|"+t,"g"+c.replace(/g/g,"")),h=new RegExp(r,c.replace(/g/g,"")),d=[];do{for(s=0;o=p.exec(e);)if(h.test(o[0]))s++||(i=(a=p.lastIndex)-o[0].length);else if(s&&!--s){l=o.index+o[0].length;var f={left:{start:i,end:a},match:{start:a,end:o.index},right:{start:o.index,end:l},wholeMatch:{start:i,end:l}};if(d.push(f),!u)return d}}while(s&&(p.lastIndex=a));return d};t.helper.matchRecursiveRegExp=function(e,r,t,n){for(var s=c(e,r,t,n),a=[],o=0;o<s.length;++o)a.push([e.slice(s[o].wholeMatch.start,s[o].wholeMatch.end),e.slice(s[o].match.start,s[o].match.end),e.slice(s[o].left.start,s[o].left.end),e.slice(s[o].right.start,s[o].right.end)]);return a},t.helper.replaceRecursiveRegExp=function(e,r,n,s,a){if(!t.helper.isFunction(r)){var o=r;r=function(){return o}}var i=c(e,n,s,a),l=e,u=i.length;if(u>0){var p=[];0!==i[0].wholeMatch.start&&p.push(e.slice(0,i[0].wholeMatch.start));for(var h=0;h<u;++h)p.push(r(e.slice(i[h].wholeMatch.start,i[h].wholeMatch.end),e.slice(i[h].match.start,i[h].match.end),e.slice(i[h].left.start,i[h].left.end),e.slice(i[h].right.start,i[h].right.end))),h<u-1&&p.push(e.slice(i[h].wholeMatch.end,i[h+1].wholeMatch.start));i[u-1].wholeMatch.end<e.length&&p.push(e.slice(i[u-1].wholeMatch.end)),l=p.join("")}return l},t.helper.isUndefined(console)&&(console={warn:function(e){alert(e)},log:function(e){alert(e)},error:function(e){throw e}}),t.Converter=function(r){var n={},l=[],c=[],u={};function p(e,r){if(r=r||null,t.helper.isString(e)){if(r=e=t.helper.stdExtName(e),t.extensions[e])return console.warn("DEPRECATION WARNING: "+e+" is an old extension that uses a deprecated loading method.Please inform the developer that the extension should be updated!"),void function(e,r){"function"==typeof e&&(e=e(new t.Converter));t.helper.isArray(e)||(e=[e]);var n=i(e,r);if(!n.valid)throw Error(n.error);for(var s=0;s<e.length;++s)switch(e[s].type){case"lang":l.push(e[s]);break;case"output":c.push(e[s]);break;default:throw Error("Extension loader error: Type unrecognized!!!")}}(t.extensions[e],e);if(t.helper.isUndefined(s[e]))throw Error('Extension "'+e+'" could not be loaded. It was either not found or is not a valid extension.');e=s[e]}"function"==typeof e&&(e=e()),t.helper.isArray(e)||(e=[e]);var n=i(e,r);if(!n.valid)throw Error(n.error);for(var a=0;a<e.length;++a){switch(e[a].type){case"lang":l.push(e[a]);break;case"output":c.push(e[a])}if(e[a].hasOwnProperty(u))for(var o in e[a].listeners)e[a].listeners.hasOwnProperty(o)&&h(o,e[a].listeners[o])}}function h(r,n){if(!t.helper.isString(r))throw Error("Invalid argument in converter.listen() method: name must be a string, but "+e(r)+" given");if("function"!=typeof n)throw Error("Invalid argument in converter.listen() method: callback must be a function, but "+e(n)+" given");u.hasOwnProperty(r)||(u[r]=[]),u[r].push(n)}!function(){for(var s in r=r||{},a)a.hasOwnProperty(s)&&(n[s]=a[s]);if("object"!==e(r))throw Error("Converter expects the passed parameter to be an object, but "+e(r)+" was passed instead.");for(var o in r)r.hasOwnProperty(o)&&(n[o]=r[o]);n.extensions&&t.helper.forEach(n.extensions,p)}(),this._dispatch=function(e,r,t,n){if(u.hasOwnProperty(e))for(var s=0;s<u[e].length;++s){var a=u[e][s](e,r,this,t,n);a&&void 0!==a&&(r=a)}return r},this.listen=function(e,r){return h(e,r),this},this.makeHtml=function(e){if(!e)return e;var r={gHtmlBlocks:[],gHtmlMdBlocks:[],gHtmlSpans:[],gUrls:{},gTitles:{},gDimensions:{},gListLevel:0,hashLinkCounts:{},langExtensions:l,outputModifiers:c,converter:this,ghCodeBlocks:[]};return e=(e=(e=(e=e.replace(/~/g,"~T")).replace(/\$/g,"~D")).replace(/\r\n/g,"\n")).replace(/\r/g,"\n"),n.smartIndentationFix&&(e=function(e){var r=e.match(/^\s*/)[0].length,t=new RegExp("^\\s{0,"+r+"}","gm");return e.replace(t,"")}(e)),e=e,e=t.subParser("detab")(e,n,r),e=t.subParser("stripBlankLines")(e,n,r),t.helper.forEach(l,(function(s){e=t.subParser("runExtension")(s,e,n,r)})),e=t.subParser("hashPreCodeTags")(e,n,r),e=t.subParser("githubCodeBlocks")(e,n,r),e=t.subParser("hashHTMLBlocks")(e,n,r),e=t.subParser("hashHTMLSpans")(e,n,r),e=t.subParser("stripLinkDefinitions")(e,n,r),e=t.subParser("blockGamut")(e,n,r),e=t.subParser("unhashHTMLSpans")(e,n,r),e=(e=(e=t.subParser("unescapeSpecialChars")(e,n,r)).replace(/~D/g,"$$")).replace(/~T/g,"~"),t.helper.forEach(c,(function(s){e=t.subParser("runExtension")(s,e,n,r)})),e},this.setOption=function(e,r){n[e]=r},this.getOption=function(e){return n[e]},this.getOptions=function(){return n},this.addExtension=function(e,r){p(e,r=r||null)},this.useExtension=function(e){p(e)},this.setFlavor=function(e){if(o.hasOwnProperty(e)){var r=o[e];for(var t in r)r.hasOwnProperty(t)&&(n[t]=r[t])}},this.removeExtension=function(e){t.helper.isArray(e)||(e=[e]);for(var r=0;r<e.length;++r){for(var n=e[r],s=0;s<l.length;++s)l[s]===n&&l[s].splice(s,1);for(;0<c.length;++s)c[0]===n&&c[0].splice(s,1)}},this.getAllExtensions=function(){return{language:l,output:c}}},t.subParser("anchors",(function(e,r,n){var s=function(e,r,s,a,o,i,l,c){t.helper.isUndefined(c)&&(c=""),e=r;var u=s,p=a.toLowerCase(),h=o,d=c;if(!h)if(p||(p=u.toLowerCase().replace(/ ?\n/g," ")),h="#"+p,t.helper.isUndefined(n.gUrls[p])){if(!(e.search(/\(\s*\)$/m)>-1))return e;h=""}else h=n.gUrls[p],t.helper.isUndefined(n.gTitles[p])||(d=n.gTitles[p]);var f='<a href="'+(h=t.helper.escapeCharacters(h,"*_",!1))+'"';return""!==d&&null!==d&&(d=d.replace(/"/g,"&quot;"),f+=' title="'+(d=t.helper.escapeCharacters(d,"*_",!1))+'"'),f+=">"+u+"</a>"};return e=(e=(e=(e=n.converter._dispatch("anchors.before",e,r,n)).replace(/(\[((?:\[[^\]]*]|[^\[\]])*)][ ]?(?:\n[ ]*)?\[(.*?)])()()()()/g,s)).replace(/(\[((?:\[[^\]]*]|[^\[\]])*)]\([ \t]*()<?(.*?(?:\(.*?\).*?)?)>?[ \t]*((['"])(.*?)\6[ \t]*)?\))/g,s)).replace(/(\[([^\[\]]+)])()()()()()/g,s),e=n.converter._dispatch("anchors.after",e,r,n)})),t.subParser("autoLinks",(function(e,r,n){function s(e,r){var t=r;return/^www\./i.test(r)&&(r=r.replace(/^www\./i,"http://www.")),'<a href="'+r+'">'+t+"</a>"}function a(e,r){var n=t.subParser("unescapeSpecialChars")(r);return t.subParser("encodeEmailAddress")(n)}return e=(e=(e=n.converter._dispatch("autoLinks.before",e,r,n)).replace(/<(((https?|ftp|dict):\/\/|www\.)[^'">\s]+)>/gi,s)).replace(/<(?:mailto:)?([-.\w]+@[-a-z0-9]+(\.[-a-z0-9]+)*\.[a-z]+)>/gi,a),r.simplifiedAutoLink&&(e=(e=e.replace(/\b(((https?|ftp|dict):\/\/|www\.)[^'">\s]+\.[^'">\s]+)(?=\s|$)(?!["<>])/gi,s)).replace(/(?:^|[ \n\t])([A-Za-z0-9!#$%&'*+-/=?^_`\{|}~\.]+@[-a-z0-9]+(\.[-a-z0-9]+)*\.[a-z]+)(?:$|[ \n\t])/gi,a)),e=n.converter._dispatch("autoLinks.after",e,r,n)})),t.subParser("blockGamut",(function(e,r,n){e=n.converter._dispatch("blockGamut.before",e,r,n),e=t.subParser("blockQuotes")(e,r,n),e=t.subParser("headers")(e,r,n);var s=t.subParser("hashBlock")("<hr />",r,n);return e=(e=(e=e.replace(/^[ ]{0,2}([ ]?\*[ ]?){3,}[ \t]*$/gm,s)).replace(/^[ ]{0,2}([ ]?\-[ ]?){3,}[ \t]*$/gm,s)).replace(/^[ ]{0,2}([ ]?_[ ]?){3,}[ \t]*$/gm,s),e=t.subParser("lists")(e,r,n),e=t.subParser("codeBlocks")(e,r,n),e=t.subParser("tables")(e,r,n),e=t.subParser("hashHTMLBlocks")(e,r,n),e=t.subParser("paragraphs")(e,r,n),e=n.converter._dispatch("blockGamut.after",e,r,n)})),t.subParser("blockQuotes",(function(e,r,n){return e=(e=n.converter._dispatch("blockQuotes.before",e,r,n)).replace(/((^[ \t]{0,3}>[ \t]?.+\n(.+\n)*\n*)+)/gm,(function(e,s){var a=s;return a=(a=(a=a.replace(/^[ \t]*>[ \t]?/gm,"~0")).replace(/~0/g,"")).replace(/^[ \t]+$/gm,""),a=t.subParser("githubCodeBlocks")(a,r,n),a=(a=(a=t.subParser("blockGamut")(a,r,n)).replace(/(^|\n)/g,"$1  ")).replace(/(\s*<pre>[^\r]+?<\/pre>)/gm,(function(e,r){var t=r;return t=(t=t.replace(/^  /gm,"~0")).replace(/~0/g,"")})),t.subParser("hashBlock")("<blockquote>\n"+a+"\n</blockquote>",r,n)})),e=n.converter._dispatch("blockQuotes.after",e,r,n)})),t.subParser("codeBlocks",(function(e,r,n){e=n.converter._dispatch("codeBlocks.before",e,r,n);return e=(e=(e+="~0").replace(/(?:\n\n|^)((?:(?:[ ]{4}|\t).*\n+)+)(\n*[ ]{0,3}[^ \t\n]|(?=~0))/g,(function(e,s,a){var o=s,i=a,l="\n";return o=t.subParser("outdent")(o),o=t.subParser("encodeCode")(o),o=(o=(o=t.subParser("detab")(o)).replace(/^\n+/g,"")).replace(/\n+$/g,""),r.omitExtraWLInCodeBlocks&&(l=""),o="<pre><code>"+o+l+"</code></pre>",t.subParser("hashBlock")(o,r,n)+i}))).replace(/~0/,""),e=n.converter._dispatch("codeBlocks.after",e,r,n)})),t.subParser("codeSpans",(function(e,r,n){return void 0===(e=n.converter._dispatch("codeSpans.before",e,r,n))&&(e=""),e=e.replace(/(^|[^\\])(`+)([^\r]*?[^`])\2(?!`)/gm,(function(e,r,n,s){var a=s;return a=(a=a.replace(/^([ \t]*)/g,"")).replace(/[ \t]*$/g,""),r+"<code>"+(a=t.subParser("encodeCode")(a))+"</code>"})),e=n.converter._dispatch("codeSpans.after",e,r,n)})),t.subParser("detab",(function(e){return e=(e=(e=(e=(e=e.replace(/\t(?=\t)/g,"    ")).replace(/\t/g,"~A~B")).replace(/~B(.+?)~A/g,(function(e,r){for(var t=r,n=4-t.length%4,s=0;s<n;s++)t+=" ";return t}))).replace(/~A/g,"    ")).replace(/~B/g,"")})),t.subParser("encodeAmpsAndAngles",(function(e){return e=(e=e.replace(/&(?!#?[xX]?(?:[0-9a-fA-F]+|\w+);)/g,"&amp;")).replace(/<(?![a-z\/?\$!])/gi,"&lt;")})),t.subParser("encodeBackslashEscapes",(function(e){return e=(e=e.replace(/\\(\\)/g,t.helper.escapeCharactersCallback)).replace(/\\([`*_{}\[\]()>#+-.!])/g,t.helper.escapeCharactersCallback)})),t.subParser("encodeCode",(function(e){return e=(e=(e=e.replace(/&/g,"&amp;")).replace(/</g,"&lt;")).replace(/>/g,"&gt;"),e=t.helper.escapeCharacters(e,"*_{}[]\\",!1)})),t.subParser("encodeEmailAddress",(function(e){var r=[function(e){return"&#"+e.charCodeAt(0)+";"},function(e){return"&#x"+e.charCodeAt(0).toString(16)+";"},function(e){return e}];return e=(e='<a href="'+(e=(e="mailto:"+e).replace(/./g,(function(e){if("@"===e)e=r[Math.floor(2*Math.random())](e);else if(":"!==e){var t=Math.random();e=t>.9?r[2](e):t>.45?r[1](e):r[0](e)}return e})))+'">'+e+"</a>").replace(/">.+:/g,'">')})),t.subParser("escapeSpecialCharsWithinTagAttributes",(function(e){return e=e.replace(/(<[a-z\/!$]("[^"]*"|'[^']*'|[^'">])*>|<!(--.*?--\s*)+>)/gi,(function(e){var r=e.replace(/(.)<\/?code>(?=.)/g,"$1`");return r=t.helper.escapeCharacters(r,"\\`*_",!1)}))})),t.subParser("githubCodeBlocks",(function(e,r,n){return r.ghCodeBlocks?(e=n.converter._dispatch("githubCodeBlocks.before",e,r,n),e=(e=(e+="~0").replace(/(?:^|\n)```(.*)\n([\s\S]*?)\n```/g,(function(e,s,a){var o=r.omitExtraWLInCodeBlocks?"":"\n";return a=t.subParser("encodeCode")(a),a="<pre><code"+(s?' class="'+s+" language-"+s+'"':"")+">"+(a=(a=(a=t.subParser("detab")(a)).replace(/^\n+/g,"")).replace(/\n+$/g,""))+o+"</code></pre>",a=t.subParser("hashBlock")(a,r,n),"\n\n~G"+(n.ghCodeBlocks.push({text:e,codeblock:a})-1)+"G\n\n"}))).replace(/~0/,""),n.converter._dispatch("githubCodeBlocks.after",e,r,n)):e})),t.subParser("hashBlock",(function(e,r,t){return e=e.replace(/(^\n+|\n+$)/g,""),"\n\n~K"+(t.gHtmlBlocks.push(e)-1)+"K\n\n"})),t.subParser("hashElement",(function(e,r,t){return function(e,r){var n=r;return n=(n=(n=n.replace(/\n\n/g,"\n")).replace(/^\n/,"")).replace(/\n+$/g,""),n="\n\n~K"+(t.gHtmlBlocks.push(n)-1)+"K\n\n"}})),t.subParser("hashHTMLBlocks",(function(e,r,n){for(var s=["pre","div","h1","h2","h3","h4","h5","h6","blockquote","table","dl","ol","ul","script","noscript","form","fieldset","iframe","math","style","section","header","footer","nav","article","aside","address","audio","canvas","figure","hgroup","output","video","p"],a=function(e,r,t,s){var a=e;return-1!==t.search(/\bmarkdown\b/)&&(a=t+n.converter.makeHtml(r)+s),"\n\n~K"+(n.gHtmlBlocks.push(a)-1)+"K\n\n"},o=0;o<s.length;++o)e=t.helper.replaceRecursiveRegExp(e,a,"^(?: |\\t){0,3}<"+s[o]+"\\b[^>]*>","</"+s[o]+">","gim");return e=(e=(e=e.replace(/(\n[ ]{0,3}(<(hr)\b([^<>])*?\/?>)[ \t]*(?=\n{2,}))/g,t.subParser("hashElement")(e,r,n))).replace(/(<!--[\s\S]*?-->)/g,t.subParser("hashElement")(e,r,n))).replace(/(?:\n\n)([ ]{0,3}(?:<([?%])[^\r]*?\2>)[ \t]*(?=\n{2,}))/g,t.subParser("hashElement")(e,r,n))})),t.subParser("hashHTMLSpans",(function(e,r,n){for(var s=t.helper.matchRecursiveRegExp(e,"<code\\b[^>]*>","</code>","gi"),a=0;a<s.length;++a)e=e.replace(s[a][0],"~L"+(n.gHtmlSpans.push(s[a][0])-1)+"L");return e})),t.subParser("unhashHTMLSpans",(function(e,r,t){for(var n=0;n<t.gHtmlSpans.length;++n)e=e.replace("~L"+n+"L",t.gHtmlSpans[n]);return e})),t.subParser("hashPreCodeTags",(function(e,r,n){return e=t.helper.replaceRecursiveRegExp(e,(function(e,r,s,a){var o=s+t.subParser("encodeCode")(r)+a;return"\n\n~G"+(n.ghCodeBlocks.push({text:e,codeblock:o})-1)+"G\n\n"}),"^(?: |\\t){0,3}<pre\\b[^>]*>\\s*<code\\b[^>]*>","^(?: |\\t){0,3}</code>\\s*</pre>","gim")})),t.subParser("headers",(function(e,r,n){e=n.converter._dispatch("headers.before",e,r,n);var s=r.prefixHeaderId,a=isNaN(parseInt(r.headerLevelStart))?1:parseInt(r.headerLevelStart),o=r.smoothLivePreview?/^(.+)[ \t]*\n={2,}[ \t]*\n+/gm:/^(.+)[ \t]*\n=+[ \t]*\n+/gm,i=r.smoothLivePreview?/^(.+)[ \t]*\n-{2,}[ \t]*\n+/gm:/^(.+)[ \t]*\n-+[ \t]*\n+/gm;function l(e){var r,a=e.replace(/[^\w]/g,"").toLowerCase();return n.hashLinkCounts[a]?r=a+"-"+n.hashLinkCounts[a]++:(r=a,n.hashLinkCounts[a]=1),!0===s&&(s="section"),t.helper.isString(s)?s+r:r}return e=(e=(e=e.replace(o,(function(e,s){var o=t.subParser("spanGamut")(s,r,n),i=r.noHeaderId?"":' id="'+l(s)+'"',c="<h"+a+i+">"+o+"</h"+a+">";return t.subParser("hashBlock")(c,r,n)}))).replace(i,(function(e,s){var o=t.subParser("spanGamut")(s,r,n),i=r.noHeaderId?"":' id="'+l(s)+'"',c=a+1,u="<h"+c+i+">"+o+"</h"+c+">";return t.subParser("hashBlock")(u,r,n)}))).replace(/^(#{1,6})[ \t]*(.+?)[ \t]*#*\n+/gm,(function(e,s,o){var i=t.subParser("spanGamut")(o,r,n),c=r.noHeaderId?"":' id="'+l(o)+'"',u=a-1+s.length,p="<h"+u+c+">"+i+"</h"+u+">";return t.subParser("hashBlock")(p,r,n)})),e=n.converter._dispatch("headers.after",e,r,n)})),t.subParser("images",(function(e,r,n){function s(e,r,s,a,o,i,l,c){var u=n.gUrls,p=n.gTitles,h=n.gDimensions;if(s=s.toLowerCase(),c||(c=""),""===a||null===a){if(""!==s&&null!==s||(s=r.toLowerCase().replace(/ ?\n/g," ")),a="#"+s,t.helper.isUndefined(u[s]))return e;a=u[s],t.helper.isUndefined(p[s])||(c=p[s]),t.helper.isUndefined(h[s])||(o=h[s].width,i=h[s].height)}r=r.replace(/"/g,"&quot;"),r=t.helper.escapeCharacters(r,"*_",!1);var d='<img src="'+(a=t.helper.escapeCharacters(a,"*_",!1))+'" alt="'+r+'"';return c&&(c=c.replace(/"/g,"&quot;"),d+=' title="'+(c=t.helper.escapeCharacters(c,"*_",!1))+'"'),o&&i&&(d+=' width="'+(o="*"===o?"auto":o)+'"',d+=' height="'+(i="*"===i?"auto":i)+'"'),d+=" />"}return e=(e=(e=n.converter._dispatch("images.before",e,r,n)).replace(/!\[([^\]]*?)] ?(?:\n *)?\[(.*?)]()()()()()/g,s)).replace(/!\[(.*?)]\s?\([ \t]*()<?(\S+?)>?(?: =([*\d]+[A-Za-z%]{0,4})x([*\d]+[A-Za-z%]{0,4}))?[ \t]*(?:(['"])(.*?)\6[ \t]*)?\)/g,s),e=n.converter._dispatch("images.after",e,r,n)})),t.subParser("italicsAndBold",(function(e,r,t){return e=t.converter._dispatch("italicsAndBold.before",e,r,t),e=r.literalMidWordUnderscores?(e=(e=(e=e.replace(/(^|\s|>|\b)__(?=\S)([\s\S]+?)__(?=\b|<|\s|$)/gm,"$1<strong>$2</strong>")).replace(/(^|\s|>|\b)_(?=\S)([\s\S]+?)_(?=\b|<|\s|$)/gm,"$1<em>$2</em>")).replace(/(\*\*)(?=\S)([^\r]*?\S[*]*)\1/g,"<strong>$2</strong>")).replace(/(\*)(?=\S)([^\r]*?\S)\1/g,"<em>$2</em>"):(e=e.replace(/(\*\*|__)(?=\S)([^\r]*?\S[*_]*)\1/g,"<strong>$2</strong>")).replace(/(\*|_)(?=\S)([^\r]*?\S)\1/g,"<em>$2</em>"),e=t.converter._dispatch("italicsAndBold.after",e,r,t)})),t.subParser("lists",(function(e,r,n){function s(e,s){n.gListLevel++,e=e.replace(/\n{2,}$/,"\n");var a=/\n[ \t]*\n(?!~0)/.test(e+="~0");return e=(e=e.replace(/(\n)?(^[ \t]*)([*+-]|\d+[.])[ \t]+((\[(x|X| )?])?[ \t]*[^\r]+?(\n{1,2}))(?=\n*(~0|\2([*+-]|\d+[.])[ \t]+))/gm,(function(e,s,o,i,l,c,u){u=u&&""!==u.trim();var p=t.subParser("outdent")(l,r,n),h="";return c&&r.tasklists&&(h=' class="task-list-item" style="list-style-type: none;"',p=p.replace(/^[ \t]*\[(x|X| )?]/m,(function(){var e='<input type="checkbox" disabled style="margin: 0px 0.35em 0.25em -1.6em; vertical-align: middle;"';return u&&(e+=" checked"),e+=">"}))),s||p.search(/\n{2,}/)>-1?(p=t.subParser("githubCodeBlocks")(p,r,n),p=t.subParser("blockGamut")(p,r,n)):(p=(p=t.subParser("lists")(p,r,n)).replace(/\n$/,""),p=a?t.subParser("paragraphs")(p,r,n):t.subParser("spanGamut")(p,r,n)),p="\n<li"+h+">"+p+"</li>\n"}))).replace(/~0/g,""),n.gListLevel--,s&&(e=e.replace(/\s+$/,"")),e}function a(e,r,t){var n="ul"===r?/^ {0,2}\d+\.[ \t]/gm:/^ {0,2}[*+-][ \t]/gm,a=[],o="";if(-1!==e.search(n)){!function e(a){var i=a.search(n);-1!==i?(o+="\n\n<"+r+">"+s(a.slice(0,i),!!t)+"</"+r+">\n\n",n="ul"===(r="ul"===r?"ol":"ul")?/^ {0,2}\d+\.[ \t]/gm:/^ {0,2}[*+-][ \t]/gm,e(a.slice(i))):o+="\n\n<"+r+">"+s(a,!!t)+"</"+r+">\n\n"}(e);for(var i=0;i<a.length;++i);}else o="\n\n<"+r+">"+s(e,!!t)+"</"+r+">\n\n";return o}e=n.converter._dispatch("lists.before",e,r,n),e+="~0";var o=/^(([ ]{0,3}([*+-]|\d+[.])[ \t]+)[^\r]+?(~0|\n{2,}(?=\S)(?![ \t]*(?:[*+-]|\d+[.])[ \t]+)))/gm;return n.gListLevel?e=e.replace(o,(function(e,r,t){return a(r,t.search(/[*+-]/g)>-1?"ul":"ol",!0)})):(o=/(\n\n|^\n?)(([ ]{0,3}([*+-]|\d+[.])[ \t]+)[^\r]+?(~0|\n{2,}(?=\S)(?![ \t]*(?:[*+-]|\d+[.])[ \t]+)))/gm,e=e.replace(o,(function(e,r,t,n){return a(t,n.search(/[*+-]/g)>-1?"ul":"ol")}))),e=e.replace(/~0/,""),e=n.converter._dispatch("lists.after",e,r,n)})),t.subParser("outdent",(function(e){return e=(e=e.replace(/^(\t|[ ]{1,4})/gm,"~0")).replace(/~0/g,"")})),t.subParser("paragraphs",(function(e,r,n){for(var s=(e=(e=(e=n.converter._dispatch("paragraphs.before",e,r,n)).replace(/^\n+/g,"")).replace(/\n+$/g,"")).split(/\n{2,}/g),a=[],o=s.length,i=0;i<o;i++){var l=s[i];l.search(/~(K|G)(\d+)\1/g)>=0||(l=(l=t.subParser("spanGamut")(l,r,n)).replace(/^([ \t]*)/g,"<p>"),l+="</p>"),a.push(l)}for(o=a.length,i=0;i<o;i++){for(var c="",u=a[i],p=!1;u.search(/~(K|G)(\d+)\1/)>=0;){var h=RegExp.$1,d=RegExp.$2;c=(c="K"===h?n.gHtmlBlocks[d]:p?t.subParser("encodeCode")(n.ghCodeBlocks[d].text):n.ghCodeBlocks[d].codeblock).replace(/\$/g,"$$$$"),u=u.replace(/(\n\n)?~(K|G)\d+\2(\n\n)?/,c),/^<pre\b[^>]*>\s*<code\b[^>]*>/.test(u)&&(p=!0)}a[i]=u}return e=(e=(e=a.join("\n\n")).replace(/^\n+/g,"")).replace(/\n+$/g,""),n.converter._dispatch("paragraphs.after",e,r,n)})),t.subParser("runExtension",(function(e,r,t,n){if(e.filter)r=e.filter(r,n.converter,t);else if(e.regex){var s=e.regex;!s instanceof RegExp&&(s=new RegExp(s,"g")),r=r.replace(s,e.replace)}return r})),t.subParser("spanGamut",(function(e,r,n){return e=n.converter._dispatch("spanGamut.before",e,r,n),e=t.subParser("codeSpans")(e,r,n),e=t.subParser("escapeSpecialCharsWithinTagAttributes")(e,r,n),e=t.subParser("encodeBackslashEscapes")(e,r,n),e=t.subParser("images")(e,r,n),e=t.subParser("anchors")(e,r,n),e=t.subParser("autoLinks")(e,r,n),e=t.subParser("encodeAmpsAndAngles")(e,r,n),e=t.subParser("italicsAndBold")(e,r,n),e=(e=t.subParser("strikethrough")(e,r,n)).replace(/  +\n/g," <br />\n"),e=n.converter._dispatch("spanGamut.after",e,r,n)})),t.subParser("strikethrough",(function(e,r,t){return r.strikethrough&&(e=(e=t.converter._dispatch("strikethrough.before",e,r,t)).replace(/(?:~T){2}([\s\S]+?)(?:~T){2}/g,"<del>$1</del>"),e=t.converter._dispatch("strikethrough.after",e,r,t)),e})),t.subParser("stripBlankLines",(function(e){return e.replace(/^[ \t]+$/gm,"")})),t.subParser("stripLinkDefinitions",(function(e,r,n){return e=(e=(e+="~0").replace(/^ {0,3}\[(.+)]:[ \t]*\n?[ \t]*<?(\S+?)>?(?: =([*\d]+[A-Za-z%]{0,4})x([*\d]+[A-Za-z%]{0,4}))?[ \t]*\n?[ \t]*(?:(\n*)["|'(](.+?)["|')][ \t]*)?(?:\n+|(?=~0))/gm,(function(e,s,a,o,i,l,c){return s=s.toLowerCase(),n.gUrls[s]=t.subParser("encodeAmpsAndAngles")(a),l?l+c:(c&&(n.gTitles[s]=c.replace(/"|'/g,"&quot;")),r.parseImgDimensions&&o&&i&&(n.gDimensions[s]={width:o,height:i}),"")}))).replace(/~0/,"")})),t.subParser("tables",(function(e,r,n){if(!r.tables)return e;function s(e,s){return"<td"+s+">"+t.subParser("spanGamut")(e,r,n)+"</td>\n"}return e=(e=n.converter._dispatch("tables.before",e,r,n)).replace(/^[ \t]{0,3}\|?.+\|.+\n[ \t]{0,3}\|?[ \t]*:?[ \t]*(?:-|=){2,}[ \t]*:?[ \t]*\|[ \t]*:?[ \t]*(?:-|=){2,}[\s\S]+?(?:\n\n|~0)/gm,(function(e){var a,o=e.split("\n");for(a=0;a<o.length;++a)/^[ \t]{0,3}\|/.test(o[a])&&(o[a]=o[a].replace(/^[ \t]{0,3}\|/,"")),/\|[ \t]*$/.test(o[a])&&(o[a]=o[a].replace(/\|[ \t]*$/,""));var i,l,c,u,p=o[0].split("|").map((function(e){return e.trim()})),h=o[1].split("|").map((function(e){return e.trim()})),d=[],f=[],g=[],b=[];for(o.shift(),o.shift(),a=0;a<o.length;++a)""!==o[a].trim()&&d.push(o[a].split("|").map((function(e){return e.trim()})));if(p.length<h.length)return e;for(a=0;a<h.length;++a)g.push((i=h[a],/^:[ \t]*--*$/.test(i)?' style="text-align:left;"':/^--*[ \t]*:[ \t]*$/.test(i)?' style="text-align:right;"':/^:[ \t]*--*[ \t]*:$/.test(i)?' style="text-align:center;"':""));for(a=0;a<p.length;++a)t.helper.isUndefined(g[a])&&(g[a]=""),f.push((l=p[a],c=g[a],u=void 0,u="",l=l.trim(),r.tableHeaderId&&(u=' id="'+l.replace(/ /g,"_").toLowerCase()+'"'),"<th"+u+c+">"+(l=t.subParser("spanGamut")(l,r,n))+"</th>\n"));for(a=0;a<d.length;++a){for(var v=[],m=0;m<f.length;++m)t.helper.isUndefined(d[a][m]),v.push(s(d[a][m],g[m]));b.push(v)}return function(e,r){for(var t="<table>\n<thead>\n<tr>\n",n=e.length,s=0;s<n;++s)t+=e[s];for(t+="</tr>\n</thead>\n<tbody>\n",s=0;s<r.length;++s){t+="<tr>\n";for(var a=0;a<n;++a)t+=r[s][a];t+="</tr>\n"}return t+="</tbody>\n</table>\n"}(f,b)})),e=n.converter._dispatch("tables.after",e,r,n)})),t.subParser("unescapeSpecialChars",(function(e){return e=e.replace(/~E(\d+)E/g,(function(e,r){var t=parseInt(r);return String.fromCharCode(t)}))})),module.exports=t;
},{isPage:false,isComponent:false,currentFile:'detailpackage/wxParse/showdown.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("detailpackage/wxParse/wxDiscode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={strDiscode:function(e){return e=function(e){return e=(e=(e=e.replace(/\r\n/g,"")).replace(/\n/g,"")).replace(/code/g,"wxxxcode-style")}(e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&OElig;/g,"Œ")).replace(/&oelig;/g,"œ")).replace(/&Scaron;/g,"Š")).replace(/&scaron;/g,"š")).replace(/&Yuml;/g,"Ÿ")).replace(/&fnof;/g,"ƒ")).replace(/&circ;/g,"ˆ")).replace(/&tilde;/g,"˜")).replace(/&ensp;/g,"")).replace(/&emsp;/g,"")).replace(/&thinsp;/g,"")).replace(/&zwnj;/g,"")).replace(/&zwj;/g,"")).replace(/&lrm;/g,"")).replace(/&rlm;/g,"")).replace(/&ndash;/g,"–")).replace(/&mdash;/g,"—")).replace(/&lsquo;/g,"‘")).replace(/&rsquo;/g,"’")).replace(/&sbquo;/g,"‚")).replace(/&ldquo;/g,"“")).replace(/&rdquo;/g,"”")).replace(/&bdquo;/g,"„")).replace(/&dagger;/g,"†")).replace(/&Dagger;/g,"‡")).replace(/&bull;/g,"•")).replace(/&hellip;/g,"…")).replace(/&permil;/g,"‰")).replace(/&prime;/g,"′")).replace(/&Prime;/g,"″")).replace(/&lsaquo;/g,"‹")).replace(/&rsaquo;/g,"›")).replace(/&oline;/g,"‾")).replace(/&euro;/g,"€")).replace(/&trade;/g,"™")).replace(/&larr;/g,"←")).replace(/&uarr;/g,"↑")).replace(/&rarr;/g,"→")).replace(/&darr;/g,"↓")).replace(/&harr;/g,"↔")).replace(/&crarr;/g,"↵")).replace(/&lceil;/g,"⌈")).replace(/&rceil;/g,"⌉")).replace(/&lfloor;/g,"⌊")).replace(/&rfloor;/g,"⌋")).replace(/&loz;/g,"◊")).replace(/&spades;/g,"♠")).replace(/&clubs;/g,"♣")).replace(/&hearts;/g,"♥")).replace(/&diams;/g,"♦")).replace(/&#39;/g,"'")}(e=function(e){return e=(e=(e=(e=(e=e.replace(/&quot;/g,"'")).replace(/&amp;/g,"&")).replace(/&lt;/g,"<")).replace(/&gt;/g,">")).replace(/&#8226;/g,"•")}(e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&Alpha;/g,"Α")).replace(/&Beta;/g,"Β")).replace(/&Gamma;/g,"Γ")).replace(/&Delta;/g,"Δ")).replace(/&Epsilon;/g,"Ε")).replace(/&Zeta;/g,"Ζ")).replace(/&Eta;/g,"Η")).replace(/&Theta;/g,"Θ")).replace(/&Iota;/g,"Ι")).replace(/&Kappa;/g,"Κ")).replace(/&Lambda;/g,"Λ")).replace(/&Mu;/g,"Μ")).replace(/&Nu;/g,"Ν")).replace(/&Xi;/g,"Ν")).replace(/&Omicron;/g,"Ο")).replace(/&Pi;/g,"Π")).replace(/&Rho;/g,"Ρ")).replace(/&Sigma;/g,"Σ")).replace(/&Tau;/g,"Τ")).replace(/&Upsilon;/g,"Υ")).replace(/&Phi;/g,"Φ")).replace(/&Chi;/g,"Χ")).replace(/&Psi;/g,"Ψ")).replace(/&Omega;/g,"Ω")).replace(/&alpha;/g,"α")).replace(/&beta;/g,"β")).replace(/&gamma;/g,"γ")).replace(/&delta;/g,"δ")).replace(/&epsilon;/g,"ε")).replace(/&zeta;/g,"ζ")).replace(/&eta;/g,"η")).replace(/&theta;/g,"θ")).replace(/&iota;/g,"ι")).replace(/&kappa;/g,"κ")).replace(/&lambda;/g,"λ")).replace(/&mu;/g,"μ")).replace(/&nu;/g,"ν")).replace(/&xi;/g,"ξ")).replace(/&omicron;/g,"ο")).replace(/&pi;/g,"π")).replace(/&rho;/g,"ρ")).replace(/&sigmaf;/g,"ς")).replace(/&sigma;/g,"σ")).replace(/&tau;/g,"τ")).replace(/&upsilon;/g,"υ")).replace(/&phi;/g,"φ")).replace(/&chi;/g,"χ")).replace(/&psi;/g,"ψ")).replace(/&omega;/g,"ω")).replace(/&thetasym;/g,"ϑ")).replace(/&upsih;/g,"ϒ")).replace(/&piv;/g,"ϖ")).replace(/&middot;/g,"·")}(e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&forall;/g,"∀")).replace(/&part;/g,"∂")).replace(/&exists;/g,"∃")).replace(/&empty;/g,"∅")).replace(/&nabla;/g,"∇")).replace(/&isin;/g,"∈")).replace(/&notin;/g,"∉")).replace(/&ni;/g,"∋")).replace(/&prod;/g,"∏")).replace(/&sum;/g,"∑")).replace(/&minus;/g,"−")).replace(/&lowast;/g,"∗")).replace(/&radic;/g,"√")).replace(/&prop;/g,"∝")).replace(/&infin;/g,"∞")).replace(/&ang;/g,"∠")).replace(/&and;/g,"∧")).replace(/&or;/g,"∨")).replace(/&cap;/g,"∩")).replace(/&cap;/g,"∪")).replace(/&int;/g,"∫")).replace(/&there4;/g,"∴")).replace(/&sim;/g,"∼")).replace(/&cong;/g,"≅")).replace(/&asymp;/g,"≈")).replace(/&ne;/g,"≠")).replace(/&le;/g,"≤")).replace(/&ge;/g,"≥")).replace(/&sub;/g,"⊂")).replace(/&sup;/g,"⊃")).replace(/&nsub;/g,"⊄")).replace(/&sube;/g,"⊆")).replace(/&supe;/g,"⊇")).replace(/&oplus;/g,"⊕")).replace(/&otimes;/g,"⊗")).replace(/&perp;/g,"⊥")).replace(/&sdot;/g,"⋅")}(e)))))},urlToHttpUrl:function(e,a){return new RegExp("^//").test(e)&&(e=a+":"+e),e}};
},{isPage:false,isComponent:false,currentFile:'detailpackage/wxParse/wxDiscode.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("detailpackage/wxParse/wxParse.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/defineProperty"),t=require("../../@babel/runtime/helpers/createForOfIteratorHelper"),a=r(require("./showdown.js")),i=r(require("./html2json.js"));function r(e){return e&&e.__esModule?e:{default:e}}var n=0,d=0;function o(e){var t=e.target.dataset.src,a=e.target.dataset.from;void 0!==a&&a.length>0&&wx.previewImage({current:t,urls:this.data[a].imageUrls})}function s(a){var i=a.target.dataset.from,r=a.target.dataset.idx;void 0!==i&&i.length>0&&function(a,i,r,o){var s=r.data[o];if(!s||0==s.images.length)return;var l=s.images,g=function(e,t,a,i){var r,o=0,s=0,l={},g=a.data[i].view.imagePadding;d,e>(r=n-2*g)?(s=(o=r)*t/e,l.imageWidth=o,l.imageheight=s):(l.imageWidth=e,l.imageheight=t);return l}(a.detail.width,a.detail.height,r,o);if(!l[i])return;var h,v=l[i].index,m="".concat(o),u=t(v.split("."));try{for(u.s();!(h=u.n()).done;){var f=h.value;m+=".nodes[".concat(f,"]")}}catch(e){u.e(e)}finally{u.f()}var c=m+".width",w=m+".height";r.setData(e(e({},c,g.imageWidth),w,g.imageheight))}(a,r,this,i)}wx.getSystemInfo({success:function(e){n=e.windowWidth,d=e.windowHeight}}),module.exports={wxParse:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"wxParseData",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"html",r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:'<div class="color:red;">数据不能为空</div>',n=arguments.length>3?arguments[3]:void 0,d=arguments.length>4?arguments[4]:void 0,l=arguments.length>5?arguments[5]:void 0,g=n,h={};if("original"==t)h=r;else if("html"==t)h=i.default.html2json(r,e);else if("md"==t||"markdown"==t){var v=new a.default.Converter,m=v.makeHtml(r);h=i.default.html2json(m,e)}h.view={},h.view.imagePadding=0,void 0!==d&&(h.view.imagePadding=d);var u={};u[e]=h,g.setData(u,(function(){l&&l()})),g.wxParseImgLoad=s,g.wxParseImgTap=o},wxParseTemArray:function(e,t,a,i){for(var r=[],n=i.data,d=null,o=0;o<a;o++){var s=n[t+o].nodes;r.push(s)}e=e||"wxParseTemArray",(d=JSON.parse('{"'+e+'":""}'))[e]=r,i.setData(d)}};
},{isPage:false,isComponent:false,currentFile:'detailpackage/wxParse/wxParse.js'});$gwx7_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_0 || [];
function gz$gwx7_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'article__author article__flex-center article__flex-start'])
Z([[2,'!'],[[7],[3,'noHead']]])
Z([3,'toPageAuthor'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'nav']]],[[2,'!='],[[7],[3,'theme']],[1,'authors']]])
Z([[6],[[7],[3,'memberInfo']],[3,'publishIpName']])
Z([[2,'&&'],[[7],[3,'follow']],[[7],[3,'followLoad']]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_0=true;
var x=['./detailpackage/component/article-author/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_0_1()
var oD=_n('view')
_rz(z,oD,'class',0,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
}
var hG=_n('view')
_rz(z,hG,'catchtap',2,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,3,e,s,gg)){oH.wxVkey=1
var cI=_v()
_(oH,cI)
if(_oz(z,4,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
}
oH.wxXCkey=1
_(oD,hG)
var cF=_v()
_(oD,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/article-author/index.wxml'] = [$gwx7_XC_0, './detailpackage/component/article-author/index.wxml'];else __wxAppCode__['detailpackage/component/article-author/index.wxml'] = $gwx7_XC_0( './detailpackage/component/article-author/index.wxml' );
	;__wxRoute = "detailpackage/component/article-author/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/article-author/index.js";define("detailpackage/component/article-author/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../../../utils/cache/cacheutil.js")),n=u(require("../../../utils/debounce.js")),o=u(require("../../../service/user")),i=require("../../../service/follow.js");function u(e){return e&&e.__esModule?e:{default:e}}Component({properties:{nav:{type:Boolean,value:!1},theme:{type:String,value:""},noHead:{type:Boolean,value:!1},noExt:{type:Boolean,value:!1},follow:{type:Boolean,value:!0},unfollow:{type:Boolean,value:!1},hideGuide:{type:Boolean,value:!1},bizId:{type:Number,value:0},bizType:{type:Number,value:0},memberInfo:{type:Object,value:{authorId:0,memberId:0,avatar:"",nickname:"",publishtime:""},observer:function(e){e&&e.memberId&&this.data.follow&&this.handleAuthorFollowStatus(e.memberId),e&&e.publishIpName&&this.setData({publishIpName:e.publishIpName.replace(/市|省/g,"")})}},relatedSeriesInfo:{type:Object,value:""}},data:{avatarDefault:"",followLoad:!1,followed:!1,toPageAuthors:!1,animationData:null,publishIpName:""},lifetimes:{attached:function(){var e=o.default.getUser();if(e&&(!e||e.userid)){var t=this.data.memberInfo;if(t){var a=t.memberId;this.setData({follow:e.userid!==parseInt(a)})}}}},pageLifetimes:{show:function(){var e=this.data,t=e.follow,a=e.memberInfo,r=e.toPageAuthors;t&&r&&a&&(console.log("刷新状态"),this.handleAuthorFollowStatus(a.memberId),this.data.toPageAuthors=!1)}},methods:{avatarError:function(){this.setData({avatarDefault:"https://x.autoimg.cn/news/miniprogram/touxiang2.png"})},toPageAuthor:(0,n.default)((function(){var e=this.data,t=e.theme,a=e.bizType,r=e.memberInfo,n=r.authorId,i=r.memberId;if(11!==a){var u=0;1===a&&(u=1),3===a&&(u=10),[12,13,14,206].includes(a)&&(u=2);var l=o.default.getUser();if(!(l&&l.userid||0!=u))return getApp().AH_STAT.Event.stat("evt","click","auto_login_enter_click",{source:0}),void o.default.appLogin({statArgv:{source:0}});var s=[];if(s.push("authors"===t),s.push(5===a),s.push(!i),s.push(1===a&&!n),!s.includes(!0)){var c=getCurrentPages();"tool-package/pages/editor/index"!==c[c.length-1].route&&(this.data.toPageAuthors=!0,wx.navigateTo({url:"/tool-package/pages/editor/index?authorid=".concat(n||0,"&memberid=").concat(i,"&identitytype=").concat(u)}))}}}),300),handleAuthorFollowStatus:function(e){var r=this;return a(t().mark((function a(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,(0,i.followQueryStatus)(e);case 4:n=t.sent,r.dataset.followed=n,r.setData({followed:n,followLoad:!0}),r.guideOperationStepInit();case 8:case"end":return t.stop()}}),a)})))()},followClick:(0,n.default)((function(e){var t=this,a=this.data,r=a.unfollow,n=a.bizId,o=a.bizType,i=a.memberInfo,u=i.authorId,l=i.memberId,s=i.identityType,c=e.currentTarget.dataset.type,d={bizId:n,bizType:o,authorId:u||0,memberId:l,identityType:s||0};"follow"===c&&(getApp().AH_STAT.Event.stat("evt","click","auto_mini_follow_author_click",d),this.handleFollowClick(1)),r&&"cancel"===c&&wx.showModal({title:"是否取消关注",success:function(e){e.confirm&&(getApp().AH_STAT.Event.stat("evt","click","auto_cancel_mini_cancel_author_click",d),t.handleFollowClick(2))}})}),300),handleFollowClick:function(r){var n=this;return a(t().mark((function a(){var o,u,l,s,c,d,p,f,m;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=n.data,u=o.bizType,l=o.memberInfo,s=o.memberInfo,c=s.memberId,d=s.renderNumber,t.next=3,(0,i.followAction)(r,c,u);case 3:p=t.sent,n.setData({followed:p}),f=getCurrentPages(),(m=f[f.length-1]).data.memberInfo&&m.setData({memberInfo:e(e({},l),{},{renderNumber:d?d+1:0})});case 8:case"end":return t.stop()}}),a)})))()},guideFollowsAnimation:function(){var e=this;return a(t().mark((function a(){var r,n,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(getApp().AH_STAT.Event.stat("evt","show","auto_login_enter_window_show",{source:6}),r=e.data.followed,(n=[]).push(r),!n.includes(!0)){t.next=6;break}return t.abrupt("return");case 6:(o=wx.createAnimation()).scale(1.05).step({duration:300,timingFunction:"linear"}),[1,2].map((function(e){[-5,0,5,0].map((function(e){o.rotateZ(e).step({duration:75,timingFunction:"linear"})}))})),o.scale(1).step({duration:300,timingFunction:"linear"}),e.setData({animationData:o.export()});case 11:case"end":return t.stop()}}),a)})))()},guideOperationStepInit:function(){var e=this;return a(t().mark((function a(){var n,o,i,u,l,s,c,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data,o=n.nav,i=n.follow,u=n.bizType,l=n.hideGuide,(s=[]).push(o),s.push(!i),s.push(u<=0),s.push(l),!s.includes(!0)){t.next=8;break}return t.abrupt("return");case 8:if(!wx.canIUse("getEnterOptionsSync")){t.next=14;break}if(c=[1154,1177,1195,1208],d=wx.getEnterOptionsSync(),!(c.indexOf(parseInt(d.scene))>=0)){t.next=14;break}return e.guideFollowsAnimation(),t.abrupt("return");case 14:r.default.remove(r.default.guideNewFunctionArticle);case 15:case"end":return t.stop()}}),a)})))()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/article-author/index.js'});require("detailpackage/component/article-author/index.js");$gwx7_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_1 || [];
function gz$gwx7_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'doc-box '],[[2,'?:'],[[2,'=='],[[7],[3,'flexEvenly']],[1,true]],[1,'flexEvenly'],[1,'']]])
Z([[7],[3,'like']])
Z([3,'handleLike'])
Z([3,'doc__item'])
Z([[7],[3,'likeStatus']])
Z([[2,'!'],[[7],[3,'likeStatus']]])
Z([[7],[3,'isShowCollect']])
Z([[7],[3,'timeline']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_1=true;
var x=['./detailpackage/component/article-doc-option/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_1_1()
var lK=_n('view')
_rz(z,lK,'class',0,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,1,e,s,gg)){aL.wxVkey=1
var bO=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,4,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,5,e,s,gg)){xQ.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(aL,bO)
}
var tM=_v()
_(lK,tM)
if(_oz(z,6,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(lK,eN)
if(_oz(z,7,e,s,gg)){eN.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(r,lK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/article-doc-option/index.wxml'] = [$gwx7_XC_1, './detailpackage/component/article-doc-option/index.wxml'];else __wxAppCode__['detailpackage/component/article-doc-option/index.wxml'] = $gwx7_XC_1( './detailpackage/component/article-doc-option/index.wxml' );
	;__wxRoute = "detailpackage/component/article-doc-option/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/article-doc-option/index.js";define("detailpackage/component/article-doc-option/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator");require("../../../@babel/runtime/helpers/Arrayincludes");var a,i=(a=require("../../../utils/debounce.js"))&&a.__esModule?a:{default:a},r=require("../../../service/complex/activity-helper.js"),l=require("../../../service/subscribe.js");var c=[{type:38,tempId:"A2LCaE6C5aSB-sZCxhWd5jh0SSmQE0NNpIEQSz-xJhA"},{type:39,tempId:"1tJQRyrozia8QjoKw-G47OA-asHow4hhQFmSny02io0"}];function s(e,t){if("帖子视频"===t)return 2;var a={"原创文章":"1","车家号长文":"1","车家号轻文":"1",5:"1","原创视频":"2","车家号视频":"2"};return a[e]?a[e]:"1"}Component({properties:{dataType:{type:[String,Number],value:0},bizType:{type:String,value:""},bizId:{type:Number,value:0},like:{type:Boolean,value:!1},likeStatus:{type:Boolean,value:!1},collectStatus:{type:Boolean,value:!1},relatedSeriesId:{type:String,value:""},isShowCollect:{type:Boolean,value:!0},flexEvenly:{type:Boolean,value:!1}},data:{timeline:!0},lifetimes:{attached:function(){var e=this;(setTimeout((function(){getApp().AH_STAT.Event.stat("evt","show","auto_mini_operation_show",{contenttype:s(e.data.bizType,e.data.dataType)})}),700),getApp().globalIsPc())?this.setData({timeline:!1}):this.data.like&&getApp().AH_STAT.Event.stat("evt","show","auto_login_enter_window_show",{source:4})}},methods:{handleLike:(0,i.default)((function(){this.data.likeStatus||(this.handleClickStat("like"),this.triggerEvent("like"),this.subscribe())}),300),handleCollect:(0,i.default)((function(){this.data.collectStatus||(this.handleClickStat("collect"),this.triggerEvent("collect"),this.subscribe())}),300),handleForward:(0,i.default)((function(){this.handleClickStat("forward"),this.subscribe(!1)}),300),handlePoster:(0,i.default)((function(){var e=this;this.handleClickStat("share"),this.triggerEvent("share");var t=getCurrentPages(),a=t[t.length-1];this.completeTaskTimer=setTimeout((function(){(0,r.completeTaskClick)(a,10),clearTimeout(e.completeTaskTimer)}),3e3)}),300),handleClickStat:(0,i.default)((function(e){var t=this.data,a=t.dataType,i=t.bizType,r=t.bizId,l=!1;[3,14,"帖子视频"].includes(a)&&(l=!0),getApp().AH_STAT.Event.stat("evt","click",{"true-like":"video_details_zan_click","true-cancle-like":"video_details_cancle_zan_click","true-collect":"video_details_collect_click","true-share":"video_details_share_click","true-forward":"video_details_forward_click","false-like":"article_details_zan_click","false-cancle-like":"article_details_cancle_zan_click","false-collect":"article_details_collect_click","false-share":"article_details_share_click","false-forward":"article_details_forward_click"}["".concat(l,"-").concat(e)],{bizType:i,bizId:r,from:1,typeid:1})}),300),subscribe:function(){var a=arguments,i=this;return t(e().mark((function t(){var r,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=!(a.length>0&&void 0!==a[0])||a[0],wx.getStorageSync("cachekey.userinfo")||!r){e.next=4;break}return e.abrupt("return");case 4:if(e.prev=4,(s=i.data.relatedSeriesId)&&0!=s){e.next=8;break}return e.abrupt("return");case 8:(0,l.subscribeProcess)(c,{cityId:0,seriesId:s,objectId:s}),e.next=13;break;case 11:e.prev=11,e.t0=e.catch(4);case 13:case"end":return e.stop()}}),t,null,[[4,11]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/article-doc-option/index.js'});require("detailpackage/component/article-doc-option/index.js");$gwx7_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_2 || [];
function gz$gwx7_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_2=true;
var x=['./detailpackage/component/article-guide-add/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/article-guide-add/index.wxml'] = [$gwx7_XC_2, './detailpackage/component/article-guide-add/index.wxml'];else __wxAppCode__['detailpackage/component/article-guide-add/index.wxml'] = $gwx7_XC_2( './detailpackage/component/article-guide-add/index.wxml' );
	;__wxRoute = "detailpackage/component/article-guide-add/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/article-guide-add/index.js";define("detailpackage/component/article-guide-add/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=i(require("../../../requests/request")),n=i(require("../../../utils/debounce"));function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{seriesid:{type:[Number,String],value:0,observer:function(e){e&&this.getGroupenter()}},biztype:{type:Number,value:0}},data:{groupInfo:null},methods:{getGroupenter:function(){var n=this;return r(e().mark((function r(){var i,u,a,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=n.data.seriesid){e.next=3;break}return e.abrupt("return");case 3:return e.prev=3,u={seriesid:i},e.next=7,t.default.getGroupenter({data:u});case 7:if(a=e.sent,console.log("res",a),!(0!=a.returncode||a.result.count<=0)&&a.result.list[0]&&a.result.list[0].groupQrCode){e.next=11;break}throw a;case 11:s=a.result,n.setData({groupInfo:s.list[0]}),e.next=19;break;case 15:e.prev=15,e.t0=e.catch(3),console.error("获取群二维码-error",e.t0),n.setData({groupInfo:null});case 19:case"end":return e.stop()}}),r,null,[[3,15]])})))()},groupTap:(0,n.default)((function(){var e=this.data,r=e.biztype,t=e.seriesid;try{var n="article";[3,14].indexOf(r)>-1&&(n="video"),getApp().AH_STAT.Event.stat("evt","click","auto_".concat(n,"_page_joinchat_click"),{typeid:1,seriesid:t,objectid:0,cityid:0})}catch(e){console.error(e)}wx.navigateTo({url:"/publicPackage/pages/guide-group-code/index?seriesid=".concat(t,"&cityid=0")})}),200)}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/article-guide-add/index.js'});require("detailpackage/component/article-guide-add/index.js");$gwx7_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_3 || [];
function gz$gwx7_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'likeBoxShow']])
Z([3,'handleLike'])
Z([3,'like-content'])
Z([3,'like-icon'])
Z([[7],[3,'likeStatus']])
Z([[2,'!'],[[7],[3,'likeStatus']]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_3=true;
var x=['./detailpackage/component/article-like-row/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_3_1()
var cT=_v()
_(r,cT)
if(_oz(z,0,e,s,gg)){cT.wxVkey=1
var hU=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oV=_n('view')
_rz(z,oV,'class',3,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,4,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,5,e,s,gg)){oX.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
_(hU,oV)
_(cT,hU)
}
cT.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/article-like-row/index.wxml'] = [$gwx7_XC_3, './detailpackage/component/article-like-row/index.wxml'];else __wxAppCode__['detailpackage/component/article-like-row/index.wxml'] = $gwx7_XC_3( './detailpackage/component/article-like-row/index.wxml' );
	;__wxRoute = "detailpackage/component/article-like-row/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/article-like-row/index.js";define("detailpackage/component/article-like-row/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e,t=(e=require("../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({properties:{bizType:{type:Number,value:0},bizId:{type:Number,value:0},likeCount:{type:Number,value:0,observer:function(e){e&&this.likeBoxShowClick()}},likeStatus:{type:Boolean,value:!1}},data:{likeBoxShow:!1,likeCountFormat:""},methods:{likeBoxShowClick:function(){var e=this.data,t=e.likeCount,i=e.likeBoxShow;if(!(t<10)){var l=t;t>1e4&&(l="".concat((t/1e4).toFixed(1),"万")),this.setData({likeBoxShow:!0,likeCountFormat:l}),i||getApp().AH_STAT.Event.stat("evt","show","auto_login_enter_window_show",{source:4})}},handleLike:(0,t.default)((function(){if(!this.data.likeStatus){this.triggerEvent("like");var e=this.data,t=e.bizType,i=e.bizId,l=!1;[3,14].includes(t)&&(l=!0),getApp().AH_STAT.Event.stat("evt","click",{"true-like":"video_details_zan_click","true-cancle-like":"video_details_cancle_zan_click","false-like":"article_details_zan_click","false-cancle-like":"article_details_cancle_zan_click"}["".concat(l,"-like")],{bizType:t,bizId:i})}}),300)}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/article-like-row/index.js'});require("detailpackage/component/article-like-row/index.js");$gwx7_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_4 || [];
function gz$gwx7_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_4=true;
var x=['./detailpackage/component/article-pagination/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_4_1()
var aZ=_v()
_(r,aZ)
if(_oz(z,0,e,s,gg)){aZ.wxVkey=1
}
aZ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/article-pagination/index.wxml'] = [$gwx7_XC_4, './detailpackage/component/article-pagination/index.wxml'];else __wxAppCode__['detailpackage/component/article-pagination/index.wxml'] = $gwx7_XC_4( './detailpackage/component/article-pagination/index.wxml' );
	;__wxRoute = "detailpackage/component/article-pagination/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/article-pagination/index.js";define("detailpackage/component/article-pagination/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../utils/debounce.js"))&&t.__esModule?t:{default:t};Component({properties:{current:{type:Number,value:0},options:{type:Array,value:[]}},data:{show:!1,nextPage:0},methods:{templateBindPrevPage:(0,e.default)((function(){var t=this.data,e=(t.options,t.current);0!==e&&this.triggerEvent("change",e-1)})),templateBindNextPage:(0,e.default)((function(){var t=this.data,e=t.options,a=t.current;console.log("下一页",a,e.length),a!==e.length-1&&(this.data.nextPage=a+1,this.triggerEvent("change",a+1))})),templateBindPagesShow:(0,e.default)((function(t){this.setData({show:!this.data.show})})),templateBindChangePage:(0,e.default)((function(t){this.templateBindPagesShow(),this.triggerEvent("change",t.currentTarget.dataset.index)}))}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/article-pagination/index.js'});require("detailpackage/component/article-pagination/index.js");$gwx7_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_5 || [];
function gz$gwx7_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'imageList']],[[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,0]]])
Z([3,'car-banner'])
Z([a,[3,'height: '],[[7],[3,'swiperHeight']],[3,'px;']])
Z(z[2][2])
Z([[2,'&&'],[[7],[3,'swiperHeight']],[[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_5=true;
var x=['./detailpackage/component/banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_5_1()
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
var b3=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,3,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
if(_oz(z,4,e,s,gg)){x5.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
_(e2,b3)
}
e2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/banner/index.wxml'] = [$gwx7_XC_5, './detailpackage/component/banner/index.wxml'];else __wxAppCode__['detailpackage/component/banner/index.wxml'] = $gwx7_XC_5( './detailpackage/component/banner/index.wxml' );
	;__wxRoute = "detailpackage/component/banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/banner/index.js";define("detailpackage/component/banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator");Component({properties:{list:{type:Array,value:[],observer:function(t){t.length>0&&t&&this.getSwiperHeight(t)}},autoplay:{type:Boolean,value:!1},indicator:{type:Boolean,value:!0}},data:{current:1,swiperHeight:getApp().globalData.windowWidth/25*9,imageList:[]},methods:{swiperChange:function(t){var e=t.detail.current;this.setData({current:e+1})},toPreview:function(t){var e=this.data.imageList.map((function(t){return t.url})),r=t.currentTarget.dataset.item.url;wx.previewImage({current:r,urls:e})},getSwiperHeight:function(r){var a=this;return e(t().mark((function e(){var i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.getImgHighEst(r);case 2:i=t.sent,a.setData({swiperHeight:i});case 4:case"end":return t.stop()}}),e)})))()},getImgHighEst:function(t){var e=this,r=getApp().globalData.windowWidth;return new Promise((function(a,i){var n=r/.75,s=0,u=0,o=0,h=t.map((function(t){return{url:t.startsWith("http://")?t.replace(/^http:\/\//i,"https://"):t,showType:0}}));t.forEach((function(i,p){wx.getImageInfo({src:i.startsWith("http://")?i.replace(/^http:\/\//i,"https://"):i,success:function(i){var c=i.width/i.height,g=r/c;g>u&&(u=g),u>n?(s=n,u=n,h[p].showType=1):s=u,++o==t.length&&(e.setData({imageList:h}),a(s))},fail:function(r){++o==t.length&&(e.setData({imageList:h}),a(s))}})}))}))}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/banner/index.js'});require("detailpackage/component/banner/index.js");$gwx7_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_6 || [];
function gz$gwx7_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'itemdata']],[3,'dealerPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_6=true;
var x=['./detailpackage/component/carshow-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_6_1()
var f7=_v()
_(r,f7)
if(_oz(z,0,e,s,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/carshow-card/index.wxml'] = [$gwx7_XC_6, './detailpackage/component/carshow-card/index.wxml'];else __wxAppCode__['detailpackage/component/carshow-card/index.wxml'] = $gwx7_XC_6( './detailpackage/component/carshow-card/index.wxml' );
	;__wxRoute = "detailpackage/component/carshow-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/carshow-card/index.js";define("detailpackage/component/carshow-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../utils/debounce.js"))&&e.__esModule?e:{default:e};var i="xs_wxapp_9999999999_WZXQYXDJ_0000_2nVCib0Z";Component({properties:{itemdata:{type:Object,value:null}},data:{},lifetimes:{ready:function(){var e=this;this.__observerCard=wx.createIntersectionObserver(this),this.__observerCard.relativeToViewport({top:0,bottom:-100}).observe(".car__infos__button",(function(t){if(0!=t.intersectionRatio){var a=e.data.itemdata,s=a.seriesId,r=a.specId;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:i,seriesid:s,specid:r})}}))},detached:function(){this.__observerCard&&this.__observerCard.disconnect()}},methods:{toPageSeries:(0,t.default)((function(){var e=this.data.itemdata,t=e.seriesId,i=e.specId;i?wx.navigateTo({url:"/car-package/pages/series/index?specid=".concat(i)}):wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t)})}),300),toInquiry:(0,t.default)((function(){var e=this.data.itemdata,t=e.seriesId,a=e.specId;getApp().ah_stat().Event.stat("evt","click","wenzhangchaolian-xunjia-first-click"),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:i,seriesid:t,specid:a}),getApp().inquiry({linkid:i,seriesid:t,specid:a})}),300)}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/carshow-card/index.js'});require("detailpackage/component/carshow-card/index.js");$gwx7_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_7 || [];
function gz$gwx7_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideClick'])
Z([3,'center'])
Z([[7],[3,'show']])
Z([3,'9999'])
Z([[2,'!=='],[[7],[3,'codeTimeCount']],[1,60]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_7=true;
var x=['./detailpackage/component/check-code/check-code.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_7_1()
var h9=_mz(z,'pop-up',['bind:hide',0,'position',1,'show',1,'zIndex',2],[],e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,4,e,s,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
_(r,h9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/check-code/check-code.wxml'] = [$gwx7_XC_7, './detailpackage/component/check-code/check-code.wxml'];else __wxAppCode__['detailpackage/component/check-code/check-code.wxml'] = $gwx7_XC_7( './detailpackage/component/check-code/check-code.wxml' );
	;__wxRoute = "detailpackage/component/check-code/check-code";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/check-code/check-code.js";define("detailpackage/component/check-code/check-code.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../../../utils/debounce.js")),i=u(require("../../../utils/util")),s=require("../../../utils/verify");function u(e){return e&&e.__esModule?e:{default:e}}var o,a="";Component({properties:{inputNum:{type:Number,value:6}},data:{show:!1,inputWidth:"58rpx",inputHeight:"74rpx",codeTimeCount:60,codeIsFocus:!1},lifetimes:{attached:(o=n(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.initCode();case 1:case"end":return e.stop()}}),e,this)}))),function(){return o.apply(this,arguments)})},pageLifetimes:{show:function(){this.initCode()}},methods:{hideClick:(0,r.default)((function(){this.setData({show:!1})}),300),showClick:(0,r.default)((function(e){var t=this;this.setData({submitPhone:e,codeTimeCount:60},(function(){t.getCodeClick("onLoad")}))}),300),initCode:function(){var e=this.data.inputNum,t=Array.from({length:e},(function(){return""}));this.setData({inputLength:t})},resetFocus:function(){this.setData({codeIsFocus:!0})},blurFocus:function(){this.setData({codeIsFocus:!1})},cinSubmitInfo:function(r){for(var i=this,u=r.currentTarget.dataset.value,o=r.detail.value,c=this.data,h=c.inputLength,f=c.submitPhone,l=o.trim(),d=l.split(""),p=0;p<6;p++)null!=d[p]?h[p]=d[p]:h[p]="";this.setData(e(e({},u,l),"inputLength",h),n(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(6!==l.length){e.next=17;break}if(a!==l){e.next=3;break}return e.abrupt("return");case 3:return a=l,e.prev=4,e.next=7,(0,s.smsValidateCodeV2)(f,l);case 7:if(e.sent){e.next=11;break}return wx.showToast({icon:"none",title:"验证码不正确"}),e.abrupt("return");case 11:i.setData({show:!1,submitCode:"",inputLength:Array(6).fill("")},(function(){i.triggerEvent("code")})),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(4),console.error(e.t0);case 17:case"end":return e.stop()}}),e,null,[[4,14]])}))))},getCodeClick:(0,r.default)(function(){var e=n(t().mark((function e(n){var r,u,o,a;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,u=r.submitPhone,60===r.codeTimeCount){e.next=4;break}return console.log("已发送验证码，请稍等。。。"),e.abrupt("return");case 4:if(!(o=i.default.regExpPhone(u))){e.next=8;break}return wx.showToast({icon:"none",title:o}),e.abrupt("return");case 8:if("onLoad"!==n){e.next=28;break}return e.prev=9,e.next=12,new Promise((function(e){wx.getNetworkType({success:function(t){"none"===t.networkType&&e(!0),e(!1)},fail:function(){e(!1)}})}));case 12:if(!e.sent){e.next=16;break}return wx.showToast({icon:"none",title:"当前无法访问网络"}),e.abrupt("return");case 16:return e.next=18,(0,s.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:u},!0);case 18:if(!((a=e.sent)&&11===a.returncode||a&&13===a.returncode)){e.next=21;break}return e.abrupt("return");case 21:return this.setData({show:!0,code_isFocus:!0}),e.abrupt("return");case 25:e.prev=25,e.t0=e.catch(9),console.error(e.t0);case 28:(0,s.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:u},!0),this.setData({show:!0});case 30:case"end":return e.stop()}}),e,this,[[9,25]])})));return function(t){return e.apply(this,arguments)}}())}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/check-code/check-code.js'});require("detailpackage/component/check-code/check-code.js");$gwx7_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_8 || [];
function gz$gwx7_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'imageList']],[[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,0]]])
Z([a,[3,'car-banner '],[[2,'?:'],[[2,'&&'],[[7],[3,'imageList']],[[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,1]]],[1,''],[1,'nopad']]])
Z([a,[3,'height: '],[[7],[3,'swiperHeight']],[3,'px;']])
Z(z[2][2])
Z([[2,'&&'],[[7],[3,'swiperHeight']],[[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_8=true;
var x=['./detailpackage/component/club-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_8_1()
var oBB=_v()
_(r,oBB)
if(_oz(z,0,e,s,gg)){oBB.wxVkey=1
var lCB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,3,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,4,e,s,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(oBB,lCB)
}
oBB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/club-banner/index.wxml'] = [$gwx7_XC_8, './detailpackage/component/club-banner/index.wxml'];else __wxAppCode__['detailpackage/component/club-banner/index.wxml'] = $gwx7_XC_8( './detailpackage/component/club-banner/index.wxml' );
	;__wxRoute = "detailpackage/component/club-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/club-banner/index.js";define("detailpackage/component/club-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator");Component({properties:{list:{type:Array,value:[],observer:function(t){t.length>0&&t&&this.getSwiperHeight(t)}},autoplay:{type:Boolean,value:!1},indicator:{type:Boolean,value:!0}},data:{current:1,swiperHeight:getApp().globalData.windowWidth/3*4,imageList:[]},methods:{swiperChange:function(t){var e=t.detail.current;this.setData({current:e+1})},toPreview:function(t){var e=this.data.imageList.map((function(t){return t.url})),r=t.currentTarget.dataset.item.url;wx.previewImage({current:r,urls:e})},getSwiperHeight:function(r){var i=this;return e(t().mark((function e(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,i.getImgHighEst(r);case 2:a=t.sent,i.setData({swiperHeight:a});case 4:case"end":return t.stop()}}),e)})))()},getImgHighEst:function(t){var e=this,r=getApp().globalData.windowWidth;return new Promise((function(i,a){var n=r/.75,s=0,h=0,o=0,u=t.map((function(t){return t.showType=0,t.isloaded=!1,t}));e.setData({imageList:u}),t.forEach((function(a,g){e.getImageAttr(a).then((function(a){var c=a.width/a.height,p=r/c;p>h&&(h=p),h>n?(s=n,h=n,u[g].showType=1):s=h,o++,u[g].isloaded=!0,o==t.length&&(e.setData({imageList:u}),i(s))}))}))}))},getImageAttr:function(t){return new Promise((function(e){t.attr&&t.attr.width&&t.attr.height?e({width:t.attr.width,height:t.attr.height}):wx.getImageInfo({src:t.url,success:function(t){e({width:t.width,height:t.height})},fail:function(t){e({width:0,height:0})}})}))}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/club-banner/index.js'});require("detailpackage/component/club-banner/index.js");$gwx7_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_9 || [];
function gz$gwx7_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'floatIconShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_9=true;
var x=['./detailpackage/component/comment-float/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_9_1()
var bGB=_v()
_(r,bGB)
if(_oz(z,0,e,s,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/comment-float/index.wxml'] = [$gwx7_XC_9, './detailpackage/component/comment-float/index.wxml'];else __wxAppCode__['detailpackage/component/comment-float/index.wxml'] = $gwx7_XC_9( './detailpackage/component/comment-float/index.wxml' );
	;__wxRoute = "detailpackage/component/comment-float/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/comment-float/index.js";define("detailpackage/component/comment-float/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=i(require("../../../requests/request.js")),n=i(require("../../../utils/debounce.js")),a=i(require("../../../service/user.js"));function i(e){return e&&e.__esModule?e:{default:e}}var s="xs_wxapp_9999999999_WXQCZJXCXXJYZHTC_0000_oSNG2QIq",o=0;Component({properties:{objectid:{type:Number,value:0},seriesid:{type:Number,value:0}},data:{floatIconShow:!1,popShow:!1,contentShow:!1,seriesList:[]},lifetimes:{attached:function(){this.getRecommendSeries()}},pageLifetimes:{show:function(){var e=getCurrentPages(),t=e[e.length-1].data.selectedSpec;if(t){var r=t.brandid,n=t.seriesid,a=t.specid;return this.toBaoyangInquiry(r,n,a),this.handlePopupHide(),void(e[e.length-1].data.selectedSpec="")}}},methods:{handlePopupShow:(0,n.default)((function(){var e=this;o&&clearTimeout(o),this.setData({popShow:!0},(function(){setTimeout((function(){e.setData({contentShow:!0})}),100)}))}),300),handlePopupHide:(0,n.default)((function(){var e=this;o&&clearTimeout(o),this.setData({contentShow:!1},(function(){o=setTimeout((function(){e.setData({popShow:!1}),clearTimeout(o)}),200)}))}),300),moveViewClick:function(){o&&clearTimeout(o)},toSelectSpec:(0,n.default)((function(){wx.navigateTo({url:"/publicPackage/pages/selectBrand/index"})}),300),seriesClick:(0,n.default)((function(e){var t=e.currentTarget.dataset.item;this.toBaoyangInquiry(t.brandId,t.seriesId)}),300),toBaoyangInquiry:function(){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;getApp().ah_stat().Event.stat("evt","click","auto_link_enter_click",{linkid:s,seriesid:e})},getRecommendSeries:function(){var n=this;return t(e().mark((function t(){var i,s,u,c,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=a.default.getUser()||{},s=i.userid||0,u={data:{athmUserId:s,carcaseId:n.data.objectid,caseSeriesIds:n.data.seriesid,fromSeriesClub:0}},e.prev=3,e.next=6,r.default.getCommentDetailSeries(u);case 6:if(!(c=e.sent).returncode&&c.result&&0!==c.result.length){e.next=9;break}throw c;case 9:return e.next=11,n.handlePngImage(c.result);case 11:l=e.sent,n.setData({floatIconShow:!0,seriesList:l},(function(){o=setTimeout((function(){n.handlePopupShow(),o=setTimeout((function(){n.handlePopupHide()}),5e3)}),5e3)})),e.next=18;break;case 15:e.prev=15,e.t0=e.catch(3),console.error(e.t0);case 18:case"end":return e.stop()}}),t,null,[[3,15]])})))()},handlePngImage:function(n){return t(e().mark((function t(){var a,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=null,e.prev=1,e.next=4,r.default.getSeriesParamBySerieslist({data:{serieslist:n.map((function(e){return e.seriesId})).join(",")}});case 4:i=e.sent,a=n.map((function(e){var t=i.result.filter((function(t){return t.id===e.seriesId}));if(t.length)try{e.seriesImg=t[0].pnglogo}catch(e){}return e})),e.next=11;break;case 8:e.prev=8,e.t0=e.catch(1),console.error(e.t0);case 11:return e.abrupt("return",a);case 12:case"end":return e.stop()}}),t,null,[[1,8]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/comment-float/index.js'});require("detailpackage/component/comment-float/index.js");$gwx7_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_10 || [];
function gz$gwx7_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'renderShow']])
Z([a,[3,'comment__content '],[[2,'||'],[[2,'!'],[[7],[3,'contentShow']]],[1,'comment__content--show']]])
Z([a,[3,'bottom: '],[[7],[3,'focusStatusBottom']],[3,'px;']])
Z([[2,'&&'],[[7],[3,'emotionPackCache']],[[2,'>'],[[6],[[7],[3,'emotionPackCache']],[3,'length']],[1,0]]])
Z([[7],[3,'emotionPack']])
Z([3,'index'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[[7],[3,'currentEmotKey']]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_10=true;
var x=['./detailpackage/component/comment-input-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_10_1()
var xIB=_v()
_(r,xIB)
if(_oz(z,0,e,s,gg)){xIB.wxVkey=1
var oJB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,3,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oJB,cLB)
var hMB=function(cOB,oNB,oPB,gg){
var aRB=_v()
_(oPB,aRB)
if(_oz(z,6,cOB,oNB,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
return oPB
}
cLB.wxXCkey=2
_2z(z,4,hMB,e,s,gg,cLB,'item','index','index')
fKB.wxXCkey=1
_(xIB,oJB)
}
xIB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/comment-input-box/index.wxml'] = [$gwx7_XC_10, './detailpackage/component/comment-input-box/index.wxml'];else __wxAppCode__['detailpackage/component/comment-input-box/index.wxml'] = $gwx7_XC_10( './detailpackage/component/comment-input-box/index.wxml' );
	;__wxRoute = "detailpackage/component/comment-input-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/comment-input-box/index.js";define("detailpackage/component/comment-input-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../requests/request")),a=s(require("../../../service/user")),o=s(require("../../../service/getWxOpenId.js")),c=s(require("../../../utils/debounce")),i=require("../../../utils/emoticon-pack");function s(t){return t&&t.__esModule?t:{default:t}}var u,l="",p="";function d(t){var e=[];return t.split(/(\[[^\[\]]*?\])|\s+/g).filter((function(t){return""!==t})).map((function(t){if((0,i.verifyIsEmoji)(t))e.push("".concat(t));else{for(var n=(0,i.getEmojiIncompleteIdent)(),r=0;r<n.length;r++){var a=n[r].replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),o=new RegExp(a,"gu");t=t.replace(o,"")}e.push(t)}})),e.join("")}Component({properties:{objectid:{type:[String,Number]},appid:{type:[String,Number]},bizType:{type:[String,Number]},bbsid:{type:[String,Number],value:0}},data:{renderShow:!1,contentShow:!1,focusStatusBottom:0,contentText:"",replyId:0,inputFocus:!1,emotionPack:[],emotionPackCache:[],currentEmotKey:"",emotShow:!1,animationData:{emojiBox:null}},methods:{showClick:function(t){var r=this;l&&clearTimeout(l),l=setTimeout((function(){var a=t.replyId,o=t.commentId;clearTimeout(l),r.setData({renderShow:!0,contentText:"",replyId:a||0,commentId:o},n(e().mark((function t(){var a;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a=setTimeout(n(e().mark((function t(){return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.t0=r,t.next=3,(0,i.getEmotCache)();case 3:t.t1=t.sent,t.t2={contentShow:!0,inputFocus:!0,emotionPackCache:t.t1},t.t0.setData.call(t.t0,t.t2),clearTimeout(a);case 7:case"end":return t.stop()}}),t)}))),100);case 1:case"end":return t.stop()}}),t)}))))}),300)},hideClick:function(t){var e=this;this.manualHideKeyboard(),this.setData({contentShow:!1,inputFocus:!1,emotShow:!1},(function(){var t=setTimeout((function(){e.setData({renderShow:!1}),clearTimeout(t)}),200)}))},focusClick:function(t){p&&clearTimeout(p),t.detail&&t.detail.height&&this.setData({emotShow:!1,focusStatusBottom:t.detail.height})},blurClick:function(t){p&&clearTimeout(p),this.setData({focusStatusBottom:0}),p=setTimeout((function(){clearTimeout(p)}),1e3)},inputChange:function(t){var e=t.detail,n=e.value,r=e.keyCode;/^[ ]+$/g.test(n)||(8===r&&(n=d(n)),this.setData({contentText:n}))},manualHideKeyboard:function(){this.setData({focusStatusBottom:0},(function(){wx.hideKeyboard()}))},submitClick:(u=n(e().mark((function t(n){var r,o,c,i,s,u,l;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=this.data,o=r.contentText,c=r.replyId,i=r.bizType,o){t.next=3;break}return t.abrupt("return");case 3:return this.hideClick(),wx.hideKeyboard(),t.next=7,this.checkCommontValid();case 7:if(t.sent){t.next=11;break}return this.setData({contentText:""}),t.abrupt("return");case 11:if((s=a.default.getUser())&&s.userid){t.next=20;break}return getApp().AH_STAT.Event.stat("evt","click","auto_login_enter_click",{source:4}),a.default.appLogin({statArgv:{source:4}}),(u=getCurrentPages())[u.length-1].__loginBackFuncName="loginSuccessSendReyly",t.abrupt("return");case 20:if(t.prev=20,![5].includes(i)){t.next=33;break}if(!c){t.next=28;break}return t.next=25,this.postClubReply();case 25:l=t.sent,t.next=31;break;case 28:return t.next=30,this.postClubContentReply();case 30:l=t.sent;case 31:t.next=36;break;case 33:return t.next=35,this.postArticleReply();case 35:l=t.sent;case 36:if(console.log("--------",l),l&&0==l.returncode){t.next=40;break}throw this.triggerEvent("commentIndex"),"评论失败";case 40:this.triggerEvent("replySuccess",l),c?getApp().ah_stat().Event.stat("evt","click","auto_mini_comment_reply_succ_click"):getApp().ah_stat().Event.stat("evt","click","auto_mini_overall_comment_postsucc_click"),t.next=48;break;case 44:t.prev=44,t.t0=t.catch(20),console.log("err",t.t0),this.setData({contentText:""});case 48:case"end":return t.stop()}}),t,this,[[20,44]])}))),function(t){return u.apply(this,arguments)}),checkCommontValid:function(){var t=this;return n(e().mark((function n(){var a,c,i,s,u,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data.contentText,e.prev=1,e.next=4,(0,o.default)();case 4:return c=e.sent,i={openid:c,source:"wx",scene:2,content:a},e.next=8,r.default.checkCommontValid(i);case 8:if((s=e.sent).result){e.next=11;break}throw"无数据";case 11:if((u=s.result.data)&&100===u.label){e.next=14;break}throw u.desc;case 14:return e.abrupt("return",!0);case 17:return e.prev=17,e.t0=e.catch(1),console.log(e.t0),l="评论涉嫌违规，已被删除!",-1==e.t0.returncode&&(l="网络异常，请检查网络后重试"),wx.showToast({title:l,icon:"none"}),e.abrupt("return",!1);case 24:case"end":return e.stop()}}),n,null,[[1,17]])})))()},postArticleReply:function(){var t=this;return n(e().mark((function n(){var o,c,i,s,u,l,p,d,m;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=t.data,c=o.objectid,i=o.replyId,s=o.appid,u=o.contentText,l=a.default.getUser(),e.prev=2,p={_appid:"car",txtcontent:u,objid:c,appid:s,sessionid:l.session,targetreplyid:i||0,userId:l?l.userid:0},e.next=6,r.default.publishComment({data:p});case 6:if((d=e.sent)&&0===d.returncode){e.next=9;break}throw d;case 9:return e.abrupt("return",d);case 12:return e.prev=12,e.t0=e.catch(2),m=e.t0.message,-1==e.t0.returncode&&(m="网络异常，请检查网络后重试"),console.log(e.t0),wx.showToast({title:m,icon:"none"}),e.abrupt("return",!1);case 19:case"end":return e.stop()}}),n,null,[[2,12]])})))()},postClubContentReply:function(){var o=this;return n(e().mark((function n(){var c,i,s,u,l,p,d,m;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return c=o.data,i=c.objectid,s=c.contentText,u=c.bbsid,l=a.default.getUser(),e.prev=2,p={_appid:"wxcar",content:s,topicid:i,bbsid:u,targetreplyid:0,memberid:l.userid,_ucticket:l.session,_autohomeua:getApp().globalData.autohomeua.replace(/\s+/g,"").replace(/</g,"ahl").replace(/>/g,"ahr").replace(/,/g,"ahdot")},e.next=6,r.default.addClubReply(p);case 6:if(0!=!(d=e.sent).returncode){e.next=10;break}throw console.log(d),d;case 10:return e.abrupt("return",t({club:!0},d));case 13:return e.prev=13,e.t0=e.catch(2),console.log(e.t0),m=e.t0.message,-1==e.t0.returncode&&(m="网络异常，请检查网络后重试"),console.log(e.t0),wx.showToast({title:m,icon:"none"}),e.abrupt("return",!1);case 21:case"end":return e.stop()}}),n,null,[[2,13]])})))()},postClubReply:function(){var o=this;return n(e().mark((function n(){var c,i,s,u,l,p,d,m,h,f;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return c=o.data,i=c.objectid,s=c.replyId,u=c.contentText,l=c.commentId,p=a.default.getUser(),d=[{content:u,type:0,sort:0}],e.prev=3,m={_appid:"car",content:JSON.stringify(d),topicid:i,replyid:s||0,memberid:p.userid,uc_ticket:p?p.session:"",targetcommentid:l||0},e.next=7,r.default.clubReplyCommentsCreate({data:m});case 7:if(0!=!(h=e.sent).returncode){e.next=10;break}throw h;case 10:return e.abrupt("return",t({club:!0,type:"sub"},h));case 13:return e.prev=13,e.t0=e.catch(3),console.log(e.t0),f=e.t0.message,-1==e.t0.returncode&&(f="网络异常，请检查网络后重试"),console.log(e.t0),wx.showToast({title:f,icon:"none"}),e.abrupt("return",!1);case 21:case"end":return e.stop()}}),n,null,[[3,13]])})))()},clickShowEmotionBlock:function(){var e=this,n=this.data,r=n.emotionPack,a=n.emotShow,o={};0===r.length&&(o={emotionPack:r=(0,i.getEmoticonPack)(),currentEmotKey:r[0].key}),this.setData(t({"animationData.emojiBox":this.translateYAnimation(a?700:0)},o),(function(){a?setTimeout((function(){e.setData({inputFocus:!0})}),100):(e.manualHideKeyboard(),setTimeout((function(){e.setData({inputFocus:!1,emotShow:!0})}),100))}))},clickEmotItem:(0,c.default)(function(){var t=n(e().mark((function t(n){var r,a,o;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=n.currentTarget.dataset.item,a=this.data.contentText,t.next=4,(0,i.setEmotCache)(r);case 4:o=t.sent,this.setData({contentText:"".concat(a).concat(r.ident),emotionPackCache:o});case 6:case"end":return t.stop()}}),t,this)})));return function(e){return t.apply(this,arguments)}}(),100),clickCacheEmotItem:(0,c.default)(function(){var t=n(e().mark((function t(n){var r,a;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r=n.currentTarget.dataset.name,a=this.data.contentText,this.setData({contentText:"".concat(a).concat(r),inputFocus:!0});case 3:case"end":return t.stop()}}),t,this)})));return function(e){return t.apply(this,arguments)}}(),100),clickEmojiClass:function(t){var e=t.currentTarget.dataset.key;this.data.currentEmotKey!=e&&this.setData({currentEmotKey:e})},clearEmot:function(){var t=this.data.contentText,e=t.substring(0,t.length-1);e=d(e),this.setData({contentText:e})},translateYAnimation:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=wx.createAnimation({duration:300,timingFunction:"linear",delay:0});return n.translateY(t).step(e),n.export()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/comment-input-box/index.js'});require("detailpackage/component/comment-input-box/index.js");$gwx7_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_11 || [];
function gz$gwx7_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0.5)'])
Z([[7],[3,'popupShow']])
Z([1,5100])
Z([[7],[3,'animationData']])
Z([3,'touchend'])
Z([3,'touchmove'])
Z([3,'touchstart'])
Z([3,'comment__sub'])
Z([3,'onScrollBottom'])
Z([3,'sub__comment__scroll__view'])
Z([1,true])
Z([[7],[3,'appid']])
Z([3,'clickUserReply'])
Z([3,'clickSending'])
Z([3,'onReplyEmpty'])
Z([3,'lookMore'])
Z([3,'sendCommentCount'])
Z([[7],[3,'bizType']])
Z([3,'commentlist'])
Z(z[10])
Z([[7],[3,'objectid']])
Z([3,'popup'])
Z(z[11])
Z(z[12])
Z([3,'renewLike'])
Z(z[17])
Z([3,'sub-comment'])
Z([[7],[3,'replyFinish']])
Z(z[11])
Z([[7],[3,'bbsid']])
Z([3,'replySuccess'])
Z(z[17])
Z([3,'commentInputBox'])
Z(z[20])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_11=true;
var x=['./detailpackage/component/comment-list-pop/index.wxml','../comment-list/templates/index'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_11_1()
var eTB=e_[x[0]].i
_ai(eTB,x[1],e_,x[0],2,2)
var bUB=_mz(z,'pop-up',['background',0,'show',1,'zindex',1],[],e,s,gg)
var oVB=_mz(z,'view',['animation',3,'bindtouchend',1,'bindtouchmove',2,'bindtouchstart',3,'class',4],[],e,s,gg)
var xWB=_mz(z,'scroll-view',['bindscrolltolower',8,'class',1,'scrollY',2],[],e,s,gg)
var oXB=_mz(z,'comment-list',['appid',11,'bind:clickReply',1,'bind:clickSending',2,'bind:dataEmpty',3,'bind:lookMore',4,'bind:sendCommentCount',5,'bizType',6,'id',7,'isHideHeader',8,'objectid',9,'sendType',10],[],e,s,gg)
_(xWB,oXB)
_(oVB,xWB)
_(bUB,oVB)
_(r,bUB)
var fYB=_mz(z,'comment-list-sub-pop',['appid',22,'bind:clickReply',1,'bind:renewLike',2,'bizType',3,'id',4,'replyFinish',5],[],e,s,gg)
_(r,fYB)
var cZB=_mz(z,'comment-input-box',['appid',28,'bbsid',1,'bind:replySuccess',2,'bizType',3,'id',4,'objectid',5],[],e,s,gg)
_(r,cZB)
eTB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/comment-list-pop/index.wxml'] = [$gwx7_XC_11, './detailpackage/component/comment-list-pop/index.wxml'];else __wxAppCode__['detailpackage/component/comment-list-pop/index.wxml'] = $gwx7_XC_11( './detailpackage/component/comment-list-pop/index.wxml' );
	;__wxRoute = "detailpackage/component/comment-list-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/comment-list-pop/index.js";define("detailpackage/component/comment-list-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../utils/debounce.js"))&&t.__esModule?t:{default:t};var n=wx.createAnimation({duration:300,timingFunction:"linear",delay:0});function o(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return n.translateY(t).step(e),n.export()}Component({options:{addGlobalClass:!0},properties:{objectid:{type:[String,Number],value:0},bizType:{type:String,value:0},appid:{type:[String,Number]}},data:{popupShow:!1,commentCount:0},_touchStartClientX:0,_touchStartClientY:0,_touchMoveClientX:0,_touchMoveClientY:0,methods:{showPopup:function(){var t=this;this.setData({animationData:o(0),popupShow:!0},(function(){t.data.replyEmpty&&t.commentClick()}))},clickClose:function(){var t=this;this.setData({animationData:o(700)},(function(){setTimeout((function(){t.setData({popupShow:!1})}),300)}))},onScrollBottom:function(t){console.log("滚动到底");var e=this.selectComponent("#commentlist");e&&e.getCommentData&&e.getCommentData()},sendCommentCount:function(t){var e=t.detail;this.triggerEvent("sendCommentCount",e),this.setData({commentCount:e})},commentClick:(0,e.default)((function(t){this.selectComponent("#commentInputBox").showClick({replyId:0,commentId:0})}),300),clickUserReply:function(t){var e=0,n=0;t.detail&&t.detail.replyId&&(e=t.detail.replyId),t.detail&&t.detail.commentId&&(n=t.detail.commentId),t.detail&&"subPopupReplyInput"!==t.detail.position&&e&&getApp().ah_stat().Event.stat("evt","click","auto_mini_comment_reply_click"),this.selectComponent("#commentInputBox").showClick({replyId:e,commentId:n})},lookMore:function(t){this.selectComponent("#sub-comment").loadSubComment(t.detail)},onReplyEmpty:function(){this.triggerEvent("sendCommentCount",0),this.setData({replyEmpty:!0,commentCount:0})},clickSending:function(){var t=this.selectComponent("#commentInputBox");t.setData({contentText:"有用的知识增加了"},(function(){t.submitClick()}))},loginSuccSending:function(){this.selectComponent("#commentInputBox").submitClick()},replySuccess:function(t){var e=this;this.selectComponent("#commentlist").replySuccess(t),this.setData({replyFinish:!0},(function(){e.setData({replyFinish:!1})}))},touchstart:function(t){console.log("滑动开始"),this._touchStartClientX=t.changedTouches[0].clientX,this._touchStartClientY=t.changedTouches[0].clientY},touchmove:function(t){var e=this._touchStartClientY,n=t.changedTouches[0].clientY;if(!(n<e)){this._touchMoveClientX=t.changedTouches[0].clientX,this._touchMoveClientY=n;var i=n-e;this.setData({animationData:o(i,{duration:10})})}},touchend:function(t){var e=this._touchStartClientX,n=this._touchStartClientY,i=this._touchMoveClientX;this._touchMoveClientY-n>120||i-e>40?(console.log("关闭弹窗"),this.clickClose()):(console.log("恢复弹窗"),this.setData({animationData:o(0)})),this._touchStartClientX=0,this._touchStartClientY=0,this._touchMoveClientX=0,this._touchMoveClientY=0}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/comment-list-pop/index.js'});require("detailpackage/component/comment-list-pop/index.js");$gwx7_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_12 || [];
function gz$gwx7_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0.5)'])
Z([[7],[3,'popupShow']])
Z([1,5200])
Z([[7],[3,'animationData']])
Z([3,'touchend'])
Z([3,'touchmove'])
Z([3,'touchstart'])
Z([3,'comment__sub'])
Z([3,'sub__comment__scroll__view'])
Z([1,true])
Z([[8],'commentItem',[[7],[3,'commentData']]])
Z([3,'comment-main'])
Z([[6],[[7],[3,'commentData']],[3,'comments']])
Z([3,'index'])
Z([[8],'commentItem',[[7],[3,'item']]])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_12=true;
var x=['./detailpackage/component/comment-list-sub-pop/index.wxml','../comment-list/templates/index'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_12_1()
var o2B=e_[x[0]].i
_ai(o2B,x[1],e_,x[0],2,2)
var c3B=_mz(z,'pop-up',['background',0,'show',1,'zindex',1],[],e,s,gg)
var o4B=_mz(z,'view',['animation',3,'bindtouchend',1,'bindtouchmove',2,'bindtouchstart',3,'class',4],[],e,s,gg)
var l5B=_mz(z,'scroll-view',['class',8,'scrollY',1],[],e,s,gg)
var a6B=_v()
_(l5B,a6B)
var t7B=_oz(z,11,e,s,gg)
var e8B=_gd(x[0],t7B,e_,d_)
if(e8B){
var b9B=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
a6B.wxXCkey=3
e8B(b9B,b9B,a6B,gg)
gg.f=cur_globalf
}
else _w(t7B,x[0],3,669)
var o0B=_v()
_(l5B,o0B)
var xAC=function(fCC,oBC,cDC,gg){
var oFC=_v()
_(cDC,oFC)
var cGC=_oz(z,15,fCC,oBC,gg)
var oHC=_gd(x[0],cGC,e_,d_)
if(oHC){
var lIC=_1z(z,14,fCC,oBC,gg) || {}
var cur_globalf=gg.f
oFC.wxXCkey=3
oHC(lIC,lIC,oFC,gg)
gg.f=cur_globalf
}
else _w(cGC,x[0],3,1030)
return cDC
}
o0B.wxXCkey=2
_2z(z,12,xAC,e,s,gg,o0B,'item','index','index')
_(o4B,l5B)
_(c3B,o4B)
_(r,c3B)
o2B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/comment-list-sub-pop/index.wxml'] = [$gwx7_XC_12, './detailpackage/component/comment-list-sub-pop/index.wxml'];else __wxAppCode__['detailpackage/component/comment-list-sub-pop/index.wxml'] = $gwx7_XC_12( './detailpackage/component/comment-list-sub-pop/index.wxml' );
	;__wxRoute = "detailpackage/component/comment-list-sub-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/comment-list-sub-pop/index.js";define("detailpackage/component/comment-list-sub-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/defineProperty"),n=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=c(require("../../../requests/request")),o=c(require("../../../utils/debounce")),u=require("../../../service/like"),l=require("../../../utils/emoticon-pack");function c(e){return e&&e.__esModule?e:{default:e}}var s=wx.createAnimation({duration:300,timingFunction:"linear",delay:0});function p(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return s.translateY(e).step(t),s.export()}function m(e,n){var r;r=e.list.map((function(e,t){var r=null,a=null;if(e.Quote&&e.Quote.RTargetReplyId){var i=e.Quote;a=i.RTargetReplyId,r=i.RMemberName}var o=(0,u.replyLikeQueryStatus)({bizId:e.RObjId,bizType:n,replyId:e.ReplyId});return{index:t,type:"sub",memberId:e.RMemberId,replyId:e.ReplyId,avatar:e.RUserHeaderImage,name:e.RMemberName,content:e.RContent,contentClassify:b(e.RContent),publishTime:h(e.replydate),ipLocation:d(e.location),likeCount:e.RUp+Number(o),likeStatus:o,replyTargetName:r,replyTargetId:a}}));var a=(0,u.replyLikeQueryStatus)({bizId:e.RObjId,bizType:n,replyId:e.ReplyId});return t(t(t(t(t(t(t(t(t({objectid:e.RObjId,bizType:n,avatar:e.RUserHeaderImage,memberId:e.RMemberId,replyId:e.ReplyId},"avatar",e.RUserHeaderImage),"name",e.RMemberName),"content",e.RContent),"contentClassify",b(e.RContent)),"publishTime",h(e.replydate)),"ipLocation",d(e.location)),"likeCount",e.RUp+Number(a)),"likeStatus",a),"comments",r)}function d(e){return!e||e.includes("未知")?null:e.replace(/[省市]/g,"")}function h(e){if(console.log("data",e),e){e.includes("秒")&&(e="刚刚");var t=(new Date).getFullYear();return(e=e.replace("".concat(t,"-"),"")).split(" ")[0]}}function b(e){return(0,l.processTextWithEmojis)(e)}function y(t){var n=[];return t.map((function(t){if(0===t.cType||0===t.type){var r=(0,l.processTextWithEmojis)(t.content);n.push.apply(n,e(r))}1!=t.cType&&1!==t.type||n.push({type:3,url:t.content,width:t.width/6,height:t.height/6})})),n}Component({options:{addGlobalClass:!0},properties:{replyFinish:{type:Boolean,value:!1,observer:function(e){var t=this;e&&this.data.popupShow&&([5].includes(Number(this.data.bizType))?this.getClubSubComment(1):setTimeout((function(){t.getArticleSubComment(1)}),1e3))}},bizType:{type:String,value:0},appid:{type:[String,Number]}},data:{popupShow:!1,objectid:0,replyId:0,commentData:{}},_touchStartClientX:0,_touchStartClientY:0,_touchMoveClientX:0,_touchMoveClientY:0,methods:{loadSubComment:function(e){var t=this.data.bizType,n=e.objectid,r=e.replyId,a=e.commentItem;this.data.objectid=n,this.data.replyId=r,this.data.commentItem=a,[5].includes(Number(t))?this.getClubSubComment():this.getArticleSubComment(),this.setData({animationData:p(),popupShow:!0})},getArticleSubComment:function(){var e=arguments,t=this;return a(r().mark((function n(){var a,o,u,l,c,s,p,d;return r().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return e.length>0&&void 0!==e[0]?e[0]:0,a=t.data,o=a.objectid,u=a.replyId,l=a.bizType,c=a.appid,n.prev=2,s={objid:o,next:"",ordertype:1,pagesize:100,datatype:"json",callback:"",appid:c,replydata:"",freplyid:u},console.log("data",s),n.next=7,i.default.replyCommentSubList({data:s});case 7:if(p=n.sent,console.log("res",p),0==p.returncode&&p.result&&!(p.result.list.length<=0)){n.next=11;break}throw p;case 11:d=m(p.result,l),t.setData({commentData:d}),n.next=18;break;case 15:n.prev=15,n.t0=n.catch(2),console.log(n.t0);case 18:return n.prev=18,n.finish(18);case 20:case"end":return n.stop()}}),n,null,[[2,15,18,20]])})))()},getClubSubComment:function(e){var t=this;return a(r().mark((function e(){var n,a,o,u,l,c;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.data,a=n.objectid,o=n.replyId,e.prev=1,u={topicId:a,pageSize:100,pageIndex:1,replyId:o},e.next=5,i.default.clubReplyCommentSubList({data:u});case 5:if(0==(l=e.sent).returncode&&l.result&&!(l.result.list.length<=0)){e.next=8;break}throw l;case 8:c=t.handleClubCommentData(l),t.setData({commentData:c}),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(1),console.log(e.t0);case 15:return e.prev=15,e.finish(15);case 17:case"end":return e.stop()}}),e,null,[[1,12,15,17]])})))()},handleClubCommentData:function(e){var t=this.data,r=t.objectid,a=t.memberId,i=t.bizType,o=t.commentItem,l=e.result.list.map((function(e,t){var n=(0,u.replyLikeQueryStatus)({bizId:r,bizType:i,replyId:e.commentId,type:"comment"}),o=null,l=null;return a!==e.targetMemberId&&(o=e.targetMemberName,l=e.targetMemberId),{index:t,type:"sub",objectid:r,bizType:i,memberId:e.memberId,replyId:e.replyId,commentId:e.commentId,avatar:e.memberAvatar,name:e.memberName,content:e.content[0].content,contentClassify:y(e.content),publishTime:h(e.date),ipLocation:d(e.provinceName),replyTargetName:o,replyTargetId:l,likeCount:e.likeCount+Number(n),likeStatus:n}})),c=(0,u.replyLikeQueryStatus)({bizId:r,bizType:i,replyId:o.replyId,type:"comment"});return n(n({},o),{},{objectid:r,likeCount:o.likeCount+Number(c),likeStatus:c,bizType:i,comments:l})},handleComment:function(e){var t=this.data.replyId;getApp().ah_stat().Event.stat("evt","click","auto_mini_overall_comment_post_click",{position:2}),this.triggerEvent("clickReply",{replyId:t,position:"subPopupReplyInput"})},clickReply:function(e){var t=e.currentTarget.dataset.item,n=t.replyId,r=t.commentId;this.triggerEvent("clickReply",{replyId:n,commentId:r})},clickClose:function(){var e=this;this.setData({animationData:p(700)},(function(){setTimeout((function(){e.setData({popupShow:!1})}),300)}))},clickLike:(0,o.default)(function(){var e=a(r().mark((function e(n){var a,i,o,l,c,s,p,m,d,h,b,y,v;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data,i=a.commentData,o=a.commentData,l=o.objectid,c=o.bizType,s=n.currentTarget.dataset.item,p=s.commentId,m=s.replyId,d=s.type,h=s.index,b=s.likeCount,!s.likeStatus){e.next=4;break}return e.abrupt("return");case 4:return e.next=6,(0,u.likeAction)({bizId:l,bizType:c,replyId:p||m,type:"comment"});case 6:if("toLogin"!==e.sent){e.next=9;break}return e.abrupt("return");case 9:if("sub"!==d){e.next=14;break}return y="commentData.comments[".concat(h,"].likeStatus"),v="commentData.comments[".concat(h,"].likeCount"),this.setData(t(t({},y,!0),v,b+1)),e.abrupt("return");case 14:this.setData({"commentData.likeStatus":!0,"commentData.likeCount":i.likeCount+1});case 15:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),touchstart:function(e){console.log("滑动开始"),this._touchStartClientX=e.changedTouches[0].clientX,this._touchStartClientY=e.changedTouches[0].clientY},touchmove:function(e){var t=this._touchStartClientY,n=e.changedTouches[0].clientY;if(!(n<t)){this._touchMoveClientX=e.changedTouches[0].clientX,this._touchMoveClientY=n;var r=n-t;this.setData({animationData:p(r,{duration:10})})}},touchend:function(e){var t=this._touchStartClientX,n=this._touchStartClientY,r=this._touchMoveClientX;this._touchMoveClientY-n>120||r-t>40?(console.log("关闭弹窗"),this.clickClose()):(console.log("恢复弹窗"),this.setData({animationData:p(0)})),this._touchStartClientX=0,this._touchStartClientY=0,this._touchMoveClientX=0,this._touchMoveClientY=0}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/comment-list-sub-pop/index.js'});require("detailpackage/component/comment-list-sub-pop/index.js");$gwx7_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_13 || [];
function gz$gwx7_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'comment__item__content'])
Z([[8],'commentItem',[[7],[3,'commentItem']]])
Z([3,'comment-main'])
Z([[2,'&&'],[[6],[[7],[3,'commentItem']],[3,'comments']],[[2,'>'],[[6],[[6],[[7],[3,'commentItem']],[3,'comments']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'commentItem']],[3,'comments']])
Z([3,'index'])
Z([[2,'&&'],[[2,'<'],[[7],[3,'index']],[1,2]],[[7],[3,'item']]])
Z([[8],'commentItem',[[7],[3,'item']]])
Z(z[2])
Z([[2,'&&'],[[6],[[7],[3,'commentItem']],[3,'comments']],[[2,'>='],[[6],[[6],[[7],[3,'commentItem']],[3,'comments']],[3,'length']],[1,3]]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_13=true;
var x=['./detailpackage/component/comment-list/comment-item/index.wxml','../templates/index'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_13_1()
var tKC=e_[x[0]].i
_ai(tKC,x[1],e_,x[0],2,2)
var eLC=_n('view')
_rz(z,eLC,'class',0,e,s,gg)
var xOC=_v()
_(eLC,xOC)
var oPC=_oz(z,2,e,s,gg)
var fQC=_gd(x[0],oPC,e_,d_)
if(fQC){
var cRC=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
xOC.wxXCkey=3
fQC(cRC,cRC,xOC,gg)
gg.f=cur_globalf
}
else _w(oPC,x[0],3,150)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,3,e,s,gg)){bMC.wxVkey=1
var hSC=_v()
_(bMC,hSC)
var oTC=function(oVC,cUC,lWC,gg){
var tYC=_v()
_(lWC,tYC)
if(_oz(z,6,oVC,cUC,gg)){tYC.wxVkey=1
var eZC=_v()
_(tYC,eZC)
var b1C=_oz(z,8,oVC,cUC,gg)
var o2C=_gd(x[0],b1C,e_,d_)
if(o2C){
var x3C=_1z(z,7,oVC,cUC,gg) || {}
var cur_globalf=gg.f
eZC.wxXCkey=3
o2C(x3C,x3C,eZC,gg)
gg.f=cur_globalf
}
else _w(b1C,x[0],3,439)
}
tYC.wxXCkey=1
return lWC
}
hSC.wxXCkey=2
_2z(z,4,oTC,e,s,gg,hSC,'item','index','index')
}
var oNC=_v()
_(eLC,oNC)
if(_oz(z,9,e,s,gg)){oNC.wxVkey=1
}
bMC.wxXCkey=1
oNC.wxXCkey=1
_(r,eLC)
tKC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/comment-list/comment-item/index.wxml'] = [$gwx7_XC_13, './detailpackage/component/comment-list/comment-item/index.wxml'];else __wxAppCode__['detailpackage/component/comment-list/comment-item/index.wxml'] = $gwx7_XC_13( './detailpackage/component/comment-list/comment-item/index.wxml' );
	;__wxRoute = "detailpackage/component/comment-list/comment-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/comment-list/comment-item/index.js";define("detailpackage/component/comment-list/comment-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/defineProperty"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=(e=require("../../../../utils/debounce"))&&e.__esModule?e:{default:e},a=require("../../../../service/like");Component({options:{addGlobalClass:!0},properties:{commentItem:{type:Object,value:null},objectid:{type:String,value:0}},data:{},methods:{clickReply:function(e){var t=e.currentTarget.dataset.item,r=t.replyId,n=t.commentId;t.fakeText||this.triggerEvent("clickReply",{replyId:r,commentId:n})},clickLike:(0,i.default)(function(){var e=n(t().mark((function e(n){var i,c,u,o,m,s,l,p,d,k,b,I,f,y,v,g;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.data,c=i.commentItem,u=i.commentItem,o=u.objectid,m=u.bizType,s=n.currentTarget.dataset,l=s.item,p=l.replyId,d=l.commentId,k=l.type,b=l.index,I=l.likeCount,f=l.likeStatus,y=s.item,!f){e.next=4;break}return e.abrupt("return");case 4:return e.next=6,(0,a.likeAction)({bizId:o,bizType:m,replyId:d||p,type:"comment"});case 6:if("toLogin"!==e.sent){e.next=9;break}return e.abrupt("return");case 9:if(this.triggerEvent("clickLike",y),"sub"!==k){e.next=15;break}return v="commentItem.comments[".concat(b,"].likeStatus"),g="commentItem.comments[".concat(b,"].likeCount"),this.setData(r(r({},v,!0),g,I+1)),e.abrupt("return");case 15:this.setData({"commentItem.likeStatus":!0,"commentItem.likeCount":c.likeCount+1});case 16:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),previewImage:function(e){var t=e.currentTarget.dataset.content.filter((function(e){return 3===e.type})).map((function(e){return e.url}));wx.previewImage({urls:t,current:t[0]})},clickMore:function(e){var t=this.data.commentItem;this.triggerEvent("lookMore",{replyId:t.replyId,commentItem:t})}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/comment-list/comment-item/index.js'});require("detailpackage/component/comment-list/comment-item/index.js");$gwx7_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_14 || [];
function gz$gwx7_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCommentList']])
Z([3,'comment__box'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'sendType']],[1,'popup']],[1,'border-top:none'],[1,'']])
Z([[2,'>'],[[6],[[7],[3,'commentList']],[3,'length']],[1,0]])
Z([3,'comment__box__top'])
Z([[2,'==='],[[7],[3,'sendType']],[1,'popup']])
Z([[2,'&&'],[[7],[3,'commentCount']],[[2,'>'],[[7],[3,'commentCount']],[1,0]]])
Z([1,false])
Z([3,'comment__list'])
Z([[7],[3,'commentList']])
Z([3,'index'])
Z([3,'clickLike'])
Z([3,'clickReply'])
Z([3,'lookMore'])
Z([[7],[3,'item']])
Z([[7],[3,'objectid']])
Z([[7],[3,'pageEnd']])
Z([[2,'!'],[[7],[3,'pageLoading']]])
Z([3,'#111E36'])
Z([3,'暂无评论哦'])
Z([[7],[3,'appid']])
Z(z[12])
Z([3,'renewLike'])
Z([[7],[3,'bizType']])
Z([3,'sub-comment'])
Z([[7],[3,'replyFinish']])
Z(z[20])
Z([[7],[3,'bbsid']])
Z([3,'toComment'])
Z([3,'replySuccess'])
Z(z[23])
Z([3,'commentInputBox'])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_14=true;
var x=['./detailpackage/component/comment-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_14_1()
var f5C=_v()
_(r,f5C)
if(_oz(z,0,e,s,gg)){f5C.wxVkey=1
var c6C=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,3,e,s,gg)){h7C.wxVkey=1
var o8C=_mz(z,'view',['class',4,'hidden',1],[],e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,6,e,s,gg)){c9C.wxVkey=1
}
var o0C=_v()
_(o8C,o0C)
if(_oz(z,7,e,s,gg)){o0C.wxVkey=1
}
c9C.wxXCkey=1
o0C.wxXCkey=1
_(h7C,o8C)
var lAD=_n('view')
_rz(z,lAD,'class',8,e,s,gg)
var aBD=_v()
_(lAD,aBD)
var tCD=function(bED,eDD,oFD,gg){
var oHD=_mz(z,'comment-item',['bind:clickLike',11,'bind:clickReply',1,'bind:lookMore',2,'commentItem',3,'objectid',4],[],bED,eDD,gg)
_(oFD,oHD)
return oFD
}
aBD.wxXCkey=4
_2z(z,9,tCD,e,s,gg,aBD,'item','index','index')
var fID=_n('list-loading')
_rz(z,fID,'isEnd',16,e,s,gg)
_(lAD,fID)
_(h7C,lAD)
}
else if(_oz(z,17,e,s,gg)){h7C.wxVkey=2
var cJD=_mz(z,'list-nodata',['color',18,'text',1],[],e,s,gg)
_(h7C,cJD)
}
h7C.wxXCkey=1
h7C.wxXCkey=3
h7C.wxXCkey=3
_(f5C,c6C)
}
var hKD=_mz(z,'comment-list-sub-pop',['appid',20,'bind:clickReply',1,'bind:renewLike',2,'bizType',3,'id',4,'replyFinish',5],[],e,s,gg)
_(r,hKD)
var oLD=_mz(z,'comment-input-box',['appid',26,'bbsid',1,'bind:commentIndex',2,'bind:replySuccess',3,'bizType',4,'id',5,'objectid',6],[],e,s,gg)
_(r,oLD)
f5C.wxXCkey=1
f5C.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/comment-list/index.wxml'] = [$gwx7_XC_14, './detailpackage/component/comment-list/index.wxml'];else __wxAppCode__['detailpackage/component/comment-list/index.wxml'] = $gwx7_XC_14( './detailpackage/component/comment-list/index.wxml' );
	;__wxRoute = "detailpackage/component/comment-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/comment-list/index.js";define("detailpackage/component/comment-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/defineProperty"),r=p(require("../../../requests/request")),i=require("../../../service/like"),o=p(require("../../../utils/cache/cacheutil")),s=require("../../../utils/emoticon-pack"),c=require("../../../service/subscribe.js");function p(e){return e&&e.__esModule?e:{default:e}}var u=[{type:38,tempId:"A2LCaE6C5aSB-sZCxhWd5jh0SSmQE0NNpIEQSz-xJhA"},{type:39,tempId:"1tJQRyrozia8QjoKw-G47OA-asHow4hhQFmSny02io0"}];function m(e){var t=this.data,n=t.bizType,a=t.objectid,r=t.commentList;return!e||e.length<=0?[]:e.map((function(e,t){var o=r.length-1+(t+1),s=[];if(e.SubQuoteList&&e.SubQuoteList.length>0){var c=e.SubQuoteList,p=e.FReplyCount,u=[];(s=c.map((function(e,t){var r=(0,i.replyLikeQueryStatus)({bizId:a,bizType:n,replyId:e.ReplyId,type:"comment"});u.push(e.ReplyId);var s=u.indexOf(e.RTargetReplyId),p=0,m=0;return s>-1&&(m=c[s].ReplyId,p=c[s].RMemberName),{type:"sub",pIndex:o,index:t,bizType:n,replyId:e.ReplyId,avatar:v(e.RUserHeaderImage),name:e.RMemberName,content:e.RContent,contentClassify:b(e.RContent),publishTime:I(e.replydate),ipLocation:f(e.location),likeCount:e.RUp+Number(r)||0,replyTargetId:m,replyTargetName:p,likeStatus:r}}))).length=p}var m=(0,i.replyLikeQueryStatus)({bizId:e.RObjId,bizType:n,replyId:e.ReplyId,type:"comment"}),l=v(e.RUserHeaderImage);return{pIndex:o,bizType:n,objectid:e.RObjId,replyId:e.ReplyId,commentId:e.ReplyId,avatar:l,name:e.RMemberName,content:e.RContent,contentClassify:b(e.RContent),publishTime:I(e.replydate),ipLocation:f(e.location),likeCount:e.RUp+Number(m)||0,likeStatus:m,comments:s}}))}function l(e){var t=this.data,n=t.commentList,a=t.bizType,r=t.objectid;return!e||e.length<=0?[]:e.map((function(e,t){var o=n.length-1+(t+1),s=[];if(e.comments){var c=e.comments;(s=c.comments.map((function(e,t){var n=(0,i.replyLikeQueryStatus)({bizId:r,bizType:a,replyId:e.commentId,type:"comment"}),s=0,c=0;return 0!=e.targetMemberId&&(s=e.targetMemberName,c=e.targetMemberId),{objectid:r,type:"sub",pIndex:o,index:t,bizType:a,commentId:e.commentId,replyId:e.replyId,avatar:e.headImg,name:e.nickName,content:e.content[0].content,contentClassify:g(e.content),publishTime:I(e.date),ipLocation:f(e.provinceName),likeCount:e.likeCount+Number(n)||0,likeStatus:n,replyTargetId:c,replyTargetName:s}}))).length=c.commentCount}var p=(0,i.replyLikeQueryStatus)({bizId:r,bizType:a,replyId:e.replyId,type:"comment"});return{pIndex:o,objectid:r,bizType:a,memberId:e.memberId,replyId:e.replyId,avatar:e.headerImg,name:e.name,content:e.mainReplyCards[0].content,contentClassify:g(e.mainReplyCards),publishTime:I(e.publishTime),ipLocation:f(e.rProvinceName),likeCount:e.likeCount+Number(p)||0,likeStatus:p,comments:s}}))}function d(e){var t=this.data,n=t.cityname,a=t.bizType,r=t.commentList,i=t.commentCount,o=v(e.RUserHeaderImage),s={bizType:a,objectid:e.RObjId,replyId:e.ReplyId,commentId:e.ReplyId,avatar:o,name:e.RMemberName,content:e.RContent,contentClassify:b(e.RContent),publishTime:I(e.replydate),ipLocation:f(n),fakeText:!0},c=[];if(e.Quote){var p=e.Quote,u=p.FReplyId,m=p.ReplyId,l=p.RMemberName;s.replyTargetId=u||m;var d=r.map((function(e){return e.replyId}));c=r[d.indexOf(s.replyTargetId)].comments,s.type="sub",s.index=c.length-1,s.replyTargetName=l,c.push(s)}else r.unshift(s),this.setPageScroll();this.data.commentCount=i+1,this.setData({commentList:r,commentCount:i+1})}function y(e){return h.apply(this,arguments)}function h(){return(h=n(t().mark((function e(n){var a,r,i,s,c,p,u,m,l,d,y,h,g;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=this.data,r=a.cityname,i=a.bizType,s=a.commentList,c=a.commentCount,p={},e.next=4,o.default.get(o.default.USERINFOKEY);case 4:u=e.sent,m=n.result,"sub"==n.type?(m.content=JSON.parse(m.content),p={type:"sub",bizType:i,objectid:m.topicid,replyId:m.replyid,commentId:m.commentid,avatar:u.headimage,name:u.nickname,content:m.content[0].content,contentClassify:b(m.content[0].content),publishTime:"刚刚",ipLocation:f(r),fakeText:!0,replyTargetId:m.replyid},l=s.map((function(e){return e.replyId})),d=l.indexOf(p.replyTargetId),(y=s[d].comments).length>0&&(h=y.map((function(e){return e.replyId})),(g=h.indexOf(m.replyid))>-1&&(p.replyTargetName=y[g].name)),y.push(p)):(p={bizType:i,objectid:m.topicid,replyId:m.replyId,commentId:m.replyId,avatar:m.headerImg,name:m.name,content:m.mainReplyCards[0].des,contentClassify:b(m.mainReplyCards[0].des),publishTime:"刚刚",ipLocation:f(r),fakeText:!0,comments:[]},s.unshift(p),this.setPageScroll()),this.data.commentCount=c+1,this.setData({commentList:s,commentCount:c+1});case 9:case"end":return e.stop()}}),e,this)})))).apply(this,arguments)}function b(e){return(0,s.processTextWithEmojis)(e)}function g(t){var n=[];return t.map((function(t){if(0===t.cType||0===t.type){var a=(0,s.processTextWithEmojis)(t.content);n.push.apply(n,e(a))}1!=t.cType&&1!==t.type||n.push({type:3,url:t.content,width:t.width/6,height:t.height/6})})),n}function v(e){var t="https://x.autoimg.cn/news/miniprogram/touxiang2.png";return e&&!/(https|http)/g.test(e)&&(t="https:".concat(e)),t}function f(e){return!e||e.includes("未知")?null:e.replace(/[省市]/g,"")}function I(e){e.includes("秒")&&(e="刚刚");var t=(new Date).getFullYear();return(e=e.replace("".concat(t,"-"),"")).split(" ")[0]}function C(e,t){if("帖子视频"===t)return"2";var n={1:"1",12:"1",13:"1",5:"1",3:"2",14:"2",0:"3"};return n[e]?n[e]:"1"}Component({options:{addGlobalClass:!0},properties:{objectid:{type:[String,Number],value:0,observer:function(e){e&&this.getCommentData(1)}},bizType:{type:[String,Number],value:0,observer:function(e){if(e){var t=(a={1:1,700112:1,12:21,13:21,14:21,3:4,5:49,0:30,11:5})[n=e]?a[n]:"1";this.data.appid=t,this.setData({appid:t})}var n,a}},contentType:{type:[String,Number],value:""},bbsid:{type:[String,Number],value:0},cityname:{type:String,value:""},sendType:{type:String,value:"page"},showCommentList:{type:Boolean,value:!0}},data:{sortType:"new",lastReplyId:0,commentList:[],commentCount:0,pageLoading:!0,pageEnd:!1,replyFinish:!1,order:0,relatedSeriesId:0},methods:{switchSort:function(e){var t=e.currentTarget.dataset.type;this.data.sortType!==t&&this.setData({sortType:t})},clickLike:function(e){var t=e.detail,n=t.type,r=t.pIndex,i=t.index,o=t.likeCount;if("sub"!=n){var s="commentList[".concat(r,"].likeStatus"),c="commentList[".concat(r,"].likeCount");this.setData(a(a({},s,!0),c,o+1))}else{var p="commentList[".concat(r,"].comments[").concat(i,"].likeStatus"),u="commentList[".concat(r,"].comments[").concat(i,"].likeCount");this.setData(a(a({},p,!0),u,o+1))}},getCommentData:function(){var e=arguments,a=this;return n(t().mark((function n(){var r,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r=e.length>0&&void 0!==e[0]?e[0]:0,i=a.data.bizType,[5].includes(i)?a.getClubComment(r):a.getArticleComment(r);case 3:case"end":return t.stop()}}),n)})))()},getArticleComment:function(){var a=arguments,i=this;return n(t().mark((function n(){var o,s,c,p,u,l,d,y,h,b,g,v,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(1===(a.length>0&&void 0!==a[0]?a[0]:0)&&(i.data.commentList=[],i.data.lastReplyId=0,i.data.pageEnd=!1,i.data.commentCount=0,i.setData({commentList:[],lastReplyId:0,pageEnd:!1,pageLoading:!0})),o=i.data,s=o.objectid,o.bizType,c=o.lastReplyId,p=o.commentList,u=o.pageEnd,l=o.appid,!u){t.next=5;break}return t.abrupt("return");case 5:return t.prev=5,d={_appid:"cms",appid:l,objid:s,ordertype:0,pagesize:10,next:c,pm:1,objtype:1},t.next=9,r.default.getCommentList({data:d});case 9:if(0===(y=t.sent).returncode&&y.result&&!(y.result.list.length<=0)){t.next=12;break}throw y;case 12:if(h=y.result,b=h.list,g=h.hasmore,h.count,v=h.next,f=m.call(i,b),i.setData({commentList:[].concat(e(p),e(f)),lastReplyId:v||f[f.length-1].ReplyId,isEnd:!g,pageEnd:f.length<10}),!(i.data.commentCount&&i.data.commentCount>0&&"popup"!==i.data.sendType)){t.next=17;break}return t.abrupt("return");case 17:i.getCommentCountArticle(),t.next=24;break;case 20:t.prev=20,t.t0=t.catch(5),console.log("err",t.t0),0==i.data.commentList.length?(i.setData({commentList:[],lastReplyId:"",pageEnd:!0}),i.triggerEvent("sendCommentCount",0),i.triggerEvent("dataEmpty"),i.setEventPost("show","auto_mini_comment_nodata_show")):i.setData({pageEnd:!0});case 24:return t.prev=24,i.setData({pageLoading:!1}),t.finish(24);case 27:case"end":return t.stop()}}),n,null,[[5,20,24,27]])})))()},getClubComment:function(){var a=arguments,i=this;return n(t().mark((function n(){var o,s,c,p,u,m,d,y,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(1===(a.length>0&&void 0!==a[0]?a[0]:0)&&(i.data.commentList=[],i.data.lastReplyId=0,i.data.pageEnd=!1,i.setData({pageLoading:!0})),o=i.data,s=o.commentList,c=o.objectid,p=o.lastReplyId,u=o.order,m=o.pageEnd,o.bizType,!m){t.next=5;break}return t.abrupt("return");case 5:return t.prev=5,d={topicid:c,lastreplyid:p,orderby:u,isWxApp:0},t.next=9,r.default.clubReplyCommentMoreNew({data:d});case 9:if(0===(y=t.sent).returncode&&y.result&&!(y.result.length<=0)){t.next=12;break}throw y;case 12:h=l.call(i,y.result),i.setData({commentList:[].concat(e(s),e(h)),lastReplyId:h[h.length-1].replyId}),i.getCommentCountClub(),t.next=22;break;case 17:t.prev=17,t.t0=t.catch(5),console.log(t.t0),i.setData({pageEnd:!0}),0==i.data.commentList.length&&(i.triggerEvent("dataEmpty"),i.setEventPost("show","auto_mini_comment_nodata_show"));case 22:return t.prev=22,i.setData({pageLoading:!1}),t.finish(22);case 25:case"end":return t.stop()}}),n,null,[[5,17,22,25]])})))()},getCommentCountArticle:function(){var e=this;return n(t().mark((function n(){var a,i,o,s,c,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,i=a.objectid,o=a.appid,t.prev=1,s={appid:o,objid:i,ordertype:0,pagesize:1,next:0,pm:1,objtype:1},t.next=5,r.default.getCommentListOld({data:s});case 5:if(0===(c=t.sent).returncode&&c.result&&!(c.result.list.length<=0)){t.next=8;break}throw c;case 8:p=c.result.count,e.data.commentCount=p,e.setData({commentCount:p}),p&&p>0&&e.triggerEvent("sendCommentCount",p),t.next=19;break;case 14:t.prev=14,t.t0=t.catch(1),console.log(t.t0),e.data.commentCount=0,e.setData({commentCount:0});case 19:case"end":return t.stop()}}),n,null,[[1,14]])})))()},getCommentCountClub:function(){var e=this;return n(t().mark((function n(){var a,i,o,s,c,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,i=a.appid,o=a.objectid,t.prev=1,s={_appid:"cms",appid:i,objids:o,value:"club-reply_count-"+o},t.next=5,r.default.getCommentCountClub({data:s});case 5:if(0===(c=t.sent).returncode&&c.result){t.next=8;break}throw c;case 8:p=c.result[0].count,e.data.commentCount=0,e.setData({commentCount:p}),p&&p>0&&e.triggerEvent("sendCommentCount",p),t.next=17;break;case 14:t.prev=14,t.t0=t.catch(1),console.log(t.t0);case 17:case"end":return t.stop()}}),n,null,[[1,14]])})))()},clickReply:function(e){var t=0,n=0;if(e.detail){var a=e.detail,r=a.replyId,i=a.commentId,o=a.position;e.detail.relatedSeriesId&&this.setData({relatedSeriesId:e.detail.relatedSeriesId}),r&&(t=r),i&&(n=i),"subPopupReplyInput"!==o&&t&&this.setEventPost("click","auto_mini_comment_reply_click")}var s=e.currentTarget.dataset.send;if(s&&"nodata"===s){if(!this.data.relatedSeriesId){var c=getCurrentPages(),p=c[c.length-1];p.data.relatedSeriesId&&this.setData({relatedSeriesId:p.data.relatedSeriesId})}this.setEventPost("click","auto_mini_comment_nodata_click",{typeid:1})}"popup"!==this.data.sendType?this.selectComponent("#commentInputBox").showClick({replyId:t,commentId:n}):this.triggerEvent("clickReply",{replyId:t,commentId:n})},clickSending:function(){if(this.setEventPost("click","auto_mini_comment_nodata_click",{typeid:2}),"popup"!==this.data.sendType){var e=getCurrentPages(),t=e[e.length-1];t.data.relatedSeriesId&&(this.setData({relatedSeriesId:t.data.relatedSeriesId}),this.subscribe(!1),this.setData({relatedSeriesId:0}));var n=this.selectComponent("#commentInputBox");n.setData({contentText:"有用的知识增加了"},(function(){n.submitClick()}))}else this.triggerEvent("clickSending")},loginSuccSending:function(){this.selectComponent("#commentInputBox").submitClick()},replySuccess:function(e){var a=this;return n(t().mark((function n(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a.setData({replyFinish:!0},(function(){a.setData({replyFinish:!1})})),wx.showToast({title:"发布成功",icon:"none"}),a.subscribe(!1),!e.detail.club){t.next=7;break}y.call(a,e.detail),t.next=9;break;case 7:return t.next=9,d.call(a,e.detail.result);case 9:a.triggerEvent("sendCommentCount",a.data.commentCount);case 10:case"end":return t.stop()}}),n)})))()},toComment:function(){this.triggerEvent("toCommentPage")},lookMore:function(e){var t=this.data.objectid,n=e.detail,a=n.replyId,r=n.commentItem;"popup"!==this.data.sendType?this.selectComponent("#sub-comment").loadSubComment({replyId:a,objectid:t,commentItem:r}):this.triggerEvent("lookMore",{replyId:a,objectid:t,commentItem:r})},setPageScroll:function(){var e=getCurrentPages(),t=e[e.length-1];t&&t.toCommentbar&&t.toCommentbar()},setEventPost:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"click",t=arguments.length>1?arguments[1]:void 0,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};if(t){var a=this.data,r=a.bizType,i=a.contentType,o=Object.assign({contenttype:C(r,i)},n);getApp().AH_STAT.Event.stat("evt",e,t,o)}else console.err("没有上报埋点事件名")},subscribe:function(){var e=arguments,a=this;return n(t().mark((function n(){var r,i,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=!(e.length>0&&void 0!==e[0])||e[0],i=wx.getStorageSync("cachekey.userinfo"),console.log(111,i),i||!r){t.next=5;break}return t.abrupt("return");case 5:if(t.prev=5,(o=a.data.relatedSeriesId)&&0!=o){t.next=9;break}return t.abrupt("return");case 9:(0,c.subscribeProcess)(u,{cityId:0,seriesId:o,objectId:o}),t.next=14;break;case 12:t.prev=12,t.t0=t.catch(5);case 14:case"end":return t.stop()}}),n,null,[[5,12]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/comment-list/index.js'});require("detailpackage/component/comment-list/index.js");$gwx7_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_15 || [];
function gz$gwx7_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'itemInfo']],[[6],[[7],[3,'itemInfo']],[3,'id']]],[[6],[[7],[3,'itemInfo']],[3,'canInquiry']]],[[7],[3,'show']]])
Z([3,'true'])
Z([3,'comment-box'])
Z([3,'scroll__view'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'relatedCarInfo']],[[6],[[7],[3,'relatedCarInfo']],[3,'id']]],[[6],[[7],[3,'relatedCarInfo']],[3,'canInquiry']]])
Z([3,'inquiry__options'])
Z([3,'inquiry__option__phone'])
Z([[7],[3,'isShowCode']])
Z([[6],[[7],[3,'submitPhone']],[3,'length']])
Z([[2,'!'],[[7],[3,'isShowPhone']]])
Z([1,true])
Z([[7],[3,'noPhoneInitStatus']])
Z([3,'selectDealer'])
Z([3,'inquiry__tipbox'])
Z([[6],[[7],[3,'dealerIds']],[3,'length']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isBusiness']]],[[6],[[7],[3,'samllList']],[3,'length']]])
Z([[7],[3,'samllList']])
Z([3,'index'])
Z([3,'inquiryTap'])
Z([[7],[3,'item']])
Z([3,'inquiryHideTap'])
Z([3,'appInquiry'])
Z([3,'onCheckCode'])
Z([3,'onChangeCode'])
Z([3,'checkCodeId'])
Z([3,'privacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_15=true;
var x=['./detailpackage/component/detail-inquiry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_15_1()
var oND=_v()
_(r,oND)
if(_oz(z,0,e,s,gg)){oND.wxVkey=1
var lOD=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var aPD=_mz(z,'scroll-view',['scrollY',-1,'class',3],[],e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,4,e,s,gg)){tQD.wxVkey=1
var bSD=_n('view')
_rz(z,bSD,'class',5,e,s,gg)
var oTD=_n('view')
_rz(z,oTD,'class',6,e,s,gg)
var xUD=_v()
_(oTD,xUD)
if(_oz(z,7,e,s,gg)){xUD.wxVkey=1
}
var oVD=_v()
_(oTD,oVD)
if(_oz(z,8,e,s,gg)){oVD.wxVkey=1
var cXD=_mz(z,'safe-icon',['isEncryp',9,'isText',1],[],e,s,gg)
_(oVD,cXD)
}
var fWD=_v()
_(oTD,fWD)
if(_oz(z,11,e,s,gg)){fWD.wxVkey=1
}
xUD.wxXCkey=1
oVD.wxXCkey=1
oVD.wxXCkey=3
fWD.wxXCkey=1
_(bSD,oTD)
var hYD=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,14,e,s,gg)){oZD.wxVkey=1
}
oZD.wxXCkey=1
_(bSD,hYD)
_(tQD,bSD)
}
var eRD=_v()
_(aPD,eRD)
if(_oz(z,15,e,s,gg)){eRD.wxVkey=1
var c1D=_v()
_(eRD,c1D)
var o2D=function(a4D,l3D,t5D,gg){
var b7D=_mz(z,'samelevel',['bind:inquiry',18,'itemdata',1],[],a4D,l3D,gg)
_(t5D,b7D)
return t5D
}
c1D.wxXCkey=4
_2z(z,16,o2D,e,s,gg,c1D,'item','index','index')
}
tQD.wxXCkey=1
tQD.wxXCkey=3
eRD.wxXCkey=1
eRD.wxXCkey=3
_(lOD,aPD)
_(oND,lOD)
}
var o8D=_mz(z,'app-inquiry',['bind:hide',20,'id',1],[],e,s,gg)
_(r,o8D)
var x9D=_mz(z,'check-code',['bind:code',22,'bind:show',1,'id',2],[],e,s,gg)
_(r,x9D)
var o0D=_mz(z,'privacy-policy',['id',25,'zIndex',1],[],e,s,gg)
_(r,o0D)
oND.wxXCkey=1
oND.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/detail-inquiry/index.wxml'] = [$gwx7_XC_15, './detailpackage/component/detail-inquiry/index.wxml'];else __wxAppCode__['detailpackage/component/detail-inquiry/index.wxml'] = $gwx7_XC_15( './detailpackage/component/detail-inquiry/index.wxml' );
	;__wxRoute = "detailpackage/component/detail-inquiry/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/detail-inquiry/index.js";define("detailpackage/component/detail-inquiry/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/typeof"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=g(require("../../../requests/request.js")),s=g(require("../../../utils/dayjs.js")),c=g(require("../../../utils/debounce")),o=g(require("../../../utils/util.js")),u=g(require("../../../utils/cache/cacheutil.js")),d=g(require("../../../service/user.js")),l=require("../../../utils/verify"),h=g(require("../../../config.js")),p=g(require("../../../service/getWxPhone")),f=require("../../../service/getOrderCity"),m=g(require("../../../service/location.js"));function g(e){return e&&e.__esModule?e:{default:e}}var y="4|127|1837|0|205835|305066",v=!1,k=!1;function b(e){return Math.floor(parseFloat(e))/1e4}function x(e){wx.showToast({icon:"none",title:e})}Component({properties:{itemInfo:{type:Object,value:null,observer:function(e){0!==Object.keys(e).length&&this.getRelevantCar()}},isBusiness:{type:Boolean,value:!1},cityid:{type:Number,value:110100},cityname:{type:String,value:"北京"},bizId:{type:Number,value:0},bizType:{type:Number,value:1},seriesIds:{type:String,value:"",observer:"getHotSpecInfo"},seriesInfo:{type:Object,value:null},otherRelevantId:String,scrollPage:{type:Boolean,value:!1}},data:{show:!1,isClick:!1,samllList:[],tjTitleTop:0,headerTitle:"提到的车",carPageUrl:[{key:"config",name:"参数配置",url:"/view/series/config?seriesid="},{key:"picture",name:"实拍图片",url:"/car-package/pages/pic/list/index?seriesid="},{key:"information",name:"精选资讯",url:"/car-package/pages/series/index?current=article&seriesid="},{key:"series",name:"车型列表",url:"/car-package/pages/series/index?seriesid="}],relatedCarInfo:{},isCodeBoxShow:!1,isShowCode:!0,isReadPolicyChecked:!1,isShowPhone:!1,submitName:"客户",submitPhone:"",hiddenPhone:"",relatedSeriesIdList:[],currentInquiry:0,disablePhoneInput:!1,koubeiLinkid:"",dealerIds:[]},lifetimes:{attached:function(){"relevantSeries"===this.data.otherRelevantId&&(y="4|127|1447|15776|205671|304818"),"koubeirelevantSeries"===this.data.otherRelevantId&&this.setData({koubeiLinkid:"4|30|312|21328|205781|304985"}),"koubeiInquiryPop"===this.data.otherRelevantId&&this.setData({koubeiLinkid:"4|30|312|21328|205782|304985"}),v=!1,k=!1},detached:function(){[],this.data.itemInfo&&(v=!0,k=!1)}},pageLifetimes:{show:function(){var e=this,t=getCurrentPages(),i=t[t.length-1],s=i.data,c=s.selcity,o=s.selectDealerIds,u=s.selectDealerType,d=this.data.cityid;if(c){if(c.id===d)return void this.getOrderCityFn();this.setData({cityid:c.id,cityname:c.name},n(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i.data.selcity="",t.next=3,e.getDealers();case 3:return t.next=5,e.getHotSpecBySeriesId(e.data.relatedCarInfo.id);case 5:case"end":return t.stop()}}),t)}))))}"detailInquiry"==u&&o&&"object"===r(o)&&o.length>0&&(this.setData({dealerIds:o}),i.data.selectDealerIds=[])}},methods:{touchmove:function(){return!0},checkedIsShow:function(){var e=this;return n(a().mark((function t(){var r,n,i,c,o,u;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=["autohome_news_detail","autohome_news_video","autohome_cjh_detail","autohome_cjh_video","autohome_posts"],!(n=getApp().globalData.auto_open_from)||!r.includes(n)){t.next=5;break}return console.warn("app 分享到好友卡片场景时，不自动展示这个弹窗"),t.abrupt("return",!1);case 5:if(!e.data.itemInfo||e.data.itemInfo.canInquiry){t.next=7;break}return t.abrupt("return");case 7:if(i=(0,s.default)((0,s.default)().format("YYYY-MM-DD")).unix(),(c=wx.getStorageSync("detailInquiryPopTime"))&&c.temptime===i){t.next=18;break}return t.prev=10,o=setTimeout((function(){v?clearTimeout(o):(!k&&e.data.itemInfo&&e.data.itemInfo.canInquiry&&(e.showClick(),wx.setStorageSync("detailInquiryPopTime",{number:1,temptime:i})),e.autoHidePop())}),5e3),t.abrupt("return");case 15:t.prev=15,t.t0=t.catch(10),console.error(t.t0);case 18:if(c&&c.temptime===i&&c.number<3)try{u=setTimeout((function(){v?clearTimeout(u):(!k&&e.data.itemInfo&&e.data.itemInfo.canInquiry&&(e.showClick(),wx.setStorageSync("detailInquiryPopTime",{number:c.number+1,temptime:i})),e.autoHidePop())}),5e3)}catch(e){console.error(e)}case 19:case"end":return t.stop()}}),t,null,[[10,15]])})))()},autoHidePop:function(){var e=this;setTimeout((function(){e.data.isClick||e.hideClick()}),5e3)},showClick:function(){var e=this;if(this.setData({show:!0,headerTitle:"提到的车"},n(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.carObserverInquiry(),t.next=3,e.getSwitchDefaultStatus();case 3:return t.next=5,e.getDefaultBaseData();case 5:case"end":return t.stop()}}),t)})))),this.data.scrollPage){var t=getCurrentPages();t[t.length-1].setData({pageDisableScrollY:!0})}},hideClick:function(){if(this.setData({show:!1}),this.data.scrollPage){var e=getCurrentPages();e[e.length-1].setData({pageDisableScrollY:!1})}},getSamelevelSeriesData:function(){var e=this;return n(a().mark((function t(){var r,n,s,c,o,u;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,n=r.itemInfo,s=r.cityid,!r.isBusiness){t.next=3;break}return t.abrupt("return");case 3:return t.prev=3,t.next=6,i.default.getDetailKanCheSamelLevel({data:{seriesId:n.id,cityId:s}});case 6:if(!(c=t.sent).returncode&&c.result&&c.result.competingSeriList&&c.result.competingSeriList.length){t.next=9;break}throw c;case 9:o=c.result.competingSeriList,u=o.map((function(e,t){var r="暂无报价";return e.minPrice===e.maxPrice?r=b(e.minPrice):e.minPrice!==e.maxPrice&&(r="".concat(b(e.minPrice),"-").concat(b(e.maxPrice))),{seriesId:e.seriId,seriesImgUrl:e.img,seriesName:e.seriName,minMaxPriceStr:r,_index:t,linkid:y}})),e.setData({samllList:u}),t.next=17;break;case 14:t.prev=14,t.t0=t.catch(3),console.error("获取同级车推荐【大数据接口】- error",t.t0);case 17:case"end":return t.stop()}}),t,null,[[3,14]])})))()},getRelevantCar:function(){var e=this;return n(a().mark((function t(){var r,n,s,c,o,u,d,l,h;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,n=r.itemInfo,s=r.isBusiness,c=r.seriesIds,!s){t.next=3;break}return t.abrupt("return");case 3:if(!((o=c.split(",")).length<=1)){t.next=6;break}return t.abrupt("return");case 6:return u=o.filter((function(e){return e!=n.id}))||[],t.prev=7,t.next=10,i.default.getAllSeries({data:{seriesIds:u.length?u.join(","):""}});case 10:if(!(d=t.sent).returncode&&d.result&&d.result.length){t.next=13;break}throw d;case 13:l=d.result,h=l.map((function(e,t){var r="暂无报价";return e.minPrice===e.maxPrice?r=b(e.minPrice):e.minPrice!==e.maxPrice&&(r="".concat(b(e.minPrice),"-").concat(b(e.maxPrice))),{seriesId:e.seriesId,seriesImgUrl:e.logo,seriesName:e.seriesName,minMaxPriceStr:r,_index:t,linkid:"4|127|1447|15776|205671|304818"}})),e.setData({samllList:h}),t.next=21;break;case 18:t.prev=18,t.t0=t.catch(7),console.error("获取相关车系 批量获取车系- error",t.t0);case 21:case"end":return t.stop()}}),t,null,[[7,18]])})))()},carObserverInquiry:function(){this.__observerCard&&this.__observerCard.disconnect(),this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport().observe(".samel__item",(function(e){if(0!=e.intersectionRatio){var t=e.dataset.item,r=t.seriesId,a=t._index,n=t.linkid;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:n,position:a||0,seriesid:r})}}))},onScrollView:function(e){e.detail.scrollTop>=this.data.tjTitleTop?this.setData({headerTitle:"同类车推荐"}):this.setData({headerTitle:"提到的车"})},getSmaelTop:function(){var e=this,t=wx.createSelectorQuery().in(this);t.select(".related__box").boundingClientRect(),t.select(".tj__title").boundingClientRect(),t.exec((function(t){t.length&&e.setData({tjTitleTop:t[1].top-t[0].top})}))},inquiryTap:(0,c.default)((function(e){var t=e.detail,r=t.position,a=t.seriesid,n=t.specid,i=t.linkid;getApp().inquiry({linkid:i,seriesid:a,specid:n},this),getApp().ah_stat().Event.stat("evt","click","auto_link_enter_click",{linkid:i,seriesid:a,specid:n,position:r}),this.hideClick()}),200),inquiryHideTap:(0,c.default)((function(){this.showClick()}),200),getHotSpecInfo:function(e){var t=this;return n(a().mark((function r(){return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e){r.next=2;break}return r.abrupt("return");case 2:return 0===t.data.currentInquiry&&t.setData({relatedSeriesIdList:e.split(",").splice(0,3)}),r.next=5,t.getHotSpecBySeriesId(t.data.relatedSeriesIdList[t.data.currentInquiry]);case 5:return r.next=7,t.getSwitchDefaultStatus();case 7:return r.next=9,t.getDefaultBaseData();case 9:case"end":return r.stop()}}),r)})))()},getHotSpecBySeriesId:function(e){var r=this;return n(a().mark((function n(){var s,c,o,u,d,l;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s=r.data.cityid,a.prev=1,a.next=4,i.default.getAttentionBySeries({data:{seriesId:e}});case 4:if(!(c=a.sent).returncode&&c.result){a.next=7;break}throw c;case 7:if(!(c.result&&0===c.returncode&&[20,30].includes(c.result.state)||10===c.result.state&&0!==c.result.maxprice&&0!==c.result.minprice)){a.next=21;break}return a.next=10,i.default.getSeriesInfoById({data:{seriesid:e,cityid:s}});case 10:if(!(o=a.sent).returncode){a.next=13;break}throw o;case 13:if(u=o.result,0===o.returncode&&u){a.next=16;break}throw o;case 16:y=r.data.koubeiLinkid?r.data.koubeiLinkid:y,d=t(t({},u),{},{LINKID:y,specid:c.result.id,canInquiry:[20,30].includes(u.state)||10===u.state&&c.result.maxprice&&c.result.minprice}),r.setData({relatedCarInfo:d}),a.next=22;break;case 21:throw c;case 22:a.next=29;break;case 24:a.prev=24,a.t0=a.catch(1),console.error(a.t0,"----根据车系获取热门车型"),l={},r.setData({relatedCarInfo:l});case 29:case"end":return a.stop()}}),n,null,[[1,24]])})))()},getDefaultBaseData:function(){var e=arguments,t=this;return n(a().mark((function r(){var i,s;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return e.length>0&&void 0!==e[0]&&e[0],r.prev=1,r.next=4,u.default.get(u.default.InquPhone);case 4:i=r.sent,t.setData({submitPhone:i,checkIcsEnd:!0,hiddenPhone:o.default.hideMiddle(i),isShowPhone:!1,noPhoneInitStatus:!1}),r.next=22;break;case 8:return r.prev=8,r.t0=r.catch(1),p.default.init(),r.prev=11,r.next=14,u.default.get(u.default.USERPHONE);case 14:s=r.sent,t.setData({submitPhone:s,checkIcsEnd:!0,hiddenPhone:o.default.hideMiddle(s),isShowPhone:!1,noPhoneInitStatus:!1}),r.next=22;break;case 18:r.prev=18,r.t1=r.catch(11),t.setData({isShowPhone:!0,noPhoneInitStatus:!0}),getApp().AH_STAT.Event.stat("evt","show","auto_login_enter_window_show",{source:3});case 22:if(t.data.cityid){r.next=26;break}m.default.getArea().then(function(){var e=n(a().mark((function e(r){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.setData({cityid:r.cityid,cityname:r.cityname}),e.next=3,t.getOrderCityFn();case 3:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}()),r.next=29;break;case 26:return t.setData({cityid:t.data.cityid,cityname:t.data.cityname}),r.next=29,t.getOrderCityFn();case 29:case"end":return r.stop()}}),r,null,[[1,8],[11,18]])})))()},selectCity:(0,c.default)((function(){wx.navigateTo({url:"/view/city/index"})}),200),getOrderCityFn:function(){var e=this;return n(a().mark((function t(){var r,n,i,s,c;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,n=r.submitPhone,i=r.cityid,s=r.dealerIds,t.next=3,(0,f.onGetOrderCity)({submitPhone:n,cityid:i});case 3:if(c=t.sent,console.log("orderCityInfo",c),c){t.next=8;break}return e.getDealers(),t.abrupt("return");case 8:e.setData({cityid:c.cityid,cityname:c.cityname},(function(){i==c.cityid&&0!=s.length||e.getDealers()}));case 9:case"end":return t.stop()}}),t)})))()},cinSubmitInfo:function(t){var r=this;this.changeInquiryPop();var a=t.currentTarget.dataset.value,n=t.detail.value,i=n.trim();this.setData(e({},a,i)),"submitPhone"===a&&((0,l.clearCountDown)(this),this.setData({hiddenPhone:o.default.hideMiddle(n.trim())},(function(){11===i.length&&r.getOrderCityFn()})))},focusClick:function(e){this.setData({phoneFocus:!0}),this.changeInquiryPop(),"submitPhone"!==e.currentTarget.dataset.value||this.data.isShowPhone||this.setData({isShowPhone:!0})},blurClick:function(e){this.setData({phoneFocus:!1}),this.changeInquiryPop();var t=e.currentTarget.dataset.value,r=e.detail.value;"submitPhone"===t&&11===r.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1})},clearSubmitInfo:function(t){this.changeInquiryPop();var r=t.currentTarget.dataset.value;this.setData(e({},r,"")),"submitPhone"===r&&((0,l.clearCountDown)(this),this.setData({hiddenPhone:"",isShowPhone:!0}))},getSwitchDefaultStatus:function(){var e=this;return n(a().mark((function t(){var r,n,i;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isReadPolicyChecked){t.next=3;break}return console.log("默认已勾选了, 减少请求次数"),t.abrupt("return");case 3:return r=e.data.relatedCarInfo,n=0,r&&r.id&&(n=r.id),t.prev=6,t.next=9,(0,l.getPrivacyConfig)(n);case 9:i=t.sent,e.setData({isReadPolicyChecked:i}),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(6),console.error(t.t0);case 16:case"end":return t.stop()}}),t,null,[[6,13]])})))()},yinsiTap:(0,c.default)((function(){this.changeInquiryPop(),wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://zt.autohome.com.cn/ics/static/license/clue-protect.html?cache_ttl=600"))})})),shengmingTap:(0,c.default)((function(){this.changeInquiryPop(),wx.navigateTo({url:"/view/series/inquiry/protection-statement"})})),checkSwitchTap:(0,c.default)((function(){this.changeInquiryPop(),this.setData({isReadPolicyChecked:!this.data.isReadPolicyChecked})})),isNeedCheckPhone:function(){var e=arguments,t=this;return n(a().mark((function r(){var n,i,s,c,o,u,h,p,f,m;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=e.length>0&&void 0!==e[0]&&e[0],i=t.data,s=i.relatedCarInfo,c=s.id,o=s.specid,u=i.cityid,h=i.submitName,p=i.submitPhone,f=!0,m=!0,r.prev=4,r.next=7,(0,l.smsIcsCode)({source:"smallapp",memberId:d.default.getUser()?d.default.getUser().userid:0,seriesList:"".concat(c),specList:"".concat(o),userName:h,phone:p,cid:u});case 7:m=r.sent,n&&!m&&t.submitClick({detail:{checkIcsEnd:!0}}),f=m,r.next=15;break;case 12:r.prev=12,r.t0=r.catch(4),console.error("校验",r.t0);case 15:return r.abrupt("return",f);case 16:case"end":return r.stop()}}),r,null,[[4,12]])})))()},handJumpToPage:function(e){this.changeInquiryPop();var t=e.currentTarget.dataset.item;getApp().AH_STAT.Event.stat("evt","click","series_page_enter_click",{key:t.key}),wx.navigateTo({url:t.url+this.data.relatedCarInfo.id})},getPhoneNumberClick:function(e){this.changeInquiryPop(),e.detail.iv&&this.getPhoneNumberAsync(e)},getPhoneNumberAsync:function(e){var t=this;return n(a().mark((function r(){var i;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=3,p.default.getMobileNumber({data:{iv:e.detail.iv,encryptedData:e.detail.encryptedData}});case 3:i=r.sent,t.setData({submitPhone:i,hiddenPhone:o.default.hideMiddle(i),isShowPhone:!1,noPhoneInitStatus:!1},n(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getOrderCityFn();case 2:return e.next=4,t.isNeedCheckPhone();case 4:if(!e.sent){e.next=9;break}throw t.selectComponent("#checkCodeId").showClick(i),"需要校验手机号";case 9:t.submitClick({detail:{checkIcsEnd:!0}});case 10:case"end":return e.stop()}}),e)})))),r.next=10;break;case 7:r.prev=7,r.t0=r.catch(0),console.error(r.t0);case 10:case"end":return r.stop()}}),r,null,[[0,7]])})))()},onCheckCode:(0,c.default)((function(){try{this.submitClick({detail:{checkIcsEnd:!0}})}catch(e){console.error(e)}}),300),changeInquiryPop:function(e){var t=getCurrentPages(),r=t[t.length-1].selectComponent("#detailInquiry");r&&"close"!==e?r.setData({isClick:!0}):r.setData({show:!1})},submitClick:(0,c.default)(function(){var e=n(a().mark((function e(r){var n,i,s,c,l,p,f,m,g,v,k,b,I,w,P,C,_,D,S=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=r.detail.checkIcsEnd,this.setData({phoneFocus:!1}),this.changeInquiryPop(),this.manualHideKeyboard(),i=this.data,s=i.isReadPolicyChecked,c=i.relatedCarInfo,l=c.id,p=c.specid,f=i.dealerid,m=i.cityid,g=i.submitName,v=i.submitPhone,k=i.keyExt1,i.dealeridItems,b=i.koubeiLinkid,I=i.dealerIds,getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{seriesid:l,specid:p,linkid:b||y}),!(w=o.default.regExpPhone(v))){e.next=10;break}return x(w),e.abrupt("return");case 10:if(s){e.next=14;break}this.setData({show:!1});try{this.selectComponent("#privacyPolicy").showPopup((function(){S.setData({isReadPolicyChecked:!0,show:!0}),S.submitClick(r)}),(function(){S.setData({show:!0})}))}catch(e){this.setData({show:!0}),x("请勾选《汽车之家隐私政策-询价功能》")}return e.abrupt("return");case 14:if(n){e.next=31;break}return wx.showLoading({title:"加载中"}),e.next=18,this.isNeedCheckPhone();case 18:if(!e.sent){e.next=30;break}return e.prev=20,wx.hideLoading(),this.selectComponent("#checkCodeId").showClick(v),e.abrupt("return");case 27:e.prev=27,e.t0=e.catch(20),wx.hideLoading();case 30:wx.hideLoading();case 31:u.default.put(u.default.InquName,g,-1),u.default.put(u.default.InquPhone,v,-1),P=getApp().inquiryKeyExt4(),C=JSON.stringify({appName:h.default.statAppName,scene:getApp().globalData.scene,uuid:getApp().globalData.openid,auto_open_from:getApp().globalData.auto_open_from}),_={seriesid:l,specid:p,cityid:m,linkid:b||y,keyext:C,keyExt4:P,userName:g,phoneNum:o.default.encode64(v),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:d.default.getUser()?d.default.getUser().userid:0,type:getApp().globalData.isQB?0:1,checkzh:0},(D=getApp().inquiryPhoneEncrypted(v))&&(_.mobilePhoneEncrypted=D),k&&(_.keyExt1=k,_.keyReleaseId=376),_.dealerId=f||I.join(",");try{["xs_wxapp_9999999999_CXDBXJAN_0000_S7Cptibh","xs_wxapp_9999999999_CXZHPXXJAN_0000_YqYnmVYs","xs_wxapp_9999999999_CXZHPXXJAN_0000_YqYnmVYs"].includes(_.linkid)&&(_.keyext=JSON.stringify(t(t({},JSON.parse(_.keyext)),{},{auto_open_from:"autohome_spec"}))),["xs_wxapp_9999999999_WXXCXZHSSJGYCXKPXJAN_0000_SL2VlVCg","xs_wxapp_9999999999_CXTPJHYCCJJ_0000_NnhOoIqh"].includes(_.linkid)&&(_.keyext=JSON.stringify(t(t({},JSON.parse(_.keyext)),{},{auto_open_from:"autohome_series"}))),["xs_wxapp_9999999999_WZXQYXDJ_0000_2nVCib0Z"].includes(_.linkid)&&(_.keyext=JSON.stringify(t(t({},JSON.parse(_.keyext)),{},{auto_open_from:"autohome_news_detail"})))}catch(e){}this.submitFunc(_);case 42:case"end":return e.stop()}}),e,this,[[20,27]])})));return function(t){return e.apply(this,arguments)}}(),300),submitFunc:function(e){var t=this;return n(a().mark((function r(){var n,s,c;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=3,i.default.selinquiryBySpecId({data:e});case 3:if(0!==(n=r.sent).returncode){r.next=10;break}return r.next=7,t.submitNewCarInquiryDealer(e.dealerId);case 7:return wx.showToast({title:"询价成功",icon:"none",mask:!1}),t.changeInquiryPop("close"),r.abrupt("return");case 10:throw n;case 13:r.prev=13,r.t0=r.catch(0),wx.showToast({title:"询价失败",icon:"none",mask:!1}),console.error("线索上报",r.t0);case 17:return r.prev=17,(0,l.clearCountDown)(t),s=getCurrentPages(),c=s[s.length-1],t.data.scrollPage&&c.setData({pageDisableScrollY:!1}),r.finish(17);case 23:case"end":return r.stop()}}),r,null,[[0,13,17,23]])})))()},submitNewCarInquiryDealer:function(e){var t=this;return n(a().mark((function r(){var n,s,c;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=t.data.relatedCarInfo.specid,s={data:{specId:n,dealerIds:e,openId:getApp().globalData.openid}},r.prev=2,r.next=5,i.default.newCarInquiryDealer(s);case 5:c=r.sent,console.log("经销商提交",c),r.next=12;break;case 9:r.prev=9,r.t0=r.catch(2),console.log(r.t0);case 12:case"end":return r.stop()}}),r,null,[[2,9]])})))()},getDealers:function(){var e=this;return n(a().mark((function t(){var r,n,s,c,o,u,d,l,h;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.data.dealerIds=[],e.setData({dealerIds:[]}),r=e.data,n=r.relatedCarInfo,s=n.id,c=n.specid,o=r.cityid,s||c){t.next=5;break}return t.abrupt("return");case 5:return t.prev=5,u={data:{seriesIds:s,specIds:c,cityId:o,appKey:"leads",type:"ctrl",complement:1,sortType:0}},t.next=9,i.default.getDealerListFromCluePlatform(u);case 9:if(1!==(d=t.sent).status||!d.data){t.next=18;break}if(0!==(l=(l=d.data.dealerList)||[]).length){t.next=15;break}throw d;case 15:return h=l.filter((function(e,t){return t<3})).map((function(e){return e.id})),e.setData({dealerIds:h}),t.abrupt("return");case 18:throw d;case 21:t.prev=21,t.t0=t.catch(5),e.setData({dealerIds:[]}),console.error("获取经销商信息",t.t0);case 25:case"end":return t.stop()}}),t,null,[[5,21]])})))()},manualHideKeyboard:function(){this.setData({phoneFocus:!1},(function(){wx.hideKeyboard()}))},selectDealer:(0,c.default)((function(){var e=this.data,t=e.relatedCarInfo,r=t.id,a=t.specid,n=e.cityid,i=e.dealerIds;if(i.length){var s=getCurrentPages();s[s.length-1].data.selectDealerType="detailInquiry";var c=o.default.setQueryParam({seriesid:r,specid:a,cityid:n,dealerIds:i.join(",")});wx.navigateTo({url:"/publicPackage/pages/selectDealer/index".concat(c)})}}),200)}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/detail-inquiry/index.js'});require("detailpackage/component/detail-inquiry/index.js");$gwx7_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_16 || [];
function gz$gwx7_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_16=true;
var x=['./detailpackage/component/detail-inquiry/series-samelevel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_16_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/detail-inquiry/series-samelevel/index.wxml'] = [$gwx7_XC_16, './detailpackage/component/detail-inquiry/series-samelevel/index.wxml'];else __wxAppCode__['detailpackage/component/detail-inquiry/series-samelevel/index.wxml'] = $gwx7_XC_16( './detailpackage/component/detail-inquiry/series-samelevel/index.wxml' );
	;__wxRoute = "detailpackage/component/detail-inquiry/series-samelevel/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/detail-inquiry/series-samelevel/index.js";define("detailpackage/component/detail-inquiry/series-samelevel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({properties:{itemdata:{type:Object}},data:{},lifetimes:{},methods:{toSpecDetail:(0,t.default)((function(e){var t=e.currentTarget.dataset.item;wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t.seriesId)}),getApp().ah_stat().Event.stat("evt","click","auto_detail_kanche_xgc_chexi_click",{seriesid:t.seriesId})}),300),inquiryTap:(0,t.default)((function(e){var t=e.currentTarget.dataset.item,i=t.seriesId,a=t.specId,s=t._index,c=t.linkid;this.triggerEvent("inquiry",{linkid:c,seriesid:i,specid:a,position:s})}),300),openConfig:(0,t.default)((function(e){var t=e.currentTarget.dataset.item;wx.navigateTo({url:"/view/series/config?seriesid=".concat(t.seriesId,"&name=").concat(t.seriesName)}),getApp().ah_stat().Event.stat("evt","click","auto_detail_kanche_xgc_config_click",{seriesid:t.seriesId})}),300),openPicture:(0,t.default)((function(e){var t=e.currentTarget.dataset.item;wx.navigateTo({url:"/car-package/pages/pic/list/index?seriesid=".concat(t.seriesId,"&seriesname=").concat(t.seriesName)}),getApp().ah_stat().Event.stat("evt","click","auto_detail_kanche_xgc_shipai_click",{seriesid:t.seriesId})}),300),openNews:(0,t.default)((function(e){var t=e.currentTarget.dataset.item;wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t.seriesId,"&current=article")}),getApp().ah_stat().Event.stat("evt","click","auto_detail_kanche_xgc_zixun_click",{seriesid:t.seriesId})}),300),openPk:(0,t.default)((function(e){var t=e.currentTarget.dataset.item;wx.navigateTo({url:"/view/carcontrast/list?seriesid=".concat(t.seriesId)}),getApp().ah_stat().Event.stat("evt","click","auto_detail_kanche_xgc_pk_click",{seriesid:t.seriesId})}),300)}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/detail-inquiry/series-samelevel/index.js'});require("detailpackage/component/detail-inquiry/series-samelevel/index.js");$gwx7_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_17 || [];
function gz$gwx7_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'theme']],[1,'topic-news']])
Z([a,[3,'footer reply footer--padding '],[[7],[3,'theme']]])
Z([a,[3,'z-index: '],[[7],[3,'zIndex']],[3,';']])
Z([3,'handleForward'])
Z([3,'footer__item'])
Z([[7],[3,'share']])
Z([3,'bottom'])
Z([[2,'&&'],[[7],[3,'share']],[[7],[3,'timeline']]])
Z([[7],[3,'hascar']])
Z([a,[3,'footer footer--padding '],z[1][2]])
Z([a,z[2][1],z[2][2],z[2][3]])
Z([[7],[3,'like']])
Z([[7],[3,'collect']])
Z(z[5])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[7],[3,'collectSuccessBox']])
Z([[7],[3,'likeSuccessInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_17=true;
var x=['./detailpackage/component/interactive/fixed/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_17_1()
var hCE=_v()
_(r,hCE)
if(_oz(z,0,e,s,gg)){hCE.wxVkey=1
var oFE=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var tIE=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var eJE=_v()
_(tIE,eJE)
if(_oz(z,5,e,s,gg)){eJE.wxVkey=1
var bKE=_n('app-guide-share')
_rz(z,bKE,'orientation',6,e,s,gg)
_(eJE,bKE)
}
eJE.wxXCkey=1
eJE.wxXCkey=3
_(oFE,tIE)
var lGE=_v()
_(oFE,lGE)
if(_oz(z,7,e,s,gg)){lGE.wxVkey=1
}
var aHE=_v()
_(oFE,aHE)
if(_oz(z,8,e,s,gg)){aHE.wxVkey=1
}
lGE.wxXCkey=1
aHE.wxXCkey=1
_(hCE,oFE)
}
else{hCE.wxVkey=2
var oLE=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,11,e,s,gg)){xME.wxVkey=1
}
var oNE=_v()
_(oLE,oNE)
if(_oz(z,12,e,s,gg)){oNE.wxVkey=1
}
var fOE=_v()
_(oLE,fOE)
if(_oz(z,13,e,s,gg)){fOE.wxVkey=1
var oRE=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,16,e,s,gg)){cSE.wxVkey=1
var oTE=_n('app-guide-share')
_rz(z,oTE,'orientation',17,e,s,gg)
_(cSE,oTE)
}
cSE.wxXCkey=1
cSE.wxXCkey=3
_(fOE,oRE)
}
var cPE=_v()
_(oLE,cPE)
if(_oz(z,18,e,s,gg)){cPE.wxVkey=1
}
var hQE=_v()
_(oLE,hQE)
if(_oz(z,19,e,s,gg)){hQE.wxVkey=1
}
xME.wxXCkey=1
oNE.wxXCkey=1
fOE.wxXCkey=1
fOE.wxXCkey=3
cPE.wxXCkey=1
hQE.wxXCkey=1
_(hCE,oLE)
}
var oDE=_v()
_(r,oDE)
if(_oz(z,20,e,s,gg)){oDE.wxVkey=1
}
var cEE=_v()
_(r,cEE)
if(_oz(z,21,e,s,gg)){cEE.wxVkey=1
}
hCE.wxXCkey=1
hCE.wxXCkey=3
hCE.wxXCkey=3
oDE.wxXCkey=1
cEE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/interactive/fixed/index.wxml'] = [$gwx7_XC_17, './detailpackage/component/interactive/fixed/index.wxml'];else __wxAppCode__['detailpackage/component/interactive/fixed/index.wxml'] = $gwx7_XC_17( './detailpackage/component/interactive/fixed/index.wxml' );
	;__wxRoute = "detailpackage/component/interactive/fixed/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/interactive/fixed/index.js";define("detailpackage/component/interactive/fixed/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../../@babel/runtime/helpers/Arrayincludes");var a=s(require("../../../../utils/debounce")),i=require("../../../../service/complex/activity-helper.js"),c=s(require("../../../../utils/commonAnimation")),l=(require("../../../../utils/ImageCommon"),require("../../../../service/subscribe.js"));function s(e){return e&&e.__esModule?e:{default:e}}var r=[{type:38,tempId:"A2LCaE6C5aSB-sZCxhWd5jh0SSmQE0NNpIEQSz-xJhA"},{type:39,tempId:"1tJQRyrozia8QjoKw-G47OA-asHow4hhQFmSny02io0"}],n=["听说点赞的人会有好运哦","您的点赞是我最大的动力","每天都要坚持点赞哦","感谢您的点赞","点赞是一种美德","谢谢点赞么么哒","点赞的你最美了","这个品味满分","您的点赞会让更多的人看见","生命不息点赞不止"];Component({properties:{zIndex:{type:Number,value:200},theme:{type:String,value:"",observer:function(e){e&&"topic-news"===e&&getApp().ah_stat().Event.stat("evt","show","auto_mini_overall_comment_show")}},comment:{type:Boolean,value:!1},forward:{type:Boolean,value:!0},share:{type:Boolean,value:!0},collect:{type:Boolean,value:!0},like:{type:Boolean,value:!0},dislike:{type:Boolean,value:!1},commentCount:{type:String,value:""},collectStatus:{type:Boolean,value:!1},likeStatus:{type:Boolean,value:!1},dataType:{type:Number,value:0},bizType:{type:String,value:""},bizId:{type:Number,value:0},relatedSeriesId:{type:String,value:""}},data:{hascar:!1,timeline:!0,likeSuccessInfo:"",collectSuccessBox:!1,animationData:null,isShowCar:!1},lifetimes:{attached:function(){if(getApp().globalIsPc())this.setData({timeline:!1});else{var e=this.data,t=e.collect;e.like&&getApp().AH_STAT.Event.stat("evt","show","auto_login_enter_window_show",{source:4}),t&&getApp().AH_STAT.Event.stat("evt","show","auto_login_enter_window_show",{source:5})}},detached:function(){this.completeTaskTimer&&clearTimeout(this.completeTaskTimer),this.__collectSuccessTimer&&clearTimeout(this.__collectSuccessTimer),this.__likeSuccessTimer&&clearTimeout(this.__likeSuccessTimer)}},methods:{handleCarDisplay:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",i=this.data.dataType,c="文章";[14,3].includes(i)&&(c="视频"),this.setData({hascar:t,lockCarText:"".concat(c,"提及"),seriesImg:a},(function(){var t=setTimeout((function(){clearTimeout(t),e.animationCar(!0)}),500)}))},animationCar:function(e){var t,a=this;t=c.default.relatedShow(e,400,"linear",(function(t){var a=0;return e||(a=300),t.translateX(a).step(),t.export()})),this.setData({isShowCar:!0},(function(){var e=setTimeout((function(){clearTimeout(e),a.setData({animationData:t})}),300)}))},handleForward:(0,a.default)((function(){this.subscribe(),this.handleClickStat("forward")}),300),handleShare:(0,a.default)((function(){var e=this;this.handleClickStat("share"),this.triggerEvent("share");var t=getCurrentPages(),a=t[t.length-1];this.completeTaskTimer=setTimeout((function(){(0,i.completeTaskClick)(a,10),clearTimeout(e.completeTaskTimer)}),3e3)}),300),handleCollect:(0,a.default)((function(){this.data.collectStatus||(this.handleClickStat("collect"),this.triggerEvent("collect"))}),300),handleLike:(0,a.default)((function(){this.data.likeStatus?this.data.dislike&&(this.handleClickStat("cancle-like"),this.triggerEvent("dislike")):(this.handleClickStat("like"),this.triggerEvent("like"))}),300),handleCar:(0,a.default)((function(){this.triggerEvent("car");var e=this.data,t=e.dataType,a=e.bizType,i=e.bizId,c=!1;[3,14,"帖子视频"].includes(t)&&(c=!0),getApp().AH_STAT.Event.stat("evt","click",{"true-car":"video_details_car_click","false-car":"article_details_car_click"}["".concat(c,"-car")],{bizType:a,bizId:i})}),300),handleComment:(0,a.default)((function(){this.handleClickStat("comment"),this.triggerEvent("comment",{relatedSeriesId:this.data.relatedSeriesId}),getApp().ah_stat().Event.stat("evt","click","auto_mini_overall_comment_post_click",{position:1})}),300),handleFixComment:(0,a.default)((function(){this.handleClickStat("comment"),this.triggerEvent("commentFix"),getApp().ah_stat().Event.stat("evt","click","auto_mini_overall_commentbutt_click")}),300),handleClickStat:(0,a.default)((function(e){var t=this.data,a=t.dataType,i=t.bizType,c=t.bizId,l=!1;[3,14].includes(a)&&(l=!0),getApp().AH_STAT.Event.stat("evt","click",{"true-like":"video_details_zan_click","true-cancle-like":"video_details_cancle_zan_click","true-collect":"video_details_collect_click","true-share":"video_details_share_click","true-forward":"video_details_forward_click","false-like":"article_details_zan_click","false-cancle-like":"article_details_cancle_zan_click","false-collect":"article_details_collect_click","false-share":"article_details_share_click","false-forward":"article_details_forward_click","false-comment":"article_details_comment_click"}["".concat(l,"-").concat(e)],{bizType:i,bizId:c,from:2,typeid:1})}),300),likeSuccess:function(){var e=this,t=Math.floor(Math.random()*n.length);this.setData({likeSuccessInfo:{icon:"https://s.autoimg.cn/quickapp/wx-pro/article-v2/emojis/".concat(t,".png?v=1"),text:n[t]}}),this.__likeSuccessTimer=setTimeout((function(){e.setData({likeSuccessInfo:null}),clearTimeout(e.__likeSuccessTimer)}),1200)},collectSuccess:function(){var e=this;this.setData({collectSuccessBox:!0}),this.__collectSuccessTimer=setTimeout((function(){e.setData({collectSuccessBox:!1}),clearTimeout(e.__collectSuccessTimer)}),1200)},subscribe:function(){var a=arguments,i=this;return t(e().mark((function t(){var c,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(c=!(a.length>0&&void 0!==a[0])||a[0],wx.getStorageSync("cachekey.userinfo")||!c){e.next=4;break}return e.abrupt("return");case 4:if(e.prev=4,(s=i.data.relatedSeriesId)&&0!=s){e.next=8;break}return e.abrupt("return");case 8:(0,l.subscribeProcess)(r,{cityId:0,seriesId:s,objectId:s}),e.next=13;break;case 11:e.prev=11,e.t0=e.catch(4);case 13:case"end":return e.stop()}}),t,null,[[4,11]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/interactive/fixed/index.js'});require("detailpackage/component/interactive/fixed/index.js");$gwx7_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_18 || [];
function gz$gwx7_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share_bg draw_canvas'])
Z([3,'background-image'])
Z([a,[3,'background-image: url('],[[2,'?:'],[[6],[[7],[3,'sharedata']],[3,'isVideo']],[[7],[3,'videoBg']],[[2,'?:'],[[6],[[7],[3,'sharedata']],[3,'isKoubei']],[[7],[3,'koubeiBg']],[[7],[3,'bgImg']]]],[3,');']])
Z([[2,'!'],[[6],[[7],[3,'sharedata']],[3,'img']]])
Z([[6],[[7],[3,'sharedata']],[3,'isVideo']])
Z([[6],[[7],[3,'sharedata']],[3,'seriesSpecName']])
Z([[6],[[7],[3,'sharedata']],[3,'driveKiloMeter']])
Z([[2,'!'],[[6],[[7],[3,'sharedata']],[3,'isVideo']]])
Z([[6],[[7],[3,'sharedata']],[3,'codeImg']])
Z([[7],[3,'shareSuccess']])
Z([[7],[3,'isSavePhotos']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_18=true;
var x=['./detailpackage/component/interactive/poster/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_18_1()
var tWE=_mz(z,'view',['class',0,'data-type',1,'style',1],[],e,s,gg)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,3,e,s,gg)){eXE.wxVkey=1
}
else{eXE.wxVkey=2
var oZE=_v()
_(eXE,oZE)
if(_oz(z,4,e,s,gg)){oZE.wxVkey=1
}
var x1E=_v()
_(eXE,x1E)
if(_oz(z,5,e,s,gg)){x1E.wxVkey=1
}
var o2E=_v()
_(eXE,o2E)
if(_oz(z,6,e,s,gg)){o2E.wxVkey=1
}
var f3E=_v()
_(eXE,f3E)
if(_oz(z,7,e,s,gg)){f3E.wxVkey=1
}
oZE.wxXCkey=1
x1E.wxXCkey=1
o2E.wxXCkey=1
f3E.wxXCkey=1
}
var bYE=_v()
_(tWE,bYE)
if(_oz(z,8,e,s,gg)){bYE.wxVkey=1
}
eXE.wxXCkey=1
bYE.wxXCkey=1
_(r,tWE)
var aVE=_v()
_(r,aVE)
if(_oz(z,9,e,s,gg)){aVE.wxVkey=1
var c4E=_v()
_(aVE,c4E)
if(_oz(z,10,e,s,gg)){c4E.wxVkey=1
}
c4E.wxXCkey=1
}
aVE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/interactive/poster/index.wxml'] = [$gwx7_XC_18, './detailpackage/component/interactive/poster/index.wxml'];else __wxAppCode__['detailpackage/component/interactive/poster/index.wxml'] = $gwx7_XC_18( './detailpackage/component/interactive/poster/index.wxml' );
	;__wxRoute = "detailpackage/component/interactive/poster/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/interactive/poster/index.js";define("detailpackage/component/interactive/poster/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=a(require("../../../../utils/poster/index")),e=a(require("../../../../service/user.js"));function a(t){return t&&t.__esModule?t:{default:t}}Component({properties:{showPoster:{type:Boolean,value:!1,observer:function(t){var e=this;t&&setTimeout((function(){e.drawImage()}),300)}},sharedata:{type:Object},codetext:{type:String,value:"进入汽车之家 阅读全文"},from:{type:String,value:""}},data:{shareImg:"",bgImg:"https://z.autoimg.cn/miniprogram_service/wxapp/posterpng/poster0.png",videoBg:"https://z.autoimg.cn/miniprogram_service/wxapp/posterpng/poster1.png",koubeiBg:"https://z.autoimg.cn/miniprogram_service/wxapp/posterpng/poster2.jpg",shareSuccess:!1,hadSaveAuth:!0,isSavePhotos:!1,tipUrl:"https://s.autoimg.cn/quickapp/wx-pro/article-v2/tip.png",myUserInfo:{avatar:"https://x.autoimg.cn/space/images/head_50X50.png",nickname:"汽车之家车友"}},lifetimes:{ready:function(){var t=this;wx.getSetting({success:function(e){e.authSetting["scope.writePhotosAlbum"]||(t.data.hadSaveAuth=!1)}});var a=e.default.getUser();a&&a.userid&&this.setData({myUserInfo:{avatar:a.headimage||"https://x.autoimg.cn/space/images/head_50X50.png",nickname:a.nickname}})}},pageLifetimes:{show:function(){try{var t=getCurrentPages();t[t.length-1].__poster=this}catch(t){console.warn(t)}}},methods:{handlePoster:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",a=this,s=this.data,i=s.shareImg,n=s.hadSaveAuth;e||!i?n?wx.getSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?(wx.showLoading({title:"海报生成中"}),a.drawImage()):a.handlePosterWXPI()}}):a.handlePosterWXPI():this.setData({shareSuccess:!0},(function(){t.triggerEvent("success")}))},drawImage:function(){if(this.data.shareImg)this.setData({shareSuccess:!0});else{var e=this,a=1418;"car"==this.data.pagetype&&0==this.data.sharedata.LoadSeriesPRCTypeStr.length&&(a=1034),this.data.sharedata.isVideo&&(a=1102),this.data.sharedata.isKoubei&&(a=1498),this.drawImage1=new t.default({obj:e,width:750,height:a,element:"canvas1",background:"#fff",progress:function(t){},finish:function(t){wx.hideLoading(),e.setData({shareImg:t,shareSuccess:!0},(function(){e.triggerEvent("success"),e.savaImage()}))},error:function(t){wx.hideLoading(),wx.showToast({title:"分享失败",icon:"none"})}});this.drawImage1.draw({list:[{type:"wxml",class:".share__canvas .draw_canvas",limit:".share__canvas",x:0,y:0}]})}},handlePosterWXPI:function(){var t=this,e=this,a=this.data.hadSaveAuth;wx.authorize({scope:"scope.writePhotosAlbum",success:function(e){wx.showLoading({title:"海报生成中"}),t.drawImage()},fail:function(t){a?e.data.hadSaveAuth=!1:wx.showModal({title:"温馨提示",content:"请开启保存相册的权限，开启后请重新生成海报",success:function(t){t.confirm&&wx.openSetting()}})}})},savaImage:function(){var t=this;wx.saveImageToPhotosAlbum({filePath:this.data.shareImg,success:function(e){t.setData({isSavePhotos:!0})}})},closeTap:function(){var t=this;this.setData({shareSuccess:!1},(function(){t.triggerEvent("close")}))}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/interactive/poster/index.js'});require("detailpackage/component/interactive/poster/index.js");$gwx7_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_19 || [];
function gz$gwx7_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'jiajiaComment']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_19=true;
var x=['./detailpackage/component/jia-comment/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_19_1()
var o6E=_v()
_(r,o6E)
if(_oz(z,0,e,s,gg)){o6E.wxVkey=1
}
o6E.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/jia-comment/index.wxml'] = [$gwx7_XC_19, './detailpackage/component/jia-comment/index.wxml'];else __wxAppCode__['detailpackage/component/jia-comment/index.wxml'] = $gwx7_XC_19( './detailpackage/component/jia-comment/index.wxml' );
	;__wxRoute = "detailpackage/component/jia-comment/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/jia-comment/index.js";define("detailpackage/component/jia-comment/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../requests/request.js"))&&t.__esModule?t:{default:t};Component({properties:{bizId:{type:String,value:0}},data:{jiajiaComment:""},methods:{},attached:function(){var t=this.data.bizId;if(t){var a=this;e.default.getArticleJiajia({data:{articleId:t}}).then((function(t){0==t.returncode&&t.result&&(t.result.jiajiaComment&&getApp().ah_stat().Event.stat("evt","show","comment_jiajiashuo_show"),a.setData({jiajiaComment:t.result.jiajiaComment}))}))}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/jia-comment/index.js'});require("detailpackage/component/jia-comment/index.js");$gwx7_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_20 || [];
function gz$gwx7_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_20=true;
var x=['./detailpackage/component/joint-creation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/joint-creation/index.wxml'] = [$gwx7_XC_20, './detailpackage/component/joint-creation/index.wxml'];else __wxAppCode__['detailpackage/component/joint-creation/index.wxml'] = $gwx7_XC_20( './detailpackage/component/joint-creation/index.wxml' );
	;__wxRoute = "detailpackage/component/joint-creation/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/joint-creation/index.js";define("detailpackage/component/joint-creation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var a=s(require("../../../utils/debounce.js")),n=s(require("../../../requests/request")),o=s(require("../../../service/user")),i=require("../../../service/follow.js");function s(e){return e&&e.__esModule?e:{default:e}}Component({properties:{jointList:{type:Array,value:[]},bizType:{type:Number,value:0},jointParams:{type:Object,value:{}}},data:{toPageAuthors:!1,currentUserId:0},pageLifetimes:{show:function(){var e=this.data,t=e.toPageAuthors,r=e.currentUserId;t&&0!==r&&(this.handleAuthorFollowStatus(r),this.data.toPageAuthors=!1,this.data.currentUserId=0)}},methods:{handleAuthor:(0,a.default)((function(e){var t=e.currentTarget.dataset.item,a=this.data,n=a.bizType,i=a.jointParams,s=0;1===n&&(s=1),3===n&&(s=10),[12,13,14,206].includes(n)&&(s=2);var u=o.default.getUser();if(!(u&&u.userid||0!=s))return getApp().AH_STAT.Event.stat("evt","click","auto_login_enter_click",{source:0}),void o.default.appLogin({statArgv:{source:0}});var c=getCurrentPages();if("tool-package/pages/editor/index"!==c[c.length-1].route){getApp().ah_stat().Event.stat("evt","click","article_detail_cooperator_avatarclick",r(r({},i),{},{author_type:2,coop_if:2})),this.data.toPageAuthors=!0,this.data.currentUserId=t.userId;var d=t.authorid||t.authorId;this.getEdit(d,t.userId)}}),300),getEdit:function(r,a){return t(e().mark((function t(){var o,i,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,o={_appid:"chejiahao",editor_typeids:"11,12"},e.next=4,n.default.getCmsEditorList({data:o});case 4:if(0===(i=e.sent).returncode){e.next=7;break}throw i;case 7:s=0,i.result.forEach((function(e,t){e.AutoHomeUserId==r&&(s=e.EditorId)})),wx.navigateTo({url:"/tool-package/pages/editor/index?authorid=".concat(s||0,"&memberid=").concat(a,"&isFromJoint=1")}),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(0),console.error(e.t0);case 15:case"end":return e.stop()}}),t,null,[[0,12]])})))()},handleFollow:(0,a.default)(function(){var a=t(e().mark((function t(a){var n,o,s,u,c,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.currentTarget.dataset.item,o=this.data,s=o.jointList,u=o.bizType,c=o.jointParams,e.next=4,(0,i.followAction)(1,n.userId,u);case 4:if(d=e.sent,getApp().ah_stat().Event.stat("evt","click","article_detail_cooperator_followclick",r(r({},c),{},{author_type:2,coop_if:2})),"toLogin"!=d){e.next=8;break}return e.abrupt("return");case 8:s.forEach((function(e){n.userId==e.userId&&(e.realtion=d?1:0)})),this.setData({jointList:s});case 10:case"end":return e.stop()}}),t,this)})));return function(e){return a.apply(this,arguments)}}(),300),handleAuthorFollowStatus:function(r){var a=this;return t(e().mark((function t(){var n,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r){e.next=2;break}return e.abrupt("return");case 2:return n=a.data.jointList,e.next=5,(0,i.followQueryStatus)(r);case 5:o=e.sent,n.forEach((function(e){r==e.userId&&(e.realtion=o?1:0)})),a.setData({jointList:n});case 8:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/joint-creation/index.js'});require("detailpackage/component/joint-creation/index.js");$gwx7_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_21 || [];
function gz$gwx7_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[6],[[7],[3,'videoList']],[3,'list']],[3,'length']],[1,1]])
Z([3,'bindscrolltolowe'])
Z([3,'scroll-view'])
Z([[7],[3,'autoCenter']])
Z([3,'true'])
Z([[6],[[7],[3,'videoList']],[3,'list']])
Z([3,'index'])
Z([3,'toVideoDetailsPage'])
Z([3,'scroll__view__item'])
Z([[6],[[7],[3,'item']],[3,'biz_id']])
Z([[6],[[7],[3,'item']],[3,'jumpUrl']])
Z([[2,'=='],[[6],[[7],[3,'memberInfo']],[3,'id']],[[6],[[7],[3,'item']],[3,'biz_id']]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_21=true;
var x=['./detailpackage/component/previous-videos/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_21_1()
var l9E=_v()
_(r,l9E)
if(_oz(z,0,e,s,gg)){l9E.wxVkey=1
var a0E=_mz(z,'scroll-view',['bindscrolltolower',1,'class',1,'scrollLeft',2,'scrollX',3],[],e,s,gg)
var tAF=_v()
_(a0E,tAF)
var eBF=function(oDF,bCF,xEF,gg){
var fGF=_mz(z,'view',['bindtap',7,'class',1,'data-id',2,'data-url',3],[],oDF,bCF,gg)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,11,oDF,bCF,gg)){cHF.wxVkey=1
}
cHF.wxXCkey=1
_(xEF,fGF)
return xEF
}
tAF.wxXCkey=2
_2z(z,5,eBF,e,s,gg,tAF,'item','index','index')
_(l9E,a0E)
}
l9E.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/previous-videos/index.wxml'] = [$gwx7_XC_21, './detailpackage/component/previous-videos/index.wxml'];else __wxAppCode__['detailpackage/component/previous-videos/index.wxml'] = $gwx7_XC_21( './detailpackage/component/previous-videos/index.wxml' );
	;__wxRoute = "detailpackage/component/previous-videos/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/previous-videos/index.js";define("detailpackage/component/previous-videos/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,i=require("../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=(e=require("../../../requests/request"))&&e.__esModule?e:{default:e},o=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var i=s(t);if(i&&i.has(e))return i.get(e);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var o=r?Object.getOwnPropertyDescriptor(e,n):null;o&&(o.get||o.set)?Object.defineProperty(a,n,o):a[n]=e[n]}a.default=e,i&&i.set(e,a);return a}(require("../../../utils/util"));function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,i=new WeakMap;return(s=function(e){return e?i:t})(e)}function c(e){return e.map((function(e){var t=e.publish_time.split(" ")[0].substring(5,10).replace("/","-"),i=(0==e.multi_images.length?[e.img_url]:e.multi_images).map((function(e){return e.replace("/autohomecar__","/200x0_0_autohomecar__")})),a=0!=e.vv,r=a?"/detailpackage/pages/chejiahao-video/index":"/detailpackage/pages/chejiahao-article/index";return{images:i,title:e.title,left_ext:e.author_name,right_ext:"".concat(d(e.pv),"浏览 ").concat(t),isvideo:a,videoposter:e.img_url.replace("/autohomecar__","/600x0_0_autohomecar__"),duration:o.secondToDate(e.duration),sortValue:e.__sort__value__,jumpUrl:"".concat(r,"?objectid=").concat(e.biz_id),biz_id:e.biz_id}}))}function u(e){return e.map((function(e){return{title:e.shorttitle,videoposter:e.mcoverimg.replace("/240x135_0_autohomecar__","/600x0_0_autohomecar__"),duration:o.secondToDate(e.duration),jumpUrl:"".concat("/detailpackage/pages/original-video/index","?objectid=").concat(e.id),biz_id:e.id,pageid:e.pageid}}))}function d(e){if(e<1e4)return e;var t=parseInt(e)/1e4;return t>=1&&(t=t.toFixed(1)+"万"),t}Component({properties:{memberInfo:Object,videoData:Object,bizType:{type:Number,value:0}},data:{initial:!0,vId:"",videoList:{list:[],pageSize:10,pageEnd:!1,empty:!1,loading:!1,searchAfter:"",infoType:3},originalVideoList:{pageSize:10,pageId:"",list:[],pageEnd:!1,loading:!1}},lifetimes:{attached:(t=r(a().mark((function e(){var t;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(3!==(t=this.data.bizType)){e.next=5;break}return e.next=4,this.getVideoInfo();case 4:this.getLeftDistance("#"+this.data.vId);case 5:if(14!==t){e.next=9;break}return e.next=8,this.getVideoChejiahaoList();case 8:this.getLeftDistance("#"+this.data.vId);case 9:case"end":return e.stop()}}),e,this)}))),function(){return t.apply(this,arguments)})},methods:{toPageAuthor:function(){var e=this.data,t=e.bizType,i=e.memberInfo,a=i.authorId,r=i.memberId,n=0;3===t&&(n=10),14===t&&(n=2),getApp().AH_STAT.Event.stat("evt","click","auto_mini_videodetail_history_all_click"),wx.navigateTo({url:"/tool-package/pages/editor/index?identitytype=".concat(n,"&authorid=").concat(a||0,"&memberid=").concat(r,"&type=previousVideo")})},toVideoDetailsPage:function(e){var t=e.currentTarget.dataset.url;wx.redirectTo({url:t}),getApp().AH_STAT.Event.stat("evt","click","auto_mini_videodetail_history_click")},getVideoChejiahaoList:function(e){var t=this;return r(a().mark((function e(){var r,o,s,u,d,l,p,f,g,h,m;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.data,o=r.memberInfo.memberId,s=r.videoList,u=s.pageSize,d=s.searchAfter,l=s.infoType,p=s.list,e.prev=1,f={_appid:"chejiahao",page_size:u,authorId:o,infoType:l,search_after:d},e.next=5,n.default.getAuthorChejiahaoList({data:f});case 5:0==(g=e.sent).returncode&&g.result&&g.result.items&&0!=g.result.items.length&&(h=c(g.result.items),m=h[h.length-1].sortValue.join(","),t.setData({"videoList.list":[].concat(i(p),i(h)),"videoList.searchAfter":m,vId:"video"+t.data.memberInfo.id})),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(1),console.log(e.t0);case 12:case"end":return e.stop()}}),e,null,[[1,9]])})))()},getVideoInfo:function(){var e=this;return r(a().mark((function t(){var r,o,s,c,d,l,p,f,g,h,m,v,_;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,o=r.videoList.list,s=r.originalVideoList,c=s.pageId,d=s.pageSize,l=s.loading,p=s.pageEnd,f=r.memberInfo.memberId,r.authorId,!l&&!p){t.next=3;break}return t.abrupt("return");case 3:return e.setData({"videoList.loading":!0}),t.prev=4,g={authorids:f,pageid:c,count:d},t.next=8,n.default.getOriginalVideo({data:g});case 8:0==(h=t.sent).returncode&&h.result.items&&0!=h.result.items.length&&(m=u(h.result.items),v=m[m.length-1].pageid,_=m.length<d,e.setData({"originalVideoList.pageId":v,"videoList.list":[].concat(i(o),i(m)),"videoList.pageEnd":_,vId:"video"+e.data.memberInfo.id})),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(4),console.log(t.t0);case 15:case"end":return t.stop()}}),t,null,[[4,12]])})))()},getLeftDistance:function(e){if(!(this.data.videoList.list.length<1)){var t=this;this.createSelectorQuery().select(e).boundingClientRect((function(e){e&&e.left&&t.setData({autoCenter:parseInt(e.left)-145})})).exec()}},bindscrolltolowe:function(){var e=this;return r(a().mark((function t(){var i;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(3!==(i=e.data.bizType)){t.next=4;break}return t.next=4,e.getVideoInfo();case 4:if(14!==i){t.next=7;break}return t.next=7,e.getVideoChejiahaoList();case 7:case"end":return t.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/previous-videos/index.js'});require("detailpackage/component/previous-videos/index.js");$gwx7_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_22 || [];
function gz$gwx7_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'orientSetting']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'bizType']],[1,5]],[[6],[[7],[3,'recommend']],[3,'length']]])
Z([[7],[3,'recommend']])
Z([3,'index'])
Z([3,'aIndex'])
Z([3,'aItem'])
Z([[7],[3,'sweetItems']])
Z(z[4])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[2,'-'],[[6],[[7],[3,'aItem']],[3,'SortNum']],[[7],[3,'aIndex']]],[1,1]]])
Z([[6],[[7],[3,'recommend']],[3,'length']])
Z([3,'box'])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[4])
Z(z[8])
Z([3,'sweetClick'])
Z([[7],[3,'aItem']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'appid']],[1,21]],[1,21],[1,4]])
Z([[7],[3,'item']])
Z([3,'redirect'])
Z([[2,'!'],[[7],[3,'showEnd']]])
Z([[2,'||'],[[7],[3,'setSlotShow']],[[2,'>'],[[6],[[7],[3,'recommend']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_22=true;
var x=['./detailpackage/component/recommend-about/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_22_1()
var oJF=_v()
_(r,oJF)
if(_oz(z,0,e,s,gg)){oJF.wxVkey=1
var oLF=_v()
_(oJF,oLF)
if(_oz(z,1,e,s,gg)){oLF.wxVkey=1
var lMF=_v()
_(oLF,lMF)
var aNF=function(ePF,tOF,bQF,gg){
var xSF=_v()
_(bQF,xSF)
var oTF=function(cVF,fUF,hWF,gg){
var cYF=_v()
_(hWF,cYF)
if(_oz(z,8,cVF,fUF,gg)){cYF.wxVkey=1
}
cYF.wxXCkey=1
return hWF
}
xSF.wxXCkey=2
_2z(z,6,oTF,ePF,tOF,gg,xSF,'aItem','aIndex','aIndex')
return bQF
}
lMF.wxXCkey=2
_2z(z,2,aNF,e,s,gg,lMF,'item','index','index')
}
else if(_oz(z,9,e,s,gg)){oLF.wxVkey=2
var oZF=_n('view')
_rz(z,oZF,'class',10,e,s,gg)
var a2F=_v()
_(oZF,a2F)
var t3F=function(b5F,e4F,o6F,gg){
var o8F=_v()
_(o6F,o8F)
var f9F=function(hAG,c0F,oBG,gg){
var oDG=_v()
_(oBG,oDG)
if(_oz(z,17,hAG,c0F,gg)){oDG.wxVkey=1
var lEG=_mz(z,'feed-card',['bind:sweet',18,'itemdata',1],[],hAG,c0F,gg)
_(oDG,lEG)
}
oDG.wxXCkey=1
oDG.wxXCkey=3
return oBG
}
o8F.wxXCkey=4
_2z(z,15,f9F,b5F,e4F,gg,o8F,'aItem','aIndex','aIndex')
var aFG=_mz(z,'list-card',['appid',20,'itemdata',1,'openType',2],[],b5F,e4F,gg)
_(o6F,aFG)
return o6F
}
a2F.wxXCkey=4
_2z(z,11,t3F,e,s,gg,a2F,'item','index','index')
var l1F=_v()
_(oZF,l1F)
if(_oz(z,23,e,s,gg)){l1F.wxVkey=1
}
l1F.wxXCkey=1
_(oLF,oZF)
}
else{oLF.wxVkey=3
}
oLF.wxXCkey=1
oLF.wxXCkey=3
}
var cKF=_v()
_(r,cKF)
if(_oz(z,24,e,s,gg)){cKF.wxVkey=1
var tGG=_n('slot')
_(cKF,tGG)
}
oJF.wxXCkey=1
oJF.wxXCkey=3
cKF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/recommend-about/index.wxml'] = [$gwx7_XC_22, './detailpackage/component/recommend-about/index.wxml'];else __wxAppCode__['detailpackage/component/recommend-about/index.wxml'] = $gwx7_XC_22( './detailpackage/component/recommend-about/index.wxml' );
	;__wxRoute = "detailpackage/component/recommend-about/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/recommend-about/index.js";define("detailpackage/component/recommend-about/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/toConsumableArray"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var a=l(require("../../../service/handleRecmData.js")),n=l(require("../../../requests/request.js")),o=l(require("../../../utils/debounce.js")),s=l(require("../../../service/user.js")),c=l(require("../../../utils/util.js")),u=require("../../../service/handleAdData.js"),d=require("../../../utils/ImageCommon.js");function l(e){return e&&e.__esModule?e:{default:e}}var m=[1,3,5,11,12,14],p={1:"90400039",3:"90400040",12:"90400038",14:"90400038"},h=function(e){var t=0;return[1,12].includes(e)&&(t=342),[3,14].includes(e)&&(t=346),[5].includes(e)&&(t=347),t},v={recm_id:"0501",pv_event_id:"",itemcount:0,user_id:0,refreshtype:3,itemlist:[]};Component({properties:{setSlotShow:{type:Boolean,value:!1},setNextHide:{type:Boolean,value:!1},provinceid:{type:Number,value:11e4},cityid:{type:Number,value:110100},bizId:{type:Number,value:0},bizType:{type:Number,value:1},isBusiness:{type:Boolean,value:!1},title:{type:String,value:""},seriesIds:{type:String,value:""},appid:{type:Number,value:""},orientSetting:{type:Boolean,value:!0}},data:{__pageHide:!1,__observeByClass:null,__sweetItems:[],sweetItems:[],liveData:null,showSize:5,showMoreNumber:6,showMoreTotal:21,showEnd:!1,recommend:[]},lifetimes:{attached:function(){var e=this.data.bizType;m.includes(e)?5===e?this.getClubAbout():11===e?this.getKoubeiAbout():this.getBaseData():console.log("非白名单内容类型，不展示相关推荐")},ready:function(){var e=getCurrentPages();v.pv_event_id=e[e.length-1].route},detached:function(){this.reportRecommendShow(),this.data.__observeByClass&&this.data.__observeByClass.disconnect()}},pageLifetimes:{hide:function(){this.reportRecommendShow()}},methods:{nextClick:(0,o.default)((function(){var e=this.data.recommend;if(e&&e.length>0){var t=Math.floor(Math.random()*e.length);wx.redirectTo({url:e[t].jumpUrl})}}),300),sweetClick:(0,o.default)((function(e){var t=e.detail;if(!t.title){var i=e.currentTarget.dataset.item;t=r({},i)}t.reportPoint&&getApp().ah_stat().Event.stat("evt","click",t.reportPoint,{objectid:this.data.bizId}),c.default.sweetJumpToNext(t)}),300),itemClick:(0,o.default)((function(e){var t=e.currentTarget.dataset.item;wx.navigateTo({url:t.jumpUrl})}),300),showMoreClick:function(){this.data.showEnd||(this.reportRecommendShow(),this.getBaseData(2))},getBaseData:function(){var o=arguments,c=this;return i(e().mark((function i(){var d,l,m,b,g,f,_,w,y,k,x,S,T,I,A,C,j,q,B,D;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(d=o.length>0&&void 0!==o[0]?o[0]:0,l=c.data,m=l.provinceid,b=l.cityid,g=l.bizId,f=l.bizType,_=l.title,w=l.showMoreTotal,y=l.showSize,k=l.showMoreNumber,x=l.isBusiness,S=c.data.recommend,g&&f){e.next=6;break}return console.log("bizId & bizType 缺一不可"),e.abrupt("return");case 6:if(x||S.length){e.next=19;break}if(e.prev=7,!(T=h(f))){e.next=14;break}return e.next=12,(0,u.getPlainSweetByManager)({clientType:T,provinceid:m,cityid:b});case 12:I=e.sent,c.setData({sweetItems:I.map((function(e){return r({title:e.SweetName,images:e.imglist},e)}))});case 14:e.next=19;break;case 16:e.prev=16,e.t0=e.catch(7),console.error(e.t0);case 19:return A=s.default.getUser()||null,C={data:{title:_,cityid:b,pid:p[f],objid:g,datatype:f,containtype:f,version:1,source:"miniapp",operation:0,userid:A?A.userid:"",uuid:getApp().globalData.openid||0,number:S.length?y:k}},3===f&&(C.data.containtype="010180020010092"),v.recm_id=C.data.pid,v.user_id=A?A.userid:"",v.refreshtype=0===d?1:1===d?5:2,e.prev=25,e.next=28,n.default.getHomeRecommendList(C);case 28:if(!(j=e.sent).returncode&&j.number){e.next=31;break}throw j;case 31:q=(0,a.default)(j,S.length),3!=f&&14!=f||q.map((function(e){e.selectType="recommend-about"})),getApp().AH_STAT.Event.stat("evt","click","recm_req_show",r(r({},v),{},{itemcount:q.length,itemlist:q.map((function(e){return e.__pvinfo}))})),B=[].concat(t(S),t(q)),D=B.length===w||q.length<y,c.setData({recommend:B,showEnd:D},(function(){d||getApp().AH_STAT.Event.stat("evt","show","auto_home_original_details_departmentcard_show"),setTimeout((function(){c.observeRecommendShow()}),600)})),e.next=44;break;case 39:e.prev=39,e.t1=e.catch(25),console.error(e.t1),getApp().AH_STAT.Event.stat("evt","click","recm_req_show",r(r({},v),{},{itemcount:0,itemlist:[]})),c.setData({showEnd:!0});case 44:case"end":return e.stop()}}),i,null,[[7,16],[25,39]])})))()},getClubAbout:function(){var t=this;return i(e().mark((function i(){var a,o,s,c,l,m,p,v,b,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=t.data,o=a.provinceid,s=a.cityid,c=a.recommend,l=a.bizType,m=[],c.length){e.next=16;break}if(e.prev=3,!(p=h(l))){e.next=11;break}return e.next=8,(0,u.getPlainSweetByManager)({clientType:p,provinceid:o,cityid:s});case 8:v=e.sent,m=v.map((function(e){return r({title:e.SweetName,images:e.imglist},e)})),t.setData({sweetItems:m});case 11:e.next=16;break;case 13:e.prev=13,e.t0=e.catch(3),console.error(e.t0);case 16:return e.prev=16,e.next=19,n.default.getClubRecommend({data:{_appid:"club",take:6,type:1}});case 19:if(!(b=e.sent).returncode){e.next=22;break}throw b;case 22:g=b.result.filter((function(e,t){return t+m.length<6})).map((function(e){return r(r({},e),{},{originalpic:d.ImageCommon.ConvartImage(e.originalpic,"314x0_q100_"),jumpUrl:"/detailpackage/pages/post-detail/index?objectid=".concat(e.topicid)})})),t.setData({recommend:g},(function(){setTimeout((function(){t.observeRecommendShow()}),600)})),e.next=29;break;case 26:e.prev=26,e.t1=e.catch(16),console.error(e.t1);case 29:case"end":return e.stop()}}),i,null,[[3,13],[16,26]])})))()},getKoubeiAbout:function(){var t=this;return i(e().mark((function i(){var a,o,s,c,u,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data,o=a.cityid,s=a.bizId,c=a.seriesIds,e.prev=1,e.next=4,n.default.getKoubeiRecommend({data:{_appid:"app",eid:s,seriesid:c,cityid:o,count:6}});case 4:if(!(u=e.sent).returncode){e.next=7;break}throw u;case 7:d=u.result.map((function(e){return getApp().AH_STAT.Event.stat("evt","show","auto_mini_relate_koubei_show",{seriesid:c,objectid:s}),r(r({},e),{},{jumpUrl:"/detailpackage/pages/koubei-detail/index?koubeiid=".concat(e.evaluationID),title:e.feelingSummary,images:e.multiImages,left_ext:"口碑 "+"".concat(e.commentsCount,"评论 ")+"".concat(e.visitCountString,"浏览"),right_ext:e.created,objid:e.evaluationID,clickEvent:"auto_mini_relate_koubei_click",clickExt:{objectid:e.evaluationID,seriesid:e.seriesId,specid:e.specId}})})),t.setData({recommend:d,showEnd:!0}),e.next=13;break;case 11:e.prev=11,e.t0=e.catch(1);case 13:case"end":return e.stop()}}),i,null,[[1,11]])})))()},observeRecommendShow:function(){var e=this;this.data.__observeByClass=this.createIntersectionObserver({thresholds:[0],observeAll:!0}),this.data.__observeByClass.relativeToViewport({bottom:-120}).observe(".observer__item",(function(t){var i=e.data.recommend,r=t.dataset,a=r.index,n=r.item;if(0!==t.intersectionRatio&&n.SweetId){if(e.data.__sweetItems.includes(n.SweetId))return;return e.data.__sweetItems.push(n.SweetId),void getApp().ah_stat().Event.stat("evt","show",n.ShowPoint,{objectid:e.data.bizId})}a&&!i[a].__isShowReport&&(v.itemlist.push(n.__pvinfo),v.itemcount=v.itemlist.length,e.data.recommend[a].__isShowReport=!0)}))},reportRecommendShow:function(){if(v.itemlist.length>0){getApp().ah_stat().Event.stat("evt","show","recm_sight_show",v);var e=setTimeout((function(){v.itemcount=0,v.itemlist=[],clearTimeout(e)}),300)}}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/recommend-about/index.js'});require("detailpackage/component/recommend-about/index.js");$gwx7_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_23 || [];
function gz$gwx7_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'relatedCarInfo']],[[6],[[7],[3,'relatedCarInfo']],[3,'id']]],[[6],[[7],[3,'relatedCarInfo']],[3,'canInquiry']]])
Z([3,'related__container'])
Z([3,'inquiry__options'])
Z([3,'inquiry__option__phone'])
Z([[7],[3,'isShowCode']])
Z([[6],[[7],[3,'submitPhone']],[3,'length']])
Z([[2,'!'],[[7],[3,'isShowPhone']]])
Z([1,true])
Z([[7],[3,'noPhoneInitStatus']])
Z([3,'selectDealer'])
Z([3,'inquiry__tipbox'])
Z([[6],[[7],[3,'dealerIds']],[3,'length']])
Z([3,'onCheckCode'])
Z([3,'onChangeCode'])
Z([3,'checkCodeId'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_23=true;
var x=['./detailpackage/component/relevant-car/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_23_1()
var bIG=_v()
_(r,bIG)
if(_oz(z,0,e,s,gg)){bIG.wxVkey=1
var oJG=_n('view')
_rz(z,oJG,'class',1,e,s,gg)
var xKG=_n('view')
_rz(z,xKG,'class',2,e,s,gg)
var oLG=_n('view')
_rz(z,oLG,'class',3,e,s,gg)
var fMG=_v()
_(oLG,fMG)
if(_oz(z,4,e,s,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(oLG,cNG)
if(_oz(z,5,e,s,gg)){cNG.wxVkey=1
var oPG=_mz(z,'safe-icon',['isEncryp',6,'isText',1],[],e,s,gg)
_(cNG,oPG)
}
var hOG=_v()
_(oLG,hOG)
if(_oz(z,8,e,s,gg)){hOG.wxVkey=1
}
fMG.wxXCkey=1
cNG.wxXCkey=1
cNG.wxXCkey=3
hOG.wxXCkey=1
_(xKG,oLG)
var cQG=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var oRG=_v()
_(cQG,oRG)
if(_oz(z,11,e,s,gg)){oRG.wxVkey=1
}
oRG.wxXCkey=1
_(xKG,cQG)
_(oJG,xKG)
var lSG=_mz(z,'check-code',['bind:code',12,'bind:show',1,'id',2],[],e,s,gg)
_(oJG,lSG)
_(bIG,oJG)
}
bIG.wxXCkey=1
bIG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/relevant-car/index.wxml'] = [$gwx7_XC_23, './detailpackage/component/relevant-car/index.wxml'];else __wxAppCode__['detailpackage/component/relevant-car/index.wxml'] = $gwx7_XC_23( './detailpackage/component/relevant-car/index.wxml' );
	;__wxRoute = "detailpackage/component/relevant-car/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/relevant-car/index.js";define("detailpackage/component/relevant-car/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/typeof"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=v(require("../../../utils/util.js")),s=v(require("../../../utils/cache/cacheutil.js")),c=v(require("../../../requests/request.js")),u=v(require("../../../utils/debounce.js")),o=v(require("../../../service/user.js")),d=require("../../../utils/verify"),l=(v(require("../../../config.js")),v(require("../../../service/getWxPhone"))),h=require("../../../service/getOrderCity"),p=v(require("../../../service/location.js")),f=require("../../../service/subscribe.js"),y=require("../../../utils/ImageCommon");function v(e){return e&&e.__esModule?e:{default:e}}var g,m="xs_wxapp_9999999999_WZXQYXDJ_0000_2nVCib0Z",k=[],x=[{type:38,tempId:"A2LCaE6C5aSB-sZCxhWd5jh0SSmQE0NNpIEQSz-xJhA"},{type:39,tempId:"1tJQRyrozia8QjoKw-G47OA-asHow4hhQFmSny02io0"}];function b(e){wx.showToast({icon:"none",title:e})}Component({properties:{cityid:{type:Number,value:110100,observer:function(e,t){0===e&&console.error("！！！<relevant-car />：cityid不能为空")}},bizId:{type:Number,value:0},cityname:{type:String,value:"北京"},seriesIds:{type:String,value:"",observer:"getHotSpecInfo"},seriesInfo:{type:Object,value:null},otherRelevantId:String,showPrivacyPopup:{type:Boolean,value:!1}},data:{carPageUrl:[{key:"config",name:"参数配置",url:"/view/series/config?seriesid="},{key:"picture",name:"实拍图片",url:"/car-package/pages/pic/list/index?seriesid="},{key:"information",name:"精选资讯",url:"/car-package/pages/series/index?current=article&seriesid="},{key:"series",name:"车型列表",url:"/car-package/pages/series/index?seriesid="}],relatedCarInfo:{},isCodeBoxShow:!1,isShowCode:!0,isReadPolicyChecked:!1,isShowPhone:!1,submitName:"客户",submitPhone:"",hiddenPhone:"",relatedSeriesIdList:[],currentInquiry:0,disablePhoneInput:!1,koubeiLinkid:"",dealerIds:[]},lifetimes:{attached:(g=n(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:"relevantSeries"===this.data.otherRelevantId&&(m="4|127|1447|15776|205671|304818"),"koubeirelevantSeries"===this.data.otherRelevantId&&this.setData({koubeiLinkid:"4|30|312|21328|205781|304985"}),"koubeiInquiryPop"===this.data.otherRelevantId&&this.setData({koubeiLinkid:"4|30|312|21328|205782|304985"});case 3:case"end":return e.stop()}}),e,this)}))),function(){return g.apply(this,arguments)}),detached:function(){k=[]}},pageLifetimes:{show:function(){var e=this,t=getCurrentPages(),i=t[t.length-1],s=i.data,c=s.selcity,u=s.selectDealerIds,o=s.selectDealerType,d=this.data.cityid;if(c){if(c.id===d)return void this.getOrderCityFn();this.setData({cityid:c.id,cityname:c.name},n(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i.data.selcity="",t.next=3,e.getDealers();case 3:return t.next=5,e.getHotSpecBySeriesId(e.data.relatedCarInfo.id);case 5:case"end":return t.stop()}}),t)}))))}"relevant"==o&&u&&"object"===r(u)&&u.length>0&&(this.setData({dealerIds:u}),i.data.selectDealerIds=[])}},methods:{getHotSpecInfo:function(e){var t=this;return n(a().mark((function r(){return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e){r.next=2;break}return r.abrupt("return");case 2:return 0===t.data.currentInquiry&&t.setData({relatedSeriesIdList:e.split(",").splice(0,3)}),r.next=5,t.getHotSpecBySeriesId(t.data.relatedSeriesIdList[t.data.currentInquiry]);case 5:return r.next=7,t.getSwitchDefaultStatus();case 7:return r.next=9,t.getDefaultBaseData();case 9:case"end":return r.stop()}}),r)})))()},getHotSpecBySeriesId:function(e){var r=this;return n(a().mark((function n(){var i,s,u,o,d,l;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=r.data.cityid,a.prev=1,a.next=4,c.default.getAttentionBySeries({data:{seriesId:e}});case 4:if(!(s=a.sent).returncode&&s.result){a.next=7;break}throw s;case 7:if(!(s.result&&0===s.returncode&&[20,30].includes(s.result.state)||10===s.result.state&&0!==s.result.maxprice&&0!==s.result.minprice)){a.next=22;break}return a.next=10,c.default.getSeriesInfoById({data:{seriesid:e,cityid:i}});case 10:if(!(u=a.sent).returncode){a.next=13;break}throw u;case 13:if(o=u.result,0===u.returncode&&o){a.next=16;break}throw u;case 16:m=r.data.koubeiLinkid?r.data.koubeiLinkid:m,d=t(t({},o),{},{LINKID:m,specid:s.result.id,canInquiry:[20,30].includes(o.state)||10===o.state&&s.result.maxprice&&s.result.minprice,transparentphone:y.ImageCommon.ConvartImage(o.transparentphone,"144x0_q100_c42_")+".png"}),r.data.relatedCarInfo=d,r.setData({relatedCarInfo:d},(function(){var e=getCurrentPages(),t=e[e.length-1];if(!t.data.detailLookItem){var r=t.selectComponent("#interactiveFixed");r?(r.handleCarDisplay(d.canInquiry,d.transparentphone),t.setData({detailLookItem:d}),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:m,seriesid:d.id,specid:d.specid})):console.error("未获取到互动组件实例")}})),a.next=23;break;case 22:throw s;case 23:a.next=30;break;case 25:a.prev=25,a.t0=a.catch(1),console.error(a.t0,"----根据车系获取热门车型"),l={},r.setData({relatedCarInfo:l});case 30:case"end":return a.stop()}}),n,null,[[1,25]])})))()},getDefaultBaseData:function(){var e=arguments,t=this;return n(a().mark((function r(){var c,u;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return e.length>0&&void 0!==e[0]&&e[0],r.prev=1,r.next=4,s.default.get(s.default.InquPhone);case 4:c=r.sent,t.setData({submitPhone:c,checkIcsEnd:!0,hiddenPhone:i.default.hideMiddle(c),isShowPhone:!1,noPhoneInitStatus:!1}),r.next=22;break;case 8:return r.prev=8,r.t0=r.catch(1),l.default.init(),r.prev=11,r.next=14,s.default.get(s.default.USERPHONE);case 14:u=r.sent,t.setData({submitPhone:u,checkIcsEnd:!0,hiddenPhone:i.default.hideMiddle(u),isShowPhone:!1,noPhoneInitStatus:!1}),r.next=22;break;case 18:r.prev=18,r.t1=r.catch(11),t.setData({isShowPhone:!0,noPhoneInitStatus:!0}),getApp().AH_STAT.Event.stat("evt","show","auto_login_enter_window_show",{source:3});case 22:if(t.data.cityid){r.next=26;break}p.default.getArea().then(function(){var e=n(a().mark((function e(r){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.setData({cityid:r.cityid,cityname:r.cityname}),e.next=3,t.getOrderCityFn();case 3:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}()),r.next=29;break;case 26:return t.setData({cityid:t.data.cityid,cityname:t.data.cityname}),r.next=29,t.getOrderCityFn();case 29:case"end":return r.stop()}}),r,null,[[1,8],[11,18]])})))()},getOrderCityFn:function(){var e=this;return n(a().mark((function t(){var r,n,i,s,c;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,n=r.submitPhone,i=r.cityid,s=r.dealerIds,t.next=3,(0,h.onGetOrderCity)({submitPhone:n,cityid:i});case 3:if(c=t.sent){t.next=7;break}return e.getDealers(),t.abrupt("return");case 7:e.data.cityid=c.cityid,e.data.cityname=c.cityname,e.setData({cityid:c.cityid,cityname:c.cityname},(function(){i==c.cityid&&0!=s.length||e.getDealers()}));case 10:case"end":return t.stop()}}),t)})))()},selectDealer:(0,u.default)((function(){var e=this.data,t=e.relatedCarInfo,r=t.id,a=t.specid,n=e.cityid,s=e.dealerIds;if(s.length){var c=getCurrentPages();c[c.length-1].data.selectDealerType="relevant";var u=i.default.setQueryParam({seriesid:r,specid:a,cityid:n,dealerIds:s.join(",")});wx.navigateTo({url:"/publicPackage/pages/selectDealer/index".concat(u)})}}),200),saveRelevantSeries:function(e){var t=this,r=this.data,i=r.currentInquiry,s=r.relatedSeriesIdList;r.otherRelevantId;k.includes(e)||(k.push(e),this.setData({currentInquiry:i+1,noPhoneInitStatus:!1},n(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getHotSpecInfo(s[t.data.currentInquiry]);case 2:case"end":return e.stop()}}),e)})))))},cinSubmitInfo:function(t){var r=this;this.changeInquiryPop();var a=t.currentTarget.dataset.value,n=t.detail.value,s=n.trim();this.setData(e({},a,s)),"submitPhone"===a&&((0,d.clearCountDown)(this),this.setData({hiddenPhone:i.default.hideMiddle(n.trim())},(function(){11===s.length&&r.getOrderCityFn()})))},focusClick:function(e){this.setData({phoneFocus:!0}),this.changeInquiryPop(),"submitPhone"!==e.currentTarget.dataset.value||this.data.isShowPhone||this.setData({isShowPhone:!0})},blurClick:function(e){this.setData({phoneFocus:!1}),this.changeInquiryPop();var t=e.currentTarget.dataset.value,r=e.detail.value;"submitPhone"===t&&11===r.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1})},clearSubmitInfo:function(t){this.changeInquiryPop();var r=t.currentTarget.dataset.value;this.setData(e({},r,"")),"submitPhone"===r&&((0,d.clearCountDown)(this),this.setData({hiddenPhone:"",isShowPhone:!0}))},getSwitchDefaultStatus:function(){var e=this;return n(a().mark((function t(){var r,n,i;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isReadPolicyChecked){t.next=3;break}return console.log("默认已勾选了, 减少请求次数"),t.abrupt("return");case 3:return r=e.data.relatedCarInfo,n=0,r&&r.id&&(n=r.id),t.prev=6,t.next=9,(0,d.getPrivacyConfig)(n);case 9:i=t.sent,e.setData({isReadPolicyChecked:i}),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(6),console.error(t.t0);case 16:case"end":return t.stop()}}),t,null,[[6,13]])})))()},selectCity:(0,u.default)((function(){wx.navigateTo({url:"/view/city/index"})}),200),yinsiTap:(0,u.default)((function(){this.changeInquiryPop(),wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://zt.autohome.com.cn/ics/static/license/clue-protect.html?cache_ttl=600"))})})),shengmingTap:(0,u.default)((function(){this.changeInquiryPop(),wx.navigateTo({url:"/view/series/inquiry/protection-statement"})})),checkSwitchTap:(0,u.default)((function(){this.changeInquiryPop(),this.setData({isReadPolicyChecked:!this.data.isReadPolicyChecked})})),isNeedCheckPhone:function(){var e=arguments,t=this;return n(a().mark((function r(){var n,i,s,c,u,l,h,p,f,y;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=e.length>0&&void 0!==e[0]&&e[0],i=t.data,s=i.relatedCarInfo,c=s.id,u=s.specid,l=i.cityid,h=i.submitName,p=i.submitPhone,f=!0,y=!0,r.prev=4,r.next=7,(0,d.smsIcsCode)({source:"smallapp",memberId:o.default.getUser()?o.default.getUser().userid:0,seriesList:"".concat(c),specList:"".concat(u),userName:h,phone:p,cid:l});case 7:y=r.sent,n&&!y&&t.submitClick({detail:{checkIcsEnd:!0}}),f=y,r.next=15;break;case 12:r.prev=12,r.t0=r.catch(4),console.error("校验",r.t0);case 15:return r.abrupt("return",f);case 16:case"end":return r.stop()}}),r,null,[[4,12]])})))()},handJumpToPage:function(e){this.changeInquiryPop();var t=e.currentTarget.dataset.item;getApp().AH_STAT.Event.stat("evt","click","series_page_enter_click",{key:t.key}),wx.navigateTo({url:t.url+this.data.relatedCarInfo.id})},getPhoneNumberClick:function(e){this.changeInquiryPop(),e.detail.iv&&this.getPhoneNumberAsync(e)},getPhoneNumberAsync:function(e){var t=this;return n(a().mark((function r(){var s;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=3,l.default.getMobileNumber({data:{iv:e.detail.iv,encryptedData:e.detail.encryptedData}});case 3:s=r.sent,t.setData({submitPhone:s,hiddenPhone:i.default.hideMiddle(s),isShowPhone:!1,noPhoneInitStatus:!1},n(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getOrderCityFn();case 2:return e.next=4,t.isNeedCheckPhone();case 4:if(!e.sent){e.next=9;break}throw t.selectComponent("#checkCodeId").showClick(s),"需要校验手机号";case 9:t.submitClick({detail:{checkIcsEnd:!0}});case 10:case"end":return e.stop()}}),e)})))),r.next=10;break;case 7:r.prev=7,r.t0=r.catch(0),console.error(r.t0);case 10:case"end":return r.stop()}}),r,null,[[0,7]])})))()},onCheckCode:(0,u.default)((function(){try{this.submitClick({detail:{checkIcsEnd:!0}})}catch(e){console.error(e)}}),300),changeInquiryPop:function(e){var t=getCurrentPages(),r=t[t.length-1].selectComponent("#detailInquiry");r&&"close"!==e?r.setData({isClick:!0}):r&&r.setData({show:!1})},submitClick:(0,u.default)(function(){var e=n(a().mark((function e(r){var n,c,u,d,l,h,p,f,y,v,g,k,x,I,w,P,C,D,_=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=r.detail.checkIcsEnd,this.setData({phoneFocus:!1}),this.changeInquiryPop(),this.manualHideKeyboard(),c=this.data,u=c.isReadPolicyChecked,d=c.relatedCarInfo,l=d.id,h=d.specid,p=c.dealerid,f=c.cityid,y=c.submitName,v=c.submitPhone,g=c.keyExt1,c.dealeridItems,k=c.koubeiLinkid,x=c.dealerIds,getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{seriesid:l,specid:h,linkid:k||m}),!(I=i.default.regExpPhone(v))){e.next=10;break}return b(I),e.abrupt("return");case 10:if(u){e.next=13;break}return this.data.showPrivacyPopup?getApp().privacyPopup((function(){_.setData({isReadPolicyChecked:!0}),_.submitClick(r)})):b("请勾选《汽车之家隐私政策-询价功能》"),e.abrupt("return");case 13:if(n){e.next=30;break}return wx.showLoading({title:"加载中"}),e.next=17,this.isNeedCheckPhone();case 17:if(!e.sent){e.next=29;break}return e.prev=19,wx.hideLoading(),this.selectComponent("#checkCodeId").showClick(v),e.abrupt("return");case 26:e.prev=26,e.t0=e.catch(19),wx.hideLoading();case 29:wx.hideLoading();case 30:this.subscribe(),s.default.put(s.default.InquName,y,-1),s.default.put(s.default.InquPhone,v,-1),w=getApp().inquiryKeyExt4(),P=getApp().inquiryKeyExt7(),C={seriesid:l,specid:h,cityid:f,linkid:k||m,keyext:P,keyExt4:w,userName:y,phoneNum:i.default.encode64(v),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:o.default.getUser()?o.default.getUser().userid:0,type:getApp().globalData.isQB?0:1,checkzh:0},(D=getApp().inquiryPhoneEncrypted(v))&&(C.mobilePhoneEncrypted=D),g&&(C.keyExt1=g,C.keyReleaseId=376),C.dealerId=p||x.join(",");try{["xs_wxapp_9999999999_CXDBXJAN_0000_S7Cptibh","xs_wxapp_9999999999_CXZHPXXJAN_0000_YqYnmVYs","xs_wxapp_9999999999_CXZHPXXJAN_0000_YqYnmVYs"].includes(C.linkid)&&(C.keyext=getApp().inquiryKeyExt7(t(t({},JSON.parse(C.keyext)),{},{auto_open_from:"autohome_spec"}))),["xs_wxapp_9999999999_WXXCXZHSSJGYCXKPXJAN_0000_SL2VlVCg","xs_wxapp_9999999999_CXTPJHYCCJJ_0000_NnhOoIqh"].includes(C.linkid)&&(C.keyext=getApp().inquiryKeyExt7(t(t({},JSON.parse(C.keyext)),{},{auto_open_from:"autohome_series"}))),["xs_wxapp_9999999999_WZXQYXDJ_0000_2nVCib0Z"].includes(C.linkid)&&(C.keyext=getApp().inquiryKeyExt7(t(t({},JSON.parse(C.keyext)),{},{auto_open_from:"autohome_news_detail"})))}catch(e){}this.submitFunc(C);case 42:case"end":return e.stop()}}),e,this,[[19,26]])})));return function(t){return e.apply(this,arguments)}}(),300),submitFunc:function(e){var t=this;return n(a().mark((function r(){var n;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=3,c.default.selinquiryBySpecId({data:e});case 3:if(0!==(n=r.sent).returncode){r.next=11;break}return r.next=7,t.submitNewCarInquiryDealer(e.dealerId);case 7:return wx.showToast({title:"询价成功",icon:"none",mask:!1}),t.changeInquiryPop("close"),t.saveRelevantSeries(e.seriesid),r.abrupt("return");case 11:throw n;case 14:r.prev=14,r.t0=r.catch(0),wx.showToast({title:"询价失败",icon:"none",mask:!1}),console.error("线索上报",r.t0);case 18:return r.prev=18,(0,d.clearCountDown)(t),r.finish(18);case 21:case"end":return r.stop()}}),r,null,[[0,14,18,21]])})))()},submitNewCarInquiryDealer:function(e){var t=this;return n(a().mark((function r(){var n,i,s;return a().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=t.data.relatedCarInfo.specid,i={data:{specId:n,dealerIds:e,openId:getApp().globalData.openid}},r.prev=2,r.next=5,c.default.newCarInquiryDealer(i);case 5:s=r.sent,console.log("经销商提交",s),r.next=12;break;case 9:r.prev=9,r.t0=r.catch(2),console.log(r.t0);case 12:case"end":return r.stop()}}),r,null,[[2,9]])})))()},getDealers:function(){var e=this;return n(a().mark((function t(){var r,n,i,s,u,o,d,l,h;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.data.dealerIds=[],e.setData({dealerIds:[]}),r=e.data,n=r.relatedCarInfo,i=n.id,s=n.specid,u=r.cityid,i||s){t.next=5;break}return t.abrupt("return");case 5:return t.prev=5,o={data:{seriesIds:i,specIds:s,cityId:u,appKey:"leads",type:"ctrl",complement:1,sortType:0}},t.next=9,c.default.getDealerListFromCluePlatform(o);case 9:if(1!==(d=t.sent).status||!d.data){t.next=18;break}if(0!==(l=(l=d.data.dealerList)||[]).length){t.next=15;break}throw d;case 15:return h=l.filter((function(e,t){return t<3})).map((function(e){return e.id})),e.setData({dealerIds:h}),t.abrupt("return");case 18:throw d;case 21:t.prev=21,t.t0=t.catch(5),e.setData({dealerIds:[]}),console.error("获取经销商信息",t.t0);case 25:case"end":return t.stop()}}),t,null,[[5,21]])})))()},manualHideKeyboard:function(){this.setData({phoneFocus:!1},(function(){wx.hideKeyboard()}))},subscribe:function(){var e=this;return n(a().mark((function t(){var r,n,i;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,r=e.data,n=r.relatedCarInfo.id,i=r.cityid,n&&0!=n){t.next=4;break}return t.abrupt("return");case 4:(0,f.subscribeProcess)(x,{cityId:i,seriesId:n,objectId:n}),t.next=9;break;case 7:t.prev=7,t.t0=t.catch(0);case 9:case"end":return t.stop()}}),t,null,[[0,7]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/relevant-car/index.js'});require("detailpackage/component/relevant-car/index.js");$gwx7_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_24 || [];
function gz$gwx7_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'questionmark'])
Z([[7],[3,'isText']])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_24=true;
var x=['./detailpackage/component/relevant-car/safe-icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_24_1()
var tUG=_n('view')
_rz(z,tUG,'class',0,e,s,gg)
var eVG=_v()
_(tUG,eVG)
if(_oz(z,1,e,s,gg)){eVG.wxVkey=1
}
else{eVG.wxVkey=2
var bWG=_v()
_(eVG,bWG)
if(_oz(z,2,e,s,gg)){bWG.wxVkey=1
}
bWG.wxXCkey=1
}
eVG.wxXCkey=1
_(r,tUG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/relevant-car/safe-icon/index.wxml'] = [$gwx7_XC_24, './detailpackage/component/relevant-car/safe-icon/index.wxml'];else __wxAppCode__['detailpackage/component/relevant-car/safe-icon/index.wxml'] = $gwx7_XC_24( './detailpackage/component/relevant-car/safe-icon/index.wxml' );
	;__wxRoute = "detailpackage/component/relevant-car/safe-icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/relevant-car/safe-icon/index.js";define("detailpackage/component/relevant-car/safe-icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isEncryp:{type:Boolean,value:!1},tipTxt:{type:String,value:"手机号已加密处理"},isText:{type:Boolean,value:!1}},data:{show:!1},methods:{handleTipClick:function(){this.setData({show:!this.data.show})}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/relevant-car/safe-icon/index.js'});require("detailpackage/component/relevant-car/safe-icon/index.js");$gwx7_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_25 || [];
function gz$gwx7_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_25=true;
var x=['./detailpackage/component/relevant-series/relevant-series.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_25_1()
var xYG=_n('slot')
_(r,xYG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/relevant-series/relevant-series.wxml'] = [$gwx7_XC_25, './detailpackage/component/relevant-series/relevant-series.wxml'];else __wxAppCode__['detailpackage/component/relevant-series/relevant-series.wxml'] = $gwx7_XC_25( './detailpackage/component/relevant-series/relevant-series.wxml' );
	;__wxRoute = "detailpackage/component/relevant-series/relevant-series";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/relevant-series/relevant-series.js";define("detailpackage/component/relevant-series/relevant-series.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{itemCanInquiry:{type:Boolean,value:!0}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/relevant-series/relevant-series.js'});require("detailpackage/component/relevant-series/relevant-series.js");$gwx7_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_26 || [];
function gz$gwx7_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'detail-box'])
Z([[6],[[7],[3,'itemdata']],[3,'locationInfo']])
Z([[6],[[7],[3,'itemdata']],[3,'seriesTopic']])
Z([[2,'>'],[[6],[[6],[[7],[3,'itemdata']],[3,'tagList']],[3,'length']],[1,0]])
Z([[7],[3,'contentShow']])
Z([[7],[3,'switchShow']])
Z([[2,'&&'],[[7],[3,'seriesId']],[[7],[3,'seriesShow']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'seriesShow']],[[6],[[7],[3,'itemdata']],[3,'forwardInfo']]],[[6],[[6],[[7],[3,'itemdata']],[3,'forwardInfo']],[3,'imageUrl']]])
Z([3,'68'])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'forwardInfo']],[3,'imageUrl']])
Z([3,'interactivePoster'])
Z([[7],[3,'shareData']])
Z([[7],[3,'showPoster']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_26=true;
var x=['./detailpackage/component/travel-mask/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_26_1()
var c2G=_n('view')
_rz(z,c2G,'class',0,e,s,gg)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,1,e,s,gg)){h3G.wxVkey=1
}
var o4G=_v()
_(c2G,o4G)
if(_oz(z,2,e,s,gg)){o4G.wxVkey=1
}
var c5G=_v()
_(c2G,c5G)
if(_oz(z,3,e,s,gg)){c5G.wxVkey=1
}
var o6G=_v()
_(c2G,o6G)
if(_oz(z,4,e,s,gg)){o6G.wxVkey=1
}
var l7G=_v()
_(c2G,l7G)
if(_oz(z,5,e,s,gg)){l7G.wxVkey=1
}
var a8G=_v()
_(c2G,a8G)
if(_oz(z,6,e,s,gg)){a8G.wxVkey=1
}
h3G.wxXCkey=1
o4G.wxXCkey=1
c5G.wxXCkey=1
o6G.wxXCkey=1
l7G.wxXCkey=1
a8G.wxXCkey=1
_(r,c2G)
var f1G=_v()
_(r,f1G)
if(_oz(z,7,e,s,gg)){f1G.wxVkey=1
var t9G=_mz(z,'interactive-forward',['bizType',8,'cover',1],[],e,s,gg)
_(f1G,t9G)
}
var e0G=_mz(z,'interactive-poster',['id',10,'sharedata',1,'showPoster',2],[],e,s,gg)
_(r,e0G)
f1G.wxXCkey=1
f1G.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/travel-mask/index.wxml'] = [$gwx7_XC_26, './detailpackage/component/travel-mask/index.wxml'];else __wxAppCode__['detailpackage/component/travel-mask/index.wxml'] = $gwx7_XC_26( './detailpackage/component/travel-mask/index.wxml' );
	;__wxRoute = "detailpackage/component/travel-mask/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/travel-mask/index.js";define("detailpackage/component/travel-mask/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=n(require("../../../service/user.js")),s=n(require("../../../utils/debounce.js")),a=n(require("../../../requests/request.js")),r=n(require("../../../service/collect.js"));function n(e){return e&&e.__esModule?e:{default:e}}var o=getApp().globalData,c=(o.openid,o.windowWidth),u="xs_wxapp_9999999999_WXQCZJXCXXSPXQYXDJ_0000_J3m5BWcN",l={};Component({properties:{itemdata:{type:Object,observer:"itemDataChange"},seriesShow:{type:Boolean,value:!1,observer:"seriesShowChange"}},data:{isLike:!1,likeCount:0,isCollect:!1,seriesId:0,contentShow:!1,switchShow:!1,switchStatus:!1,seriesInfo:"",seriesCardTranslateY:200,showPoster:!1,shareData:""},lifetimes:{created:function(){var e=this;setTimeout((function(){e.baseDataInit()}),500)}},methods:{baseDataInit:function(){var e=this,t=this.data.itemdata;this.setData({isLike:t.isLike||l[t.storyId]||!1,likeCount:l[t.storyId]||t.likeCount,seriesId:t.seriesId||0},(function(){r.default.selectList({sendFrom:"traveler",typeid:20,objid:t.storyId}).then((function(t){e.setData({isCollect:t})})),e.isSwitchShow()}))},itemDataChange:function(e){e&&e.seriesId&&this.getSeriesInfo()},seriesShowChange:function(e){var t=this;this.__getSeriesTimer&&clearTimeout(this.__getSeriesTimer),this.__seriesCardOutTimer&&clearTimeout(this.__seriesCardOutTimer),e&&this.setData({seriesCardTranslateY:200},(function(){t.getSeriesInfo()}))},getSeriesInfo:function(){var e=this,t=this.data,i=t.itemdata.seriesId,s=t.seriesShow;i&&s&&(clearTimeout(this.__getSeriesTimer),this.__getSeriesTimer=setTimeout((function(){e.__getInfo()}),2e3))},__getInfo:function(){var i=this;return t(e().mark((function t(){var s,r,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=i.data.itemdata.seriesId){e.next=3;break}return e.abrupt("return");case 3:return e.prev=3,e.next=6,a.default.getSeriesInfoById({data:{seriesid:s}});case 6:if(0!=(r=e.sent).returncode){e.next=16;break}if(!(n=r.result)||20!=n.state&&30!=n.state&&(10!=n.state||"暂无报价"==n.price)){e.next=13;break}i.setData({seriesInfo:n,seriesCardTranslateY:0},(function(){getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:u,seriesid:n.id}),i.__seriesCardOutTimer=setTimeout((function(){i.setData({seriesCardTranslateY:200})}),1e4)})),e.next=14;break;case 13:throw r;case 14:e.next=17;break;case 16:throw r;case 17:e.next=22;break;case 19:e.prev=19,e.t0=e.catch(3),console.log(e.t0);case 22:case"end":return e.stop()}}),t,null,[[3,19]])})))()},isSwitchShow:function(){var e=this;try{this.createSelectorQuery().select("#content-detail").boundingClientRect().exec((function(t){var i=t[0].height,s=parseInt(216*c/750);e.setData({switchShow:i>s,contentShow:!0})}))}catch(e){this.setData({contentShow:!0})}},switchChange:(0,s.default)((function(){this.setData({switchStatus:!this.data.switchStatus})}),300),seriesCardBtnTap:(0,s.default)((function(){var e=this.data.seriesId;getApp().inquiry({linkid:u,seriesid:e}),getApp().AH_STAT.Event.stat("evt","click","autowx_index_xvideo_detail_askprice_click"),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:u,seriesid:e})}),300),likeClick:(0,s.default)((function(){var e=this,t=i.default.getUser();if(t){var s=this.data,r=s.isLike,n=s.likeCount,o=s.itemdata.storyId;this.setData({isLike:!r,likeCount:r?n-1:n+1},(function(){l[o]=e.data.likeCount,a.default.likeTravelPhoto({data:{trip_id:o,type:4,user_id:t.userid,session:t.session,source:"m",authorization:t.sessoin}}).then((function(e){}))}))}else wx.navigateTo({url:"/view/login/login"})}),300),collectClick:(0,s.default)((function(){var e=this;if(i.default.getUser()){var t=this.data,s=t.isCollect,a=t.itemdata.storyId;s||r.default.putTraveler({typeid:20,objectId:a}).then((function(t){e.setData({isCollect:t}),wx.showToast({title:t?"已收藏":"收藏失败",icon:t?"success":"none",duration:2e3})}))}else wx.navigateTo({url:"/view/login/login"})}),300),shareClick:(0,s.default)((function(){this.__shareFunc()}),300),__shareFunc:function(){var i=this;return t(e().mark((function t(){var s,r,n,o,c,u,l,d,h,f,v,p,_;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=i.data.itemdata,r=s.storyId,n=s.authorInfo,o=n.avatar,c=n.userName,u=n.vCountStr,l=s.shareInfo,d=l.title,h=l.imageUrl,f=s.contentInfo,s.videoInfo.videoRatio,v=d.replace(/\s+/g,"").replace(/<\/?.+?>/g,"").replace(/[\r\n]/g,""),e.prev=2,e.next=5,a.default.GetWxQRcode({data:{type:78,objid:r,_imei:"1",_timestamp:(new Date).getTime()}});case 5:if(0!==(p=e.sent).returncode){e.next=11;break}_=p.result,i.setData({shareData:{title:v,description:f||"",avatar:o,author:c,viewcount:u,img:h,codeImg:_},showPoster:!0},(function(){i.selectComponent("#interactivePoster").drawImage()})),e.next=12;break;case 11:throw p;case 12:e.next=18;break;case 14:e.prev=14,e.t0=e.catch(2),console.error(e.t0),wx.showToast({title:"海报生成失败，请稍后再试！",icon:"none"});case 18:return e.prev=18,wx.hideLoading(),e.finish(18);case 21:case"end":return e.stop()}}),t,null,[[2,14,18,21]])})))()},noneTap:function(){}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/travel-mask/index.js'});require("detailpackage/component/travel-mask/index.js");$gwx7_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_27 || [];
function gz$gwx7_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'popupShow']])
Z([3,'clickContent'])
Z([3,'screen-wrap'])
Z([[2,'!'],[[7],[3,'isCodeBoxShow']]])
Z([3,'form__extend'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isFormTelFocus']]],[[6],[[7],[3,'submitPhone']],[3,'length']]])
Z([[2,'&&'],[[7],[3,'isFormTelFocus']],[[6],[[7],[3,'submitPhone']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_27=true;
var x=['./detailpackage/component/video-full-screen-inquiry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_27_1()
var oBH=_v()
_(r,oBH)
if(_oz(z,0,e,s,gg)){oBH.wxVkey=1
var xCH=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var oDH=_v()
_(xCH,oDH)
if(_oz(z,3,e,s,gg)){oDH.wxVkey=1
var fEH=_n('view')
_rz(z,fEH,'class',4,e,s,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,5,e,s,gg)){cFH.wxVkey=1
}
var hGH=_v()
_(fEH,hGH)
if(_oz(z,6,e,s,gg)){hGH.wxVkey=1
}
cFH.wxXCkey=1
hGH.wxXCkey=1
_(oDH,fEH)
}
else{oDH.wxVkey=2
}
oDH.wxXCkey=1
_(oBH,xCH)
}
oBH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/video-full-screen-inquiry/index.wxml'] = [$gwx7_XC_27, './detailpackage/component/video-full-screen-inquiry/index.wxml'];else __wxAppCode__['detailpackage/component/video-full-screen-inquiry/index.wxml'] = $gwx7_XC_27( './detailpackage/component/video-full-screen-inquiry/index.wxml' );
	;__wxRoute = "detailpackage/component/video-full-screen-inquiry/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/video-full-screen-inquiry/index.js";define("detailpackage/component/video-full-screen-inquiry/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/defineProperty"),i=d(require("../../../utils/debounce.js")),a=d(require("../../../utils/cache/cacheutil")),n=d(require("../../../service/user")),s=d(require("../../../utils/util")),o=d(require("../../../requests/request")),c=d(require("../../../component/app-inquiry-merge/inquiry")),u=require("../../../utils/verify.js");function d(e){return e&&e.__esModule?e:{default:e}}var l="";Component({options:{addGlobalClass:!0},behaviors:[c.default],properties:{seriesId:{type:Number,value:0},zIndex:{type:Number,value:2e3},cityId:{type:Number,value:0,observer:function(e,t){var r=this,i=this.data.cityInfo;i&&i.cityid&&e&&e!==t&&(this.data.cityInfo.cityid=e,this.getOrderCityFn((function(e){r.getSpecData(r.data.specid,e).then((function(e){e?r.getFinalPrice():r.setData({specInfo:null})}))})))}},linkid:{type:String,value:"4|127|1838|0|206026|305355"}},data:r({popupShow:!1,_hideBack:!1,compConfig:{},isShowPhone:!1,submitPhone:"",encodePhone:"",renderCodes:"",codeTimeCount:60,_isCodeCheckSuccess:!1,isReadPolicyChecked:!1,submitName:"客户",specInfo:null,brandid:0,seriesid:0,specid:0,dealerid:0,dealercid:0,windowType:-1,focusStatusBottom:0,isClearInput:!1,cityInfo:{},isCodeBoxShow:!1},"focusStatusBottom",0),lifetimes:{attached:function(){var e=getCurrentPages();this._page=e[e.length-1],this.getBaseInfo1()}},pageLifetimes:{show:function(){this.data._hideBack&&(this.data._hideBack=!1)},hide:function(){this.data._hideBack=!0,this.manualHideKeyboard()}},methods:{clickContent:function(){clearTimeout(l)},getBaseInfo1:function(){var r=this;return t(e().mark((function t(){var i,a,n,s,o,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r.data.seriesid=r.data.seriesId,e.next=3,r.getBaseInfo();case 3:return e.next=5,r.getCarInfo().then((function(e){e?r.getFinalPrice():r.setData({specInfo:null})}));case 5:return e.next=7,r.getSwitchDefaultStatus();case 7:if(i=r.data,a=i.specInfo,n=i.specInfo,s=n.specprice,o=n.specstate,c=[10,20,30],a&&c.includes(o)&&(10!=o||s)){e.next=11;break}return e.abrupt("return");case 11:r.setData({popupShow:!0},(function(){l&&clearTimeout(l),l=setTimeout((function(){r.setData({popupShow:!1}),clearTimeout(l)}),1e4)}));case 12:case"end":return e.stop()}}),t)})))()},getFinalPrice:function(){var r=this;return t(e().mark((function t(){var i,a,n,s,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=r.data,a=i.specInfo,n=i.cityId,e.prev=1,e.next=4,o.default.getCitySpec({data:{cityId:n||110100,specIds:a.specid}});case 4:if(0===(s=e.sent).returncode&&s.result.list&&s.result.list.length){e.next=7;break}throw s;case 7:c=s.result.list[0].lastMonthDealPriceFormat.replace("万","万起"),r.setData({"specInfo.lastMonthDealPriceFormat":c}),e.next=15;break;case 11:e.prev=11,e.t0=e.catch(1),console.error(e.t0),r.setData({"specInfo.lastMonthDealPriceFormat":"暂无"});case 15:case"end":return e.stop()}}),t,null,[[1,11]])})))()},getCodeClick:(0,i.default)((function(){this.getCode()})),backStep:function(){this.setData({isCodeBoxShow:!1})},getCode:function(){var r=this;return t(e().mark((function t(){var i,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=r.data.submitPhone,!(a=s.default.regExpPhone(i))){e.next=5;break}return wx.showToast({icon:"none",title:a}),e.abrupt("return");case 5:(0,u.smsSendCodeV2)(r,{keyName:"codeTimeCount",mobile:i},!1,!0);case 6:case"end":return e.stop()}}),t)})))()},inputCodeChange:function(e){var t=e.detail.value;if(this.setData({renderCodes:t}),6===t.length){if(console.log("输入完毕"),!this.data.isReadPolicyChecked)return void wx.showToast({title:"请阅读并同意《汽车之家隐私政策-询价功能》",icon:"none"});this.validateCodeClick()}},validateCodeClick:function(){var r=this;return t(e().mark((function t(){var i,a,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=r.data,a=i.submitPhone,n=i.renderCodes,e.prev=1,e.next=4,(0,u.smsValidateCodeV2)(a,n);case 4:if(e.sent){e.next=8;break}return wx.showToast({icon:"none",title:"验证码不正确"}),e.abrupt("return");case 8:r.data._isCodeCheckSuccess=!0,r.submitClick(),r.setData({submitCode:""}),e.next=16;break;case 13:e.prev=13,e.t0=e.catch(1),console.error(e.t0);case 16:case"end":return e.stop()}}),t,null,[[1,13]])})))()},submitClick:(0,i.default)(function(){var r=t(e().mark((function t(r){var i,o,c,u,d,l,p,h,f,b,k,y,m,C,x,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.manualHideKeyboard(),i=this.data,o=i.submitName,c=i.isReadPolicyChecked,u=i.submitPhone,d=i.seriesid,l=i.specid,p=i.linkid,h=i.dealerid,f=i.dealercid,b=i.cityInfo.cityid,k=i._isCodeCheckSuccess,!(y=s.default.regExpPhone(u))){e.next=7;break}return console.error("手机号不正确: ",u),wx.showToast({icon:"none",title:y}),e.abrupt("return");case 7:if(c){e.next=10;break}return wx.showToast({title:"请阅读并同意《汽车之家隐私政策-询价功能》",icon:"none"}),e.abrupt("return");case 10:if(k){e.next=20;break}return e.next=13,this.isNeedCheckPhone();case 13:if(!e.sent){e.next=18;break}return this.setData({isCodeBoxShow:!0}),this.getCodeClick(),e.abrupt("return");case 18:e.next=21;break;case 20:this.data._isCodeCheckSuccess=!1;case 21:if(getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{seriesid:this.data.seriesid,specid:this.data.specid,linkid:this.data.linkid}),a.default.put(a.default.InquPhone,u,-1),m={seriesid:d,specid:l,cityid:b,linkid:p,keyext:getApp().inquiryKeyExt7(),keyExt4:getApp().inquiryKeyExt4(),userName:o,phoneNum:s.default.encode64(u),appKey:getApp().globalData.inquiryAppKey,appKeyId:getApp().globalData.inquiryAppKeyId,openid:getApp().globalData.openid,userid:n.default.getUser()?n.default.getUser().userid:0,checkzh:0},(C=getApp().inquiryPhoneEncrypted(u))&&(m.mobilePhoneEncrypted=C),!h||!f){e.next=31;break}m.dealerId=h,m.cityid=f,e.next=43;break;case 31:if(!h){e.next=39;break}return m.dealerId=h,e.next=35,this.getDealersCityId(m.cityid,h);case 35:x=e.sent,m.cityid=x,e.next=43;break;case 39:return e.next=41,this.getDealers(m.cityid,m.seriesid,m.specid);case 41:g=e.sent,m.dealerId=g;case 43:this.setData({renderCodes:"",isCodeBoxShow:!1}),this.submitData(m,u);case 45:case"end":return e.stop()}}),t,this)})));return function(e){return r.apply(this,arguments)}}()),submitData:function(r){var i=this;return t(e().mark((function t(){var a,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return console.log("提交表单",r),e.prev=1,e.next=4,o.default.selinquiryBySpecId({data:r});case 4:if(!(a=e.sent).returncode){e.next=7;break}throw a;case 7:if(!r.dealerId&&!r.keyCarImgUrl){e.next=11;break}return n=r.dealerId||r.keyCarImgUrl,e.next=11,i.submitNewCarInquiryDealer(r.seriesid,n);case 11:wx.showToast({icon:"success",title:"提交成功",duration:1e3}),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(1),console.error("线索上报",e.t0);case 17:return e.prev=17,(0,u.clearCountDown)(i),i.closeGroupInquiry(),e.finish(17);case 21:case"end":return e.stop()}}),t,null,[[1,14,17,21]])})))()},closeGroupInquiry:function(){this.setData({popupShow:!1})}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/video-full-screen-inquiry/index.js'});require("detailpackage/component/video-full-screen-inquiry/index.js");$gwx7_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_28 || [];
function gz$gwx7_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'blockShow']],[[6],[[7],[3,'itemdata']],[3,'forwardInfo']]],[[6],[[6],[[7],[3,'itemdata']],[3,'forwardInfo']],[3,'imageUrl']]],[[7],[3,'showTimeline']]],[[6],[[7],[3,'itemdata']],[3,'memberInfo']]])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'memberInfo']],[3,'nickname']])
Z([3,'68'])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'forwardInfo']],[3,'imageUrl']])
Z([[6],[[7],[3,'itemdata']],[3,'topictitle']])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'memberInfo']],[3,'playcountNum']])
Z([[2,'&&'],[[7],[3,'blockShow']],[[7],[3,'sharePosterInfo']]])
Z([3,'shareCloseClick'])
Z([3,'shareSuccessClick'])
Z([3,'article'])
Z([3,'interactivePoster'])
Z([[7],[3,'sharePosterInfo']])
Z([a,[3,'info-box '],[[2,'?:'],[[7],[3,'controls']],[1,'info-box-controls'],[1,'']]])
Z([3,'detail-box'])
Z(z[4])
Z([3,'author-ip'])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'memberInfo']],[3,'publishtime']])
Z([[6],[[6],[[7],[3,'itemdata']],[3,'memberInfo']],[3,'publishIpName']])
Z([[7],[3,'contentShow']])
Z([[7],[3,'switchShow']])
Z([[2,'&&'],[[7],[3,'seriesId']],[[7],[3,'blockShow']]])
Z([1,true])
Z([3,'operation-box'])
Z([[7],[3,'showTimeLine']])
Z(z[23])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_28=true;
var x=['./detailpackage/component/video-mask/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_28_1()
var cIH=_v()
_(r,cIH)
if(_oz(z,0,e,s,gg)){cIH.wxVkey=1
var lKH=_mz(z,'interactive-forward',['authorName',1,'bizType',1,'cover',2,'labelName',3,'viewCount',4],[],e,s,gg)
_(cIH,lKH)
}
var oJH=_v()
_(r,oJH)
if(_oz(z,6,e,s,gg)){oJH.wxVkey=1
var aLH=_mz(z,'interactive-poster',['bind:close',7,'bind:success',1,'bizType',2,'id',3,'sharedata',4],[],e,s,gg)
_(oJH,aLH)
}
var tMH=_n('view')
_rz(z,tMH,'class',12,e,s,gg)
var eNH=_n('view')
_rz(z,eNH,'class',13,e,s,gg)
var bOH=_v()
_(eNH,bOH)
if(_oz(z,14,e,s,gg)){bOH.wxVkey=1
}
var fSH=_n('view')
_rz(z,fSH,'class',15,e,s,gg)
var cTH=_v()
_(fSH,cTH)
if(_oz(z,16,e,s,gg)){cTH.wxVkey=1
}
var hUH=_v()
_(fSH,hUH)
if(_oz(z,17,e,s,gg)){hUH.wxVkey=1
}
cTH.wxXCkey=1
hUH.wxXCkey=1
_(eNH,fSH)
var oPH=_v()
_(eNH,oPH)
if(_oz(z,18,e,s,gg)){oPH.wxVkey=1
}
var xQH=_v()
_(eNH,xQH)
if(_oz(z,19,e,s,gg)){xQH.wxVkey=1
}
var oRH=_v()
_(eNH,oRH)
if(_oz(z,20,e,s,gg)){oRH.wxVkey=1
}
bOH.wxXCkey=1
oPH.wxXCkey=1
xQH.wxXCkey=1
oRH.wxXCkey=1
_(tMH,eNH)
var oVH=_mz(z,'view',['catchtap',21,'class',1],[],e,s,gg)
var cWH=_v()
_(oVH,cWH)
if(_oz(z,23,e,s,gg)){cWH.wxVkey=1
}
var oXH=_v()
_(oVH,oXH)
if(_oz(z,24,e,s,gg)){oXH.wxVkey=1
}
cWH.wxXCkey=1
oXH.wxXCkey=1
_(tMH,oVH)
_(r,tMH)
cIH.wxXCkey=1
cIH.wxXCkey=3
oJH.wxXCkey=1
oJH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/video-mask/index.wxml'] = [$gwx7_XC_28, './detailpackage/component/video-mask/index.wxml'];else __wxAppCode__['detailpackage/component/video-mask/index.wxml'] = $gwx7_XC_28( './detailpackage/component/video-mask/index.wxml' );
	;__wxRoute = "detailpackage/component/video-mask/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/video-mask/index.js";define("detailpackage/component/video-mask/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../../utils/debounce.js")),a=o(require("../../../requests/request.js")),s=require("../../../service/like.js"),n=require("../../../service/getWxCode.js");function o(e){return e&&e.__esModule?e:{default:e}}var u=getApp().globalData.windowWidth,c="xs_wxapp_9999999999_WXQCZJXCXXSPXQYXDJ_0000_J3m5BWcN";Component({properties:{itemdata:{type:Object,observer:"itemDataChange"},blockShow:{type:Boolean,value:!1,observer:"blockChange"},controls:{type:Boolean,value:!1},commentCount:{type:[String,Number],value:0}},data:{showTimeLine:!0,likeData:null,seriesId:0,contentShow:!1,switchShow:!1,switchStatus:!1,seriesInfo:"",seriesCardTranslateY:200,showPublishIpName:!1,sharePosterInfo:null},lifetimes:{created:function(){var e=this;setTimeout((function(){e.baseDataInit()}),500)},attached:function(){getApp().globalIsPc()&&this.setData({showTimeLine:!1})}},methods:{baseDataInit:function(){var e=this,t=this.data.itemdata;this.setData({seriesId:t.relatedSeriesId},(function(){e.isSwitchShow()}))},itemDataChange:function(e){e&&e.relatedSeriesId&&this.getSeriesInfo(),e&&e.sharePosterInfo&&(e.sharePosterInfo.videoType=1,this.setData({sharePosterInfo:e.sharePosterInfo})),e&&e.memberInfo&&!e.memberInfo.publishIpName.includes("未知")&&this.setData({showPublishIpName:!0})},blockChange:function(e){var t=this;this.__getSeriesTimer&&clearTimeout(this.__getSeriesTimer),this.__seriesCardOutTimer&&clearTimeout(this.__seriesCardOutTimer),e&&(this.handleLikeDataReturn(),this.setData({seriesCardTranslateY:200},(function(){t.getSeriesInfo()})))},switchChange:(0,r.default)((function(){this.setData({switchStatus:!this.data.switchStatus})}),300),seriesCardBtnTap:(0,r.default)((function(){var e=this.data.seriesId;getApp().inquiry({linkid:c,seriesid:e}),getApp().AH_STAT.Event.stat("evt","click","autowx_index_xvideo_detail_askprice_click"),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:c,seriesid:e})}),300),likeClick:(0,r.default)(i(t().mark((function e(){var i,r,a,n,o,u;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.data,r=i.itemdata,a=r.videoid,n=r.bizType,!(o=i.likeData).status){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,s.likeAction)({bizId:a,bizType:n||68});case 5:if("toLogin"!==e.sent){e.next=8;break}return e.abrupt("return");case 8:u=o.count+1,this.setData({likeData:{status:!0,count:u,countText:u&&u>1e4?(u/1e4).toFixed(2).toString()+"w":u||0}});case 10:case"end":return e.stop()}}),e,this)}))),300),shareClick:(0,r.default)(i(t().mark((function i(){var r,a,s=this;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=this.data.itemdata.videoid,t.next=3,(0,n.getWxCode)(11,r);case 3:a=t.sent,"sharePosterInfo.codeImg",this.setData(e({},"sharePosterInfo.codeImg",a),(function(){s.selectComponent("#interactivePoster").handlePoster("refresh")}));case 6:case"end":return t.stop()}}),i,this)})))),shareSuccessClick:function(){this.triggerEvent("pause")},shareCloseClick:function(){this.triggerEvent("play")},commentClick:function(e){this.triggerEvent("comment")},handleLikeDataReturn:function(){var e=this;return i(t().mark((function i(){var r,a,n,o,u,c,d,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,a=r.itemdata,n=r.itemdata.likeData,200!==a.bizType){t.next=11;break}return t.next=4,(0,s.getLikeStatusQuick)({obj_ids:a.videoid,type:1});case 4:return o=t.sent,t.next=7,(0,s.getLikeCountQuick)({obj_ids:a.videoid,type:1});case 7:return u=t.sent,c=n.count+u,e.setData({likeData:{status:o,count:c,countText:c&&c>1e4?(c/1e4).toFixed(2).toString()+"w":c||0}}),t.abrupt("return");case 11:d=(0,s.likeQueryStatus)({bizId:a.videoid,bizType:68}),h=d?n.count+1:n.count,e.setData({likeData:{status:d,count:h,countText:h&&h>1e4?(h/1e4).toFixed(2).toString()+"w":h||0}});case 14:case"end":return t.stop()}}),i)})))()},getSeriesInfo:function(){var e=this,t=this.data,i=t.itemdata.relatedSeriesId,r=t.blockShow;i&&r&&(this.__getSeriesTimer&&clearTimeout(this.__getSeriesTimer),this.__getSeriesTimer=setTimeout((function(){e.__getInfo()}),2e3))},__getInfo:function(){var e=this;return i(t().mark((function i(){var r,s,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data.itemdata.relatedSeriesId){t.next=3;break}return t.abrupt("return");case 3:return t.prev=3,t.next=6,a.default.getSeriesInfoById({data:{seriesid:r}});case 6:if(!(s=t.sent).returncode&&s.result){t.next=9;break}throw s;case 9:if(n=s.result,[20,30].includes(n.state)){t.next=12;break}throw s;case 12:e.setData({seriesInfo:n,seriesCardTranslateY:0},(function(){getApp().AH_STAT.Event.stat("evt","show","autowx_index_xvideo_detail_price_pv"),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:c,seriesid:n.id}),e.__seriesCardOutTimer=setTimeout((function(){e.setData({seriesCardTranslateY:200}),clearTimeout(e.__seriesCardOutTimer)}),1e4)})),t.next=18;break;case 15:t.prev=15,t.t0=t.catch(3),console.log(t.t0);case 18:case"end":return t.stop()}}),i,null,[[3,15]])})))()},isSwitchShow:function(){var e=this;try{this.createSelectorQuery().select("#content-detail").boundingClientRect().exec((function(t){var i=t[0].height,r=parseInt(216*u/750);e.setData({switchShow:i>r,contentShow:!0})}))}catch(e){this.setData({contentShow:!0})}},noneTap:function(){}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/video-mask/index.js'});require("detailpackage/component/video-mask/index.js");$gwx7_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_29 || [];
function gz$gwx7_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'video-wrap'])
Z([[2,'||'],[[2,'!=='],[[7],[3,'playIndex']],[[7],[3,'index']]],[[7],[3,'isPause']]])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'playIndex']],[[7],[3,'index']]],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[7],[3,'playIndex']],[1,1]]]],[[2,'==='],[[7],[3,'index']],[[2,'+'],[[7],[3,'playIndex']],[1,1]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_29=true;
var x=['./detailpackage/component/video-wrap/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_29_1()
var aZH=_n('view')
_rz(z,aZH,'class',0,e,s,gg)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,1,e,s,gg)){t1H.wxVkey=1
}
var e2H=_v()
_(aZH,e2H)
if(_oz(z,2,e,s,gg)){e2H.wxVkey=1
}
t1H.wxXCkey=1
e2H.wxXCkey=1
_(r,aZH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/video-wrap/index.wxml'] = [$gwx7_XC_29, './detailpackage/component/video-wrap/index.wxml'];else __wxAppCode__['detailpackage/component/video-wrap/index.wxml'] = $gwx7_XC_29( './detailpackage/component/video-wrap/index.wxml' );
	;__wxRoute = "detailpackage/component/video-wrap/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/video-wrap/index.js";define("detailpackage/component/video-wrap/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../service/handleVideoPlay.js");Component({properties:{playIndex:{type:Number,value:-1,observer:"videoChange"},name:String,index:Number,isPause:{type:Boolean,value:!1,observer:"statusChange"},poster:String,src:String,controls:{type:Boolean,value:!1}},data:{playIcon:"https://x.autoimg.cn/news/miniprogram/icon-player.png"},methods:{statusChange:function(e){this.data.playIndex===this.data.index&&(this.__changeTimer&&clearTimeout(this.__changeTimer),e?this.videoContext&&this.pauseClick():(console.log("点击开始？？？"),this.playClick()))},videoChange:function(e){var t=this;this.__changeTimer&&clearTimeout(this.__changeTimer),this.__changeTimer=setTimeout((function(){t.changeClick(e)}),0)},changeClick:function(e){e===this.data.index?(this.videoContext&&this.videoContext.seek(0),this.playClick()):this.pauseClick()},timeUpdate:function(e){this.triggerEvent("update",e.detail)},playEndClick:function(){this.triggerEvent("ended")},pauseClick:function(){this.videoContext&&this.videoContext.pause()},playClick:function(){var n=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!n.videoContext){e.next=4;break}return n.triggerEvent("play"),n.videoContext.play(),e.abrupt("return");case 4:return e.next=6,(0,i.handleVideoPlay)();case 6:e.sent?(n.videoContext=wx.createVideoContext("videoObj",n),n.playClick()):wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(e){e.confirm&&(n.videoContext=wx.createVideoContext("videoObj",n),n.playClick(),(0,i.setPlayStatus)()),e.cancel&&(n.triggerEvent("pause"),n.setData({isPause:!0}))}});case 8:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/video-wrap/index.js'});require("detailpackage/component/video-wrap/index.js");$gwx7_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_30 || [];
function gz$gwx7_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'homeClick'])
Z(z[0])
Z([3,'车问答'])
Z([[7],[3,'pageNetworkFailed']])
Z([3,'reloadClick'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageNetworkFailed']]],[[7],[3,'pageNoData']]])
Z([3,'文章已删除'])
Z([[7],[3,'objectid']])
Z([3,'article-page'])
Z(z[4])
Z(z[9])
Z(z[8])
Z([[7],[3,'bizType']])
Z([[7],[3,'memberInfo']])
Z([3,'article__contentbox'])
Z([[2,'!'],[[7],[3,'article']]])
Z([[9],[[9],[[8],'wxParseData',[[6],[[7],[3,'article']],[3,'nodes']]],[[8],'moduleList',[[7],[3,'moduleList']]]],[[8],'videoInfo',[[7],[3,'videoInfo']]]])
Z([3,'wxParse'])
Z([[7],[3,'bottomDataShow']])
Z([[2,'>'],[[6],[[7],[3,'relationSeriesList']],[3,'length']],[1,0]])
Z([3,'inquiryClick'])
Z([1,0])
Z([3,'relation'])
Z([[6],[[7],[3,'relationSeriesList']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'aboutAIGCArticles']],[3,'length']],[1,0]])
Z([3,'section'])
Z([[2,'>='],[[6],[[7],[3,'aboutAIGCArticles']],[3,'length']],[1,6]])
Z([[7],[3,'aboutAIGCArticles']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([[2,'>'],[[6],[[7],[3,'recommendSeriesList']],[3,'length']],[1,0]])
Z([[7],[3,'recommendSeriesList']])
Z(z[29])
Z(z[21])
Z([3,'获取底价'])
Z([[7],[3,'index']])
Z([3,'recommend'])
Z([[7],[3,'item']])
Z([[2,'>'],[[6],[[7],[3,'hotArticles']],[3,'length']],[1,0]])
Z([[7],[3,'hotArticles']])
Z(z[29])
Z(z[38])
Z(z[19])
Z([3,'appInquiry'])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_30=true;
var x=['./detailpackage/pages/aigc-qa/index.wxml','../../wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_30_1()
var o4H=e_[x[0]].i
_ai(o4H,x[1],e_,x[0],2,2)
var c8H=_mz(z,'app-navigation',['back',0,'bind:home',1,'home',1,'title',2],[],e,s,gg)
_(r,c8H)
var x5H=_v()
_(r,x5H)
if(_oz(z,4,e,s,gg)){x5H.wxVkey=1
var h9H=_n('app-network-failed')
_rz(z,h9H,'bind:reload',5,e,s,gg)
_(x5H,h9H)
}
var o6H=_v()
_(r,o6H)
if(_oz(z,6,e,s,gg)){o6H.wxVkey=1
var o0H=_n('page-nodata')
_rz(z,o0H,'text',7,e,s,gg)
_(o6H,o0H)
}
else if(_oz(z,8,e,s,gg)){o6H.wxVkey=2
var cAI=_mz(z,'view',['class',9,'hidden',1,'id',2],[],e,s,gg)
var lCI=_mz(z,'article-author',['bizId',12,'bizType',1,'memberInfo',2],[],e,s,gg)
_(cAI,lCI)
var aDI=_n('view')
_rz(z,aDI,'class',15,e,s,gg)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,16,e,s,gg)){tEI.wxVkey=1
}
var eFI=_v()
_(aDI,eFI)
var bGI=_oz(z,18,e,s,gg)
var oHI=_gd(x[0],bGI,e_,d_)
if(oHI){
var xII=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
eFI.wxXCkey=3
oHI(xII,xII,eFI,gg)
gg.f=cur_globalf
}
else _w(bGI,x[0],7,684)
tEI.wxXCkey=1
_(cAI,aDI)
var oBI=_v()
_(cAI,oBI)
if(_oz(z,19,e,s,gg)){oBI.wxVkey=1
var oJI=_v()
_(oBI,oJI)
if(_oz(z,20,e,s,gg)){oJI.wxVkey=1
var oNI=_mz(z,'relevant-series',['bind:click',21,'data-index',1,'data-type',2,'itemdata',3],[],e,s,gg)
_(oJI,oNI)
}
var fKI=_v()
_(oBI,fKI)
if(_oz(z,25,e,s,gg)){fKI.wxVkey=1
var cOI=_n('view')
_rz(z,cOI,'class',26,e,s,gg)
var oPI=_v()
_(cOI,oPI)
if(_oz(z,27,e,s,gg)){oPI.wxVkey=1
}
var lQI=_v()
_(cOI,lQI)
var aRI=function(eTI,tSI,bUI,gg){
var xWI=_v()
_(bUI,xWI)
if(_oz(z,30,eTI,tSI,gg)){xWI.wxVkey=1
}
xWI.wxXCkey=1
return bUI
}
lQI.wxXCkey=2
_2z(z,28,aRI,e,s,gg,lQI,'item','index','index')
oPI.wxXCkey=1
_(fKI,cOI)
}
var cLI=_v()
_(oBI,cLI)
if(_oz(z,31,e,s,gg)){cLI.wxVkey=1
var oXI=_v()
_(cLI,oXI)
var fYI=function(h1I,cZI,o2I,gg){
var o4I=_mz(z,'relevant-series',['bind:click',34,'buttonTxt',1,'data-index',2,'data-type',3,'itemdata',4],[],h1I,cZI,gg)
_(o2I,o4I)
return o2I
}
oXI.wxXCkey=4
_2z(z,32,fYI,e,s,gg,oXI,'item','index','index')
}
var hMI=_v()
_(oBI,hMI)
if(_oz(z,39,e,s,gg)){hMI.wxVkey=1
var l5I=_v()
_(hMI,l5I)
var a6I=function(e8I,t7I,b9I,gg){
var xAJ=_n('list-card')
_rz(z,xAJ,'itemdata',42,e8I,t7I,gg)
_(b9I,xAJ)
return b9I
}
l5I.wxXCkey=4
_2z(z,40,a6I,e,s,gg,l5I,'item','index','index')
}
oJI.wxXCkey=1
oJI.wxXCkey=3
fKI.wxXCkey=1
cLI.wxXCkey=1
cLI.wxXCkey=3
hMI.wxXCkey=1
hMI.wxXCkey=3
}
oBI.wxXCkey=1
oBI.wxXCkey=3
_(o6H,cAI)
}
var f7H=_v()
_(r,f7H)
if(_oz(z,43,e,s,gg)){f7H.wxVkey=1
var oBJ=_n('app-inquiry')
_rz(z,oBJ,'id',44,e,s,gg)
_(f7H,oBJ)
}
var fCJ=_n('app-privacy-setting')
_rz(z,fCJ,'id',45,e,s,gg)
_(r,fCJ)
var cDJ=_mz(z,'app-privacy-policy',['id',46,'zIndex',1],[],e,s,gg)
_(r,cDJ)
x5H.wxXCkey=1
x5H.wxXCkey=3
o6H.wxXCkey=1
o6H.wxXCkey=3
o6H.wxXCkey=3
f7H.wxXCkey=1
f7H.wxXCkey=3
o4H.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/aigc-qa/index.wxml'] = [$gwx7_XC_30, './detailpackage/pages/aigc-qa/index.wxml'];else __wxAppCode__['detailpackage/pages/aigc-qa/index.wxml'] = $gwx7_XC_30( './detailpackage/pages/aigc-qa/index.wxml' );
	;__wxRoute = "detailpackage/pages/aigc-qa/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/aigc-qa/index.js";define("detailpackage/pages/aigc-qa/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=h(require("../../../service/location.js")),n=h(require("../../../requests/request.js")),s=h(require("../../../utils/debounce.js")),c=h(require("../../../utils/util.js")),o=h(require("../../../utils/dayjs")),l=require("../../../service/handleRecmData.js"),u=h(require("../../wxParse/html2json.js")),d=h(require("../../wxParse/wxParse.js")),p=require("../../wxParse/customTool.js");function h(e){return e&&e.__esModule?e:{default:e}}var m;function f(t){var i=3*Math.floor(t.length/3),r=t.slice(0,i),a=r.splice(0,3);return r.push.apply(r,e(a)),r}function b(e){return e.map((function(e){return function(e){var t=[];e.cms_firstappcoverimg&&e.cms_secondappcoverimg&&e.cms_thirdappcoverimg?t.push(e.cms_firstappcoverimg,e.cms_secondappcoverimg,e.cms_thirdappcoverimg):e.img_url_4x3&&t.push(e.img_url_4x3);return{biz_id:e.biz_id,title:e.title,images:t,jumpUrl:"/detailpackage/pages/original-article/index?objectid=".concat(e.biz_id),left_ext:"".concat(e.author_name," ").concat((0,l.formatNumbers)(e.reply_count),"评论"),right_ext:"".concat((0,l.handleDays)(e.publish_time))}}(e)})).map((function(e,t){return i(i({},e),{},{objid:e.biz_id,clickEvent:"auto_mini_seo_ask_article_click",clickExt:{objectid:e.biz_id,position:t}})}))}Page({__apiResult:null,__observerCard:null,data:{pageNetworkFailed:!1,pageNoData:!1,bizType:0,objectid:0,articleTitle:"",memberInfo:null,relatedSeriesId:0,relationSeriesList:[],recommendSeriesList:[],aboutAIGCArticles:[],hotArticles:[],cityInfo:null,bottomDataShow:!1},onLoad:function(e){var t={objectid:1*(e.objectid||e.id)};this._info=t,this.getArticleDetail(),this.setData(t);try{this.data.readEndRportData=e.overobj?JSON.parse(e.overobj):""}catch(e){}getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_aigc_qa_pv",e)},onShow:(m=r(t().mark((function e(){var r,n,s,c;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,n=r.selcity,s=r.cityInfo,!n){e.next=7;break}if(n.id!==s.cityid){e.next=4;break}return e.abrupt("return");case 4:this.setData({cityInfo:i(i({},s),{},{cityid:n.id,cityname:n.name,provinceid:n.provinceid}),selcity:""}),e.next=12;break;case 7:if(this._isFirst){e.next=12;break}return e.next=10,a.default.getArea();case 10:c=e.sent,this.prevCityId!=c.cityid&&this.setData({cityInfo:c});case 12:this._isFirst=!1;case 13:case"end":return e.stop()}}),e,this)}))),function(){return m.apply(this,arguments)}),onHide:function(){this.prevCityId=this.data.cityInfo?this.data.cityInfo.cityid:0},onUnload:function(){this.__observerCard&&this.__observerCard.disconnect()},onShareAppMessage:function(){var e=this.data,t=e.objectid,i=e.article,r=e.articleTitle,a=c.default.setQueryParam({objectid:t,sendfrom:"wechat"});return getApp().globalShareAction({title:r,imageUrl:i.imageUrls&&i.imageUrls.length?i.imageUrls[0]:"",path:"/detailpackage/pages/aigc-qa/index".concat(a)})},onShareTimeline:function(){var e=this.data,t=e.objectid,i=e.article,r=e.articleTitle,a=c.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:r,imageUrl:i.imageUrls&&i.imageUrls.length?i.imageUrls[0]:"",query:a})},homeClick:(0,s.default)((function(e){getApp().AH_STAT.Event.stat("evt","click","auto_mini_back_first_page_click")})),reloadClick:function(){var e=this;this.setData({pageNetworkFailed:!1,pageNoData:!1},(function(){e.onLoad(e.options)}))},changeAboutAIGCArticles:(0,s.default)((function(e){var t=this.data.aboutAIGCArticles;this.setData({aboutAIGCArticles:f(t)})})),toAIGCArticleClick:(0,s.default)((function(e){var t=e.currentTarget.dataset.index,i=this.data.aboutAIGCArticles[t];getApp().AH_STAT.Event.stat("evt","click","auto_mini_content_aigc_q_click",{objectid:i.objid,position:t}),wx.navigateTo({url:"/detailpackage/pages/aigc-qa/index?objectid=".concat(i.id)})})),inquiryClick:(0,s.default)((function(e){var t=e.currentTarget.dataset,i=t.type,r=t.index,a="",n={};"relation"===i&&(a="4|127|1837|0|206070|305431",n=this.data.relationSeriesList[r]),"recommend"===i&&(a="4|127|1837|0|206071|305431",n=this.data.recommendSeriesList[r]),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:a,position:r,windowType:2,seriesid:n.seriesid,specid:n.specid}),getApp().inquiry({linkid:a,windowType:2,seriesid:n.seriesid,specid:n.specid})})),getArticleDetail:function(){var e=arguments,a=this;return r(t().mark((function r(){var s,l,h,m,g,v,_,A,y,k,x,S,w,I,j,C,q;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.length>0&&void 0!==e[0]?e[0]:"",s=a._info.objectid,t.prev=2,l={id:s},t.next=6,n.default.getAIGCArticleById({data:l});case 6:if(!(h=t.sent).returncode&&h.result){t.next=9;break}throw h;case 9:a.__apiResult=h.result,m=h.result,g=m.title,v=m.authorid,_=m.authorhead,A=m.authorname,y=m.publishtime,k=m.publishprovince,x=m.content,S=m.seriesrelationlist,w=m.aboutaigcarticles,I=m.hotarticles,a.setData({articleTitle:g,memberInfo:{authorId:v,avatar:_,nickname:A,publishtime:"".concat((0,o.default)(y).format("YYYY-MM-DD HH:mm")," · 发布于").concat(k)},relatedSeriesId:S.length?S[0].seriesid:0,relationSeriesList:S&&S.length?S.map((function(e){return i(i({},e),{},{pnglog:e.pnglogo,price1:c.default.handlePriceSection(e.minprice,e.maxprice)})})):[],aboutAIGCArticles:f(w),hotArticles:b(I)}),j=(0,p.removeHtmlUnlawfulContent)(x,1),C=u.default.html2json(j,"article"),q=(0,p.handleHtml2jsonResult)(C,s,1),d.default.wxParse("article","original",q,a,0),t.next=22;break;case 18:t.prev=18,t.t0=t.catch(2),console.error(t.t0),a.setData({pageNetworkFailed:t.t0.returncode&&t.t0.returncode<0,pageNoData:!0});case 22:return t.prev=22,a.handleCityDataReturn(a.__apiResult),t.finish(22);case 25:case"end":return t.stop()}}),r,null,[[2,18,22,25]])})))()},handleCityDataReturn:function(e){var i=this;e&&a.default.getArea().then((function(e){i.setData({cityInfo:JSON.parse(JSON.stringify(e)),bottomDataShow:!0},r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.getRelationSeries();case 2:return e.next=4,i.getRcmdSeries();case 4:i.observerInquiryButton();case 5:case"end":return e.stop()}}),e)}))))}))},getRelationSeries:function(){var e=this;return r(t().mark((function i(){var r,a,s,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,a=r.cityInfo,s=r.relatedSeriesId,a&&s){t.next=3;break}return t.abrupt("return");case 3:return t.prev=3,t.next=6,n.default.getAIGRelevantionSeries({data:{seriesids:s,cityid:a.cityid}});case 6:if(!(c=t.sent).returncode&&c.result&&c.result.length){t.next=9;break}throw c;case 9:e.setData({relationSeriesList:c.result}),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(3),console.error(t.t0);case 15:case"end":return t.stop()}}),i,null,[[3,12]])})))()},getRcmdSeries:function(){var e=this;return r(t().mark((function i(){var r,a,s,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,a=r.cityInfo,s=r.relatedSeriesId,a&&s){t.next=3;break}return t.abrupt("return");case 3:return t.prev=3,t.next=6,n.default.getAIGCRecommendSeries({data:{cityid:a.cityid,seriesid:s}});case 6:if(!(c=t.sent).returncode&&c.result){t.next=9;break}throw c;case 9:console.log("recommendSeriesList",c.result),e.setData({recommendSeriesList:c.result}),t.next=15;break;case 13:t.prev=13,t.t0=t.catch(3);case 15:case"end":return t.stop()}}),i,null,[[3,13]])})))()},observerInquiryButton:function(){var e=this;this.__observerCard&&this.__observerCard.disconnect(),this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport({top:-80,bottom:-80}).observe(".carInquiryCard",(function(t){if(0!=t.intersectionRatio){var i=t.dataset,r=i.type,a=i.index,n="",s={};"relation"===r&&(n="4|127|1837|0|206070|305431",s=e.data.relationSeriesList[a]),"recommend"===r&&(n="4|127|1837|0|206071|305431",s=e.data.recommendSeriesList[a]),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:n,position:a,seriesid:s.seriesid,specid:s.specid})}}))}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/aigc-qa/index.js'});require("detailpackage/pages/aigc-qa/index.js");$gwx7_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_31 || [];
function gz$gwx7_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'series']])
Z([[6],[[7],[3,'series']],[3,'cutprice']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_31=true;
var x=['./detailpackage/pages/aigc-qa/relevant-series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_31_1()
var oFJ=_v()
_(r,oFJ)
if(_oz(z,0,e,s,gg)){oFJ.wxVkey=1
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,1,e,s,gg)){cGJ.wxVkey=1
}
cGJ.wxXCkey=1
}
oFJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/aigc-qa/relevant-series/index.wxml'] = [$gwx7_XC_31, './detailpackage/pages/aigc-qa/relevant-series/index.wxml'];else __wxAppCode__['detailpackage/pages/aigc-qa/relevant-series/index.wxml'] = $gwx7_XC_31( './detailpackage/pages/aigc-qa/relevant-series/index.wxml' );
	;__wxRoute = "detailpackage/pages/aigc-qa/relevant-series/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/aigc-qa/relevant-series/index.js";define("detailpackage/pages/aigc-qa/relevant-series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/ImageCommon.js");Component({properties:{itemdata:{type:Object,value:{},observer:function(i,s){i&&i.specid&&this.setData({series:{specid:i.specid,seriesid:i.seriesid,seriesname:i.seriesname,seriescover:e.ImageCommon.ConvartImage(i.pnglog,"160x120_"),seriesprice:i.price1,cutprice:i.lowpriceformat}})}},buttonTxt:{type:String,value:"查成交价"}},data:{series:null},lifetimes:{attached:function(){var i=this.data.itemdata;this.setData({series:{specid:i.specid||0,seriesid:i.seriesid,seriesname:i.seriesname,seriescover:e.ImageCommon.ConvartImage(i.pnglog,"160x120_"),seriesprice:i.price1,cutprice:i.lowpriceformat||""}})}},methods:{finalPriceTap:function(){this.triggerEvent("click")}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/pages/aigc-qa/relevant-series/index.js'});require("detailpackage/pages/aigc-qa/relevant-series/index.js");$gwx7_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_32 || [];
function gz$gwx7_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'forwardInfo']]],[[7],[3,'memberInfo']]])
Z([[6],[[7],[3,'memberInfo']],[3,'nickname']])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[6],[[6],[[7],[3,'wxScopeData']],[3,'tags']],[1,0]])
Z([[6],[[7],[3,'memberInfo']],[3,'viewCountNum']])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'sharePosterInfo']]])
Z([3,'article'])
Z([3,'interactivePoster'])
Z([[7],[3,'sharePosterInfo']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'navSlotShow']],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([3,'article-nav-info'])
Z([3,'center'])
Z([[7],[3,'objectid']])
Z([3,'12'])
Z([[7],[3,'memberInfo']])
Z([[7],[3,'pageNoData']])
Z([3,'文章已被删除'])
Z([[10],[[7],[3,'wxScopeData']]])
Z([3,'article-page'])
Z(z[12])
Z(z[13])
Z(z[14])
Z([[7],[3,'contentCards']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[7],[3,'bottomDataShow']])
Z([3,'102'])
Z([3,'collectClick'])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z(z[12])
Z([3,'车家号车单'])
Z([[7],[3,'collectStatus']])
Z(z[13])
Z([3,'interactiveFixed'])
Z([[6],[[7],[3,'likeData']],[3,'status']])
Z([3,'appInquiry'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_32=true;
var x=['./detailpackage/pages/carshow/carshow.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_32_1()
var lIJ=_v()
_(r,lIJ)
if(_oz(z,0,e,s,gg)){lIJ.wxVkey=1
var eLJ=_mz(z,'interactive-forward',['authorName',1,'cover',1,'labelName',2,'viewCount',3],[],e,s,gg)
_(lIJ,eLJ)
}
var aJJ=_v()
_(r,aJJ)
if(_oz(z,5,e,s,gg)){aJJ.wxVkey=1
var bMJ=_mz(z,'interactive-poster',['bizType',6,'id',1,'sharedata',2],[],e,s,gg)
_(aJJ,bMJ)
}
var oNJ=_mz(z,'app-navigation',['back',-1,'home',-1],[],e,s,gg)
var xOJ=_v()
_(oNJ,xOJ)
if(_oz(z,9,e,s,gg)){xOJ.wxVkey=1
var oPJ=_mz(z,'view',['class',10,'slot',1],[],e,s,gg)
var fQJ=_mz(z,'article-author',['nav',-1,'noExt',-1,'bizId',12,'bizType',1,'memberInfo',2],[],e,s,gg)
_(oPJ,fQJ)
_(xOJ,oPJ)
}
xOJ.wxXCkey=1
xOJ.wxXCkey=3
_(r,oNJ)
var tKJ=_v()
_(r,tKJ)
if(_oz(z,15,e,s,gg)){tKJ.wxVkey=1
var cRJ=_n('page-nodata')
_rz(z,cRJ,'text',16,e,s,gg)
_(tKJ,cRJ)
}
else{tKJ.wxVkey=2
var hSJ=_n('wx-scope')
_rz(z,hSJ,'wx:scope-data',17,e,s,gg)
var oTJ=_n('view')
_rz(z,oTJ,'class',18,e,s,gg)
var oVJ=_mz(z,'article-author',['bizId',19,'bizType',1,'memberInfo',2],[],e,s,gg)
_(oTJ,oVJ)
var lWJ=_v()
_(oTJ,lWJ)
var aXJ=function(eZJ,tYJ,b1J,gg){
var x3J=_n('carshow-card')
_rz(z,x3J,'itemdata',24,eZJ,tYJ,gg)
_(b1J,x3J)
return b1J
}
lWJ.wxXCkey=4
_2z(z,22,aXJ,e,s,gg,lWJ,'item','index','index')
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,25,e,s,gg)){cUJ.wxVkey=1
var o4J=_n('resources-banner')
_rz(z,o4J,'clientType',26,e,s,gg)
_(cUJ,o4J)
var f5J=_n('ad-wx-banner')
_(cUJ,f5J)
var c6J=_mz(z,'interactive-fixed',['bind:collect',27,'bind:like',1,'bind:share',2,'bizId',3,'bizType',4,'collectStatus',5,'dataType',6,'id',7,'likeStatus',8],[],e,s,gg)
_(cUJ,c6J)
}
var h7J=_n('app-guide-addrule')
_(oTJ,h7J)
var o8J=_n('app-inquiry')
_rz(z,o8J,'id',36,e,s,gg)
_(oTJ,o8J)
var c9J=_n('app-user-login')
_rz(z,c9J,'id',37,e,s,gg)
_(oTJ,c9J)
cUJ.wxXCkey=1
cUJ.wxXCkey=3
_(hSJ,oTJ)
_(tKJ,hSJ)
}
var o0J=_n('app-privacy-setting')
_rz(z,o0J,'id',38,e,s,gg)
_(r,o0J)
lIJ.wxXCkey=1
lIJ.wxXCkey=3
aJJ.wxXCkey=1
aJJ.wxXCkey=3
tKJ.wxXCkey=1
tKJ.wxXCkey=3
tKJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/carshow/carshow.wxml'] = [$gwx7_XC_32, './detailpackage/pages/carshow/carshow.wxml'];else __wxAppCode__['detailpackage/pages/carshow/carshow.wxml'] = $gwx7_XC_32( './detailpackage/pages/carshow/carshow.wxml' );
	;__wxRoute = "detailpackage/pages/carshow/carshow";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/carshow/carshow.js";define("detailpackage/pages/carshow/carshow.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/objectSpread2"),r=u(require("../../../service/collect.js")),n=u(require("../../../requests/request.js")),i=u(require("../../../utils/debounce.js")),o=u(require("../../../utils/dayjs.js")),c=u(require("../../../utils/util.js")),s=require("../../../service/like.js"),l=require("../../../service/getWxCode.js");function u(e){return e&&e.__esModule?e:{default:e}}function d(e){return e.replace(/\<br[ ]*\/{0,1}\>|[ ]{0,}/gi,"")}Page({__observerCard:"",data:{pageNoData:!1,navSlotShow:!1,navSlotShowHeight:128,objectid:0,articleTitle:"",articleContent:"",contentCards:[],memberInfo:null,forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"},wxScopeData:null,bottomDataShow:!1,likeData:null,collectStatus:null,webUrl:""},onLoad:function(e){var t=this;if(getApp().globalCurrentPageStatus())getApp().globalCutOutShareAction(this);else{var r=(e=c.default.handleParameters(e)).objectid||e.id;this.setData({objectid:parseInt(r)},(function(){t.getArticleDetail()})),getApp().AH_STAT.Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_chejiahao_chedan_pv",a(a({},e),{},{objectid:r})),1036==getApp().globalData.scene&&getApp().AH_STAT.Event.stat("evt","show","share_chejiahao_chedan",{fromsource:20030})}},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,r=c.default.setQueryParam({objectid:t,sendfrom:"wechat"}),n=getApp().globalIsPc()&&a.imageUrl&&"-1"!=a.imageUrl;return getApp().globalShareAction({title:a.title?"汽车资讯："+a.title:"",imageUrl:n?a.imageUrl:a.imageUrlResult,path:"/detailpackage/pages/carshow/carshow".concat(r)})},onShareTimeline:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,r=c.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:a.title?"汽车资讯："+a.title:"",imageUrl:getApp().globalIsPc()?a.imageUrl:a.imageUrlResult,query:r})},onPageScroll:function(e){var t=this.data,a=t.navSlotShow,r=t.navSlotShowHeight;e.scrollTop>r&&!a&&this.setData({navSlotShow:!0}),e.scrollTop<=r&&a&&this.setData({navSlotShow:!1})},likeClick:(0,i.default)(function(){var a=t(e().mark((function t(a){var r,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,n=r.objectid,!r.likeData.status){e.next=3;break}return e.abrupt("return");case 3:return 12,e.next=6,(0,s.likeAction)({bizId:n,bizType:12});case 6:if("toLogin"!==e.sent){e.next=9;break}return e.abrupt("return");case 9:this.setData({likeData:{status:!0}}),this.selectComponent("#interactiveFixed").likeSuccess();case 12:case"end":return e.stop()}}),t,this)})));return function(e){return a.apply(this,arguments)}}(),300),collectClick:(0,i.default)(function(){var a=t(e().mark((function t(a){var n,i,o,c,s,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=this.data,i=n.webUrl,o=n.objectid,c=n.articleTitle,s=n.forwardInfo.imageUrl,14,e.next=4,r.default.put({imgurl:s,objtitle:c,objid:o,objurl:i,typeid:14});case 4:if("toLogin"!==(l=e.sent)){e.next=7;break}return e.abrupt("return");case 7:if(this.setData({collectStatus:l}),!l){e.next=12;break}return this.selectComponent("#interactiveFixed").collectSuccess(),e.abrupt("return");case 12:case"end":return e.stop()}}),t,this)})));return function(e){return a.apply(this,arguments)}}(),300),shareClick:(0,i.default)(function(){var a=t(e().mark((function t(a){var r,n=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return getApp().AH_STAT.Event.stat("evt","click","autowx_article_detail_dare_click"),e.next=3,(0,l.getWxCode)(25,this.data.objectid,{objid2:4});case 3:r=e.sent,this.setData({"sharePosterInfo.codeImg":r},(function(){n.selectComponent("#interactivePoster").handlePoster()}));case 5:case"end":return e.stop()}}),t,this)})));return function(e){return a.apply(this,arguments)}}(),300),getArticleDetail:function(){var a=this;return t(e().mark((function t(){var r,i,s,l,u,p,h,f,m,g,b,v,w,S,_;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=a.data.objectid,e.prev=1,e.next=4,n.default.getCheDanDetail({data:{infoId:r}});case 4:if(!(i=e.sent).returncode&&i.result){e.next=7;break}throw i;case 7:s=i.result,l=s.title,u=s.author,p=s.image,h=s.carmonads,f=s.publishtime,m=s.infostatistics,g=s.description,b=s.pcurl,v=s.ipprovince,w=c.default.handelViewCount(m.detailpv||0),S=(0,o.default)(f).format("YYYY-MM-DD"),_=d(g),a.data.webUrl=b,a.setData({articleTitle:l,articleContent:_,contentCards:(t=h,t.map((function(e){return{seriesId:e.seriesid,specId:e.specid,carName:e.specname?"".concat(e.brandname,"-").concat(e.seriesname,"-").concat(e.specname):"".concat(e.brandname,"-").concat(e.seriesname),score:e.score,originalPrice:e.fctprice,dealerPrice:e.dealerprice&&"暂无报价"!==e.dealerprice?e.dealerprice:0,cutPrice:e.offprice&&"0"!==e.offprice?e.offprice:0,seriesImage:e.img,description:d(e.recommendreason)}}))),memberInfo:{memberId:u.userid,avatar:u.avatar,nickname:u.nickname,publishtime:"".concat(w,"浏览 | ").concat(S),viewCountFormat:w,viewCountNum:m.detailpv||0,publishIpName:v},forwardInfo:{title:l,imageUrl:p?p.replace("/autohomecar__","/500x400_/autohomecar__"):"-1",imageUrlResult:p?p.replace("/autohomecar__","/500x400_/autohomecar__"):a.data.forwardInfo.imageUrlResult},bottomDataShow:!0},(function(){a.handleSEOData(i.result),a.handleLikeDataReturn(),a.handlecollectStatusReturn(),a.handleSharePosterInfo()})),e.next=18;break;case 15:e.prev=15,e.t0=e.catch(1),a.setData({pageNoData:!0});case 18:case"end":return e.stop()}var t}),t,null,[[1,15]])})))()},handleSEOData:function(e){var t=e.infoid,a=e.title,r=e.description,n=e.images,i=e.tags,o=e.newkeywords;try{var c={"@type":"general",uniq_id:"article_".concat(t),title:a,digest:r.substring(0,100),thumbs:n,tags:i?i.map((function(e){return e.tagname})):o?o.split("/"):[]};this.setData({wxScopeData:c})}catch(e){console.warn(e)}},handleLikeDataReturn:function(e){var t=this.data.objectid,a=(0,s.likeQueryStatus)({bizId:t,bizType:12});this.setData({likeData:{status:a}})},handlecollectStatusReturn:function(){var a=this;return t(e().mark((function t(){var n,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=a.data.objectid,14,e.next=4,r.default.selectList({objid:n,typeid:14});case 4:i=e.sent,a.setData({collectStatus:i});case 6:case"end":return e.stop()}}),t)})))()},handleSharePosterInfo:function(e){var t=this.data,a=t.articleTitle,r=t.articleContent,n=t.memberInfo,i=n.avatar,o=n.nickname,c=n.viewCountFormat,s=t.forwardInfo.imageUrl;this.setData({sharePosterInfo:{img:s,title:a,description:r.substring(0,100),author:o,viewcount:c,avatar:i||"https://x.autoimg.cn/space/images/head_120X120.gif",imgScale:!!s&&s.indexOf("/400x300_0_autohomecar__")>=0}})}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/carshow/carshow.js'});require("detailpackage/pages/carshow/carshow.js");$gwx7_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_33 || [];
function gz$gwx7_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'forwardInfo']]],[[6],[[7],[3,'forwardInfo']],[3,'imageUrl']]],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([[6],[[7],[3,'memberInfo']],[3,'nickname']])
Z([[7],[3,'bizType']])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[2,'?:'],[[6],[[7],[3,'showKeywords']],[1,0]],[[6],[[7],[3,'showKeywords']],[1,0]],[1,'']])
Z([[6],[[7],[3,'memberInfo']],[3,'viewCountNum']])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'sharePosterInfo']]])
Z([3,'article'])
Z([3,'interactivePoster'])
Z([[7],[3,'sharePosterInfo']])
Z([[7],[3,'objectid']])
Z([3,'fullScreenLoad'])
Z([3,'onScroll'])
Z([3,'onScrollBottom'])
Z([3,'scroll__view'])
Z([[7],[3,'intoView']])
Z([[2,'!'],[[7],[3,'pageDisableScrollY']]])
Z([1,true])
Z(z[17])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'navSlotShow']],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([3,'article-nav-info'])
Z([3,'center'])
Z(z[10])
Z(z[2])
Z([[7],[3,'memberInfo']])
Z(z[17])
Z(z[17])
Z([[7],[3,'pageNetworkFailed']])
Z([3,'reloadClick'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageNetworkFailed']]],[[7],[3,'pageNoData']]])
Z([3,'文章已删除'])
Z(z[10])
Z([[10],[[7],[3,'wxScopeData']]])
Z([3,'article-page'])
Z(z[27])
Z(z[10])
Z(z[2])
Z([[7],[3,'jointParams']])
Z(z[24])
Z([[6],[[7],[3,'jointList']],[3,'length']])
Z(z[2])
Z([[7],[3,'jointList']])
Z(z[37])
Z([[7],[3,'relatedSeriesId']])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([3,'6'])
Z(z[43])
Z([3,'article__contentbox'])
Z([[9],[[9],[[8],'wxParseData',[[6],[[7],[3,'article']],[3,'nodes']]],[[8],'moduleList',[[7],[3,'moduleList']]]],[[8],'videoInfo',[[7],[3,'videoInfo']]]])
Z([3,'wxParse'])
Z([[2,'>'],[[6],[[7],[3,'paginationOptions']],[3,'length']],[1,0]])
Z([3,'paginationClick'])
Z([[7],[3,'paginationCurrent']])
Z([[7],[3,'paginationOptions']])
Z([[7],[3,'bottomDataShow']])
Z([[6],[[7],[3,'showKeywords']],[3,'length']])
Z([3,'collectClick'])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z(z[10])
Z([3,'车家号长文'])
Z([[7],[3,'collectStatus']])
Z(z[2])
Z([[6],[[7],[3,'likeData']],[3,'status']])
Z(z[43])
Z([[7],[3,'relatedSeriesIds']])
Z(z[10])
Z(z[2])
Z(z[44])
Z([[6],[[7],[3,'cityInfo']],[3,'cityname']])
Z([3,'relevantSeries'])
Z([3,'detailInquiryInfo'])
Z(z[65])
Z(z[17])
Z(z[44])
Z([3,'102'])
Z(z[2])
Z(z[43])
Z(z[10])
Z(z[2])
Z(z[44])
Z([[7],[3,'isBusiness']])
Z([[7],[3,'orientSetting']])
Z([[6],[[7],[3,'cityInfo']],[3,'provinceid']])
Z(z[65])
Z([[7],[3,'articleTitle']])
Z([3,'activityOpenFloat'])
Z([1,false])
Z([[7],[3,'taskType']])
Z([3,'adunit-dec975cb45d654d0'])
Z([3,'sendCommentCount'])
Z(z[2])
Z([3,'commentlist'])
Z(z[10])
Z([3,'carClick'])
Z(z[56])
Z([3,'commentClick'])
Z([3,'toCommentbar'])
Z(z[57])
Z(z[58])
Z(z[10])
Z(z[60])
Z(z[61])
Z([[7],[3,'commentCount']])
Z(z[2])
Z([3,'interactiveFixed'])
Z(z[63])
Z(z[43])
Z([3,'topic-news'])
Z(z[54])
Z([3,'appInquiry'])
Z([[2,'&&'],[[7],[3,'relatedSeriesIds']],[[7],[3,'detailLookItem']]])
Z(z[10])
Z(z[2])
Z(z[44])
Z(z[69])
Z([3,'detailInquiry'])
Z(z[81])
Z([[7],[3,'detailLookItem']])
Z(z[70])
Z(z[17])
Z(z[65])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([1,5400])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_33=true;
var x=['./detailpackage/pages/chejiahao-article/index.wxml','../../wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_33_1()
var aBK=e_[x[0]].i
_ai(aBK,x[1],e_,x[0],2,2)
var tCK=_v()
_(r,tCK)
if(_oz(z,0,e,s,gg)){tCK.wxVkey=1
var xGK=_mz(z,'interactive-forward',['authorName',1,'bizType',1,'cover',2,'labelName',3,'viewCount',4],[],e,s,gg)
_(tCK,xGK)
}
var eDK=_v()
_(r,eDK)
if(_oz(z,6,e,s,gg)){eDK.wxVkey=1
var oHK=_mz(z,'interactive-poster',['bizType',7,'id',1,'sharedata',2],[],e,s,gg)
_(eDK,oHK)
}
var bEK=_v()
_(r,bEK)
if(_oz(z,10,e,s,gg)){bEK.wxVkey=1
var fIK=_n('app-full-screen')
_rz(z,fIK,'bind:load',11,e,s,gg)
_(bEK,fIK)
}
var cJK=_mz(z,'scroll-view',['bindscroll',12,'bindscrolltolower',1,'class',2,'scrollIntoView',3,'scrollY',4],[],e,s,gg)
var cMK=_mz(z,'app-navigation',['back',17,'home',1],[],e,s,gg)
var oNK=_v()
_(cMK,oNK)
if(_oz(z,19,e,s,gg)){oNK.wxVkey=1
var lOK=_mz(z,'view',['class',20,'slot',1],[],e,s,gg)
var aPK=_mz(z,'article-author',['bizId',22,'bizType',1,'memberInfo',2,'nav',3,'noExt',4],[],e,s,gg)
_(lOK,aPK)
_(oNK,lOK)
}
oNK.wxXCkey=1
oNK.wxXCkey=3
_(cJK,cMK)
var hKK=_v()
_(cJK,hKK)
if(_oz(z,27,e,s,gg)){hKK.wxVkey=1
var tQK=_n('app-network-failed')
_rz(z,tQK,'bind:reload',28,e,s,gg)
_(hKK,tQK)
}
var oLK=_v()
_(cJK,oLK)
if(_oz(z,29,e,s,gg)){oLK.wxVkey=1
var eRK=_n('page-nodata')
_rz(z,eRK,'text',30,e,s,gg)
_(oLK,eRK)
}
else if(_oz(z,31,e,s,gg)){oLK.wxVkey=2
var bSK=_n('wx-scope')
_rz(z,bSK,'wx:scope-data',32,e,s,gg)
var oTK=_mz(z,'view',['class',33,'hidden',1],[],e,s,gg)
var cXK=_mz(z,'article-author',['bizId',35,'bizType',1,'jointParams',2,'memberInfo',3],[],e,s,gg)
_(oTK,cXK)
var xUK=_v()
_(oTK,xUK)
if(_oz(z,39,e,s,gg)){xUK.wxVkey=1
var hYK=_mz(z,'joint-creation',['bizType',40,'jointList',1,'jointParams',2],[],e,s,gg)
_(xUK,hYK)
}
var oVK=_v()
_(oTK,oVK)
if(_oz(z,43,e,s,gg)){oVK.wxVkey=1
var oZK=_mz(z,'resources-banner',['cityId',44,'placeId',1,'seriesId',2],[],e,s,gg)
_(oVK,oZK)
}
var c1K=_n('view')
_rz(z,c1K,'class',47,e,s,gg)
var l3K=_v()
_(c1K,l3K)
var a4K=_oz(z,49,e,s,gg)
var t5K=_gd(x[0],a4K,e_,d_)
if(t5K){
var e6K=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
l3K.wxXCkey=3
t5K(e6K,e6K,l3K,gg)
gg.f=cur_globalf
}
else _w(a4K,x[0],6,1722)
var o2K=_v()
_(c1K,o2K)
if(_oz(z,50,e,s,gg)){o2K.wxVkey=1
var b7K=_mz(z,'article-pagination',['bind:change',51,'current',1,'options',2],[],e,s,gg)
_(o2K,b7K)
}
o2K.wxXCkey=1
o2K.wxXCkey=3
_(oTK,c1K)
var fWK=_v()
_(oTK,fWK)
if(_oz(z,54,e,s,gg)){fWK.wxVkey=1
var o8K=_v()
_(fWK,o8K)
if(_oz(z,55,e,s,gg)){o8K.wxVkey=1
}
var o0K=_mz(z,'article-doc-option',['like',-1,'bind:collect',56,'bind:like',1,'bind:share',2,'bizId',3,'bizType',4,'collectStatus',5,'data-type',6,'likeStatus',7,'relatedSeriesId',8],[],e,s,gg)
_(fWK,o0K)
var x9K=_v()
_(fWK,x9K)
if(_oz(z,65,e,s,gg)){x9K.wxVkey=1
var fAL=_mz(z,'relevant-car',['bizId',66,'bizType',1,'cityid',2,'cityname',3,'id',4,'otherRelevantId',5,'seriesIds',6,'showPrivacyPopup',7],[],e,s,gg)
_(x9K,fAL)
}
var cBL=_mz(z,'resources-banner',['cityId',74,'clientType',1],[],e,s,gg)
_(fWK,cBL)
var hCL=_mz(z,'article-guide-add',['biztype',76,'seriesid',1],[],e,s,gg)
_(fWK,hCL)
var oDL=_mz(z,'recommend-about',['bizId',78,'bizType',1,'cityid',2,'isBusiness',3,'orientSetting',4,'provinceid',5,'seriesIds',6,'title',7],[],e,s,gg)
var cEL=_mz(z,'activity-open-float',['id',86,'isFixed',1,'taskType',2],[],e,s,gg)
_(oDL,cEL)
_(fWK,oDL)
var oFL=_n('ad-wx-banner')
_rz(z,oFL,'unitId',89,e,s,gg)
_(fWK,oFL)
var lGL=_mz(z,'comment-list',['bind:sendCommentCount',90,'bizType',1,'id',2,'objectid',3],[],e,s,gg)
_(fWK,lGL)
var aHL=_mz(z,'interactive-fixed',['bind:car',94,'bind:collect',1,'bind:comment',2,'bind:commentFix',3,'bind:like',4,'bind:share',5,'bizId',6,'bizType',7,'collectStatus',8,'commentCount',9,'dataType',10,'id',11,'likeStatus',12,'relatedSeriesId',13,'theme',14],[],e,s,gg)
_(fWK,aHL)
o8K.wxXCkey=1
x9K.wxXCkey=1
x9K.wxXCkey=3
}
xUK.wxXCkey=1
xUK.wxXCkey=3
oVK.wxXCkey=1
oVK.wxXCkey=3
fWK.wxXCkey=1
fWK.wxXCkey=3
_(bSK,oTK)
_(oLK,bSK)
}
hKK.wxXCkey=1
hKK.wxXCkey=3
oLK.wxXCkey=1
oLK.wxXCkey=3
oLK.wxXCkey=3
_(r,cJK)
var oFK=_v()
_(r,oFK)
if(_oz(z,109,e,s,gg)){oFK.wxVkey=1
var eJL=_n('app-guide-addrule')
_(oFK,eJL)
var bKL=_n('app-inquiry')
_rz(z,bKL,'id',110,e,s,gg)
_(oFK,bKL)
var tIL=_v()
_(oFK,tIL)
if(_oz(z,111,e,s,gg)){tIL.wxVkey=1
var oLL=_mz(z,'detail-inquiry',['bizId',112,'bizType',1,'cityid',2,'cityname',3,'id',4,'isBusiness',5,'itemInfo',6,'otherRelevantId',7,'scrollPage',8,'seriesIds',9],[],e,s,gg)
_(tIL,oLL)
}
var xML=_mz(z,'app-user-login',['bind:success',122,'id',1,'zIndex',2],[],e,s,gg)
_(oFK,xML)
tIL.wxXCkey=1
tIL.wxXCkey=3
}
var oNL=_n('app-privacy-setting')
_rz(z,oNL,'id',125,e,s,gg)
_(r,oNL)
var fOL=_mz(z,'app-privacy-policy',['id',126,'zIndex',1],[],e,s,gg)
_(r,fOL)
tCK.wxXCkey=1
tCK.wxXCkey=3
eDK.wxXCkey=1
eDK.wxXCkey=3
bEK.wxXCkey=1
bEK.wxXCkey=3
oFK.wxXCkey=1
oFK.wxXCkey=3
aBK.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/chejiahao-article/index.wxml'] = [$gwx7_XC_33, './detailpackage/pages/chejiahao-article/index.wxml'];else __wxAppCode__['detailpackage/pages/chejiahao-article/index.wxml'] = $gwx7_XC_33( './detailpackage/pages/chejiahao-article/index.wxml' );
	;__wxRoute = "detailpackage/pages/chejiahao-article/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/chejiahao-article/index.js";define("detailpackage/pages/chejiahao-article/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=m(require("../../utils/handleArticleParagraph.js")),r=m(require("../../../service/location.js")),n=m(require("../../../service/collect.js")),s=m(require("../../../requests/request.js")),o=m(require("../../../utils/debounce.js")),c=m(require("../../../service/user.js")),l=m(require("../../../utils/util.js")),u=m(require("../../wxParse/html2json.js")),d=m(require("../../wxParse/wxParse.js")),h=m(require("../../../service/getSetting.js")),p=require("../../wxParse/customTool.js"),g=require("../../../service/like.js"),f=require("../../../service/getWxCode.js"),v=m(require("../../wxParse/be-content-video"));function m(e){return e&&e.__esModule?e:{default:e}}var b,k,w="",_=getApp().globalData.navigationBarHeight;Page({behaviors:[v.default],__loginBackFuncName:"",__observerCard:"",__apiResult:null,data:{pageNetworkFailed:!1,pageNoData:!1,navSlotShow:!1,navSlotShowHeight:128,bizType:12,objectid:0,articleTitle:"",articleDescription:"",memberInfo:null,showKeywords:[],relatedSeriesId:0,relatedSeriesIds:"",relatedSeriesInfo:null,article:null,videoInfo:null,moduleList:null,articleVoids:null,articlePkids:null,paginationCurrent:0,paginationOptions:[],readEndRportData:"",forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"},wxScopeData:null,cityInfo:null,bottomDataShow:!1,likeData:null,collectStatus:null,relatedSeriesIsShow:!1,webUrl:"",detailLookItem:null,intoView:"",navigationBarHeight:_,taskType:0,jointList:[],pageDisableScrollY:!1,jointParams:{},orientSetting:!0},onLoad:(k=a(e().mark((function a(i){var r,n,s,o=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this._isFirst=!0,!getApp().globalCurrentPageStatus()){e.next=4;break}return getApp().globalCutOutShareAction(this),e.abrupt("return");case 4:return i=l.default.handleParameters(i),r=i.objectid||i.articleid,this.data.objectid=parseInt(r),n=i.tasktype||0,e.next=10,(0,h.default)();case 10:s=e.sent,this.setData({objectid:parseInt(r),taskType:n,orientSetting:1==s},(function(){o.getArticleDetail()}));try{this.data.readEndRportData=i.overobj?JSON.parse(i.overobj):""}catch(e){}getApp().AH_STAT.Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_chejiahao_long_pv",t(t({},i),{},{objectid:r})),1036==getApp().globalData.scene&&getApp().AH_STAT.Event.stat("evt","show","share_chejiahao");case 16:case"end":return e.stop()}}),a,this)}))),function(e){return k.apply(this,arguments)}),onReady:function(){},onShow:(b=a(e().mark((function a(){var i,n,s,o,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.data,n=i.selcity,s=i.cityInfo,!n){e.next=7;break}if(n.id!==s.cityid){e.next=4;break}return e.abrupt("return");case 4:this.setData({cityInfo:t(t({},s),{},{cityid:n.id,cityname:n.name,provinceid:n.provinceid}),selcity:""}),e.next=12;break;case 7:if(this._isFirst){e.next=12;break}return e.next=10,r.default.getArea();case 10:o=e.sent,this.prevCityId!=o.cityid&&this.setData({cityInfo:o});case 12:this._isFirst=!1,getApp().AH_STAT.pvBegin("view/article/show"),(w=this.options.m?"view/share/chejiahaoarticle/moments":"view/article/chejiahao")&&getApp().AH_STAT.pvBegin(w),this.__loginBackFuncName&&("refreshVotes"===this.__loginBackFuncName&&(this.data.articleVoids&&this.getVoteList(this.data.articleVoids,0),this.data.articlePkids&&this.getVoteList(this.data.articlePkids,1)),["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)&&(l=c.default.getUser())&&l.userid&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="");case 17:case"end":return e.stop()}}),a,this)}))),function(){return b.apply(this,arguments)}),onHide:function(){this.prevCityId=this.data.cityInfo?this.data.cityInfo.cityid:0,getApp().AH_STAT.pvEnd("view/article/show"),w&&getApp().AH_STAT.pvEnd(w)},onUnload:function(){getApp().AH_STAT.pvEnd("view/article/show"),w&&getApp().AH_STAT.pvEnd(w),this.__observerCard&&this.__observerCard.disconnect()},onShareAppMessage:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,i=l.default.setQueryParam({objectid:t,sendfrom:"wechat"}),r=getApp().globalIsPc()&&a.imageUrl&&"-1"!=a.imageUrl;return getApp().globalShareAction({title:a.title,imageUrl:r?a.imageUrl:a.imageUrlResult,path:"/detailpackage/pages/chejiahao-article/index".concat(i)})},onShareTimeline:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,i=l.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:a.title,imageUrl:getApp().globalIsPc()?a.imageUrl:a.imageUrlResult,query:i})},onScroll:function(e){var t=this.data,a=t.navSlotShow,i=t.navSlotShowHeight,r=0;try{r=e.detail.scrollTop}catch(e){console.error(e)}r>i&&!a&&this.setData({navSlotShow:!0}),r<=i&&a&&this.setData({navSlotShow:!1})},reloadClick:function(){var e=this;this.setData({pageNetworkFailed:!1,pageNoData:!1},(function(){e.onLoad(e.options)}))},loginSuccessClick:function(){this.__loginBackFuncName&&("refreshVotes"===this.__loginBackFuncName&&(this.data.articleVoids&&this.getVoteList(this.data.articleVoids,0),this.data.articlePkids&&this.getVoteList(this.data.articlePkids,1)),["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="")},customLinkClick:(0,o.default)((function(e){var t=e.currentTarget.dataset,a=t.type,i=t.seriesid,r=t.linkid;"series"===a&&wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(i)}),"config"===a&&(getApp().AH_STAT.Event.stat("evt","click","wenzhangchaolian-xunjia-second-click"),wx.navigateTo({url:"/view/series/config?seriesid=".concat(i)})),"inquiry"===a&&(getApp().AH_STAT.Event.stat("evt","click","wenzhangchaolian-xunjia-first-click"),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:r,seriesid:i}),getApp().inquiry({linkid:r,seriesid:i}))})),likeClick:(0,o.default)(a(e().mark((function t(){var a,i,r,n,s,o=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data,i=a.bizType,r=a.objectid,!a.likeData.status){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,g.likeAction)({bizId:r,bizType:i});case 5:if("toLogin"!==(n=e.sent)){e.next=9;break}return this.__loginBackFuncName="likeClick",e.abrupt("return");case 9:n&&this.selectComponent("#interactiveFixed").likeSuccess(),s=setTimeout((function(){clearTimeout(s),o.handleLikeDataReturn()}),300);case 11:case"end":return e.stop()}}),t,this)}))),300),collectClick:(0,o.default)(a(e().mark((function t(){var a,i,r,s,o,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=this.data,i=a.webUrl,r=a.objectid,s=a.articleTitle,o=a.article.imageUrls,e.next=3,n.default.put({imgurl:o&&o.length?o[0]:"",objtitle:s,objid:r,objurl:i,typeid:5,subtype:12});case 3:if("toLogin"!==(c=e.sent)){e.next=6;break}return e.abrupt("return");case 6:if(this.setData({collectStatus:c}),!c){e.next=11;break}return this.selectComponent("#interactiveFixed").collectSuccess(),e.abrupt("return");case 11:case"end":return e.stop()}}),t,this)}))),300),shareClick:(0,o.default)(a(e().mark((function t(){var a,i,r,n=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=this.data.bizType,i=1,[12,14].includes(a)&&(i=4),e.next=5,(0,f.getWxCode)(i,this.data.objectid);case 5:r=e.sent,this.setData({"sharePosterInfo.codeImg":r},(function(){n.selectComponent("#interactivePoster").handlePoster()}));case 7:case"end":return e.stop()}}),t,this)}))),300),carClick:(0,o.default)(a(e().mark((function t(){var a,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data.detailLookItem,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:a.LINKID,seriesid:a.id,specid:a.specid}),i=this.selectComponent("#detailInquiry")){e.next=6;break}return console.error("未获取到看车组件实例"),e.abrupt("return");case 6:i.showClick(!0);case 7:case"end":return e.stop()}}),t,this)}))),300),getArticleDetail:function(){var t=this;return a(e().mark((function a(){var r,n,o,h,g,f,v,m,b,k,w,_,S,y,A,x,T,I,j,D,C,P,R,q,N,L,H,U,E,F,B,V,z,O,K;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.data,n=r.bizType,o=r.objectid,h=r.paginationCurrent,g=1,[12,14].includes(n)&&(g=4),e.prev=3,f={type:g,articleid:o,currpage:h},(v=c.default.getUser())&&v.userid&&(f.userId=v.userid),e.next=9,s.default.getArticleDetailById({data:f});case 9:if(!(m=e.sent).returncode&&m.result){e.next=12;break}throw m;case 12:if(b=m.result,k=b.infotype,w=b.title,_=b.avatar,S=b.authorid,y=b.authorname,A=b.publishtime,x=b.lookcount,T=b.seriesids,I=b.seriesIds,j=b.titleList,D=b.endPage,C=b.pcurl,P=b.webUrl,R=b.showKeywords,q=b.ipprovince,N=b.isbusiness,L=b.contenttype,H=b.unionAuthorsList,U=m.result.content,4!==g||1===k){e.next=19;break}return 2===k&&wx.redirectTo({url:"/detailpackage/pages/lighttext/lighttext?id=".concat(o,"&type=4")}),3===k&&wx.redirectTo({url:"/detailpackage/pages/chejiahao-video/index?objectid=".concat(o)}),7===k&&wx.redirectTo({url:"/detailpackage/pages/carshow/carshow?id=".concat(o,"&type=4")}),e.abrupt("return");case 19:t.__apiResult=m.result,F=(E=I||T)?E.split(",")[0]:0,t.data.webUrl=C||P,t.articleParagraph=new i.default({bizType:n,self:t,bizId:o,infoType:k,seriesIds:E});try{wx.setNavigationBarTitle({title:"".concat(w)})}catch(e){console.error(e)}B=!1,(N||L)&&(B=!0),H&&H.length&&t.getFollowRelation(H,m.result),t.setData({articleTitle:w,relatedSeriesIds:E,relatedSeriesId:F,isBusiness:B,showKeywords:R?R.split(","):[],memberInfo:{memberId:S,avatar:_||"https://x.autoimg.cn/space/images/head_120X120.gif",nickname:y,publishtime:"".concat(l.default.handelViewCount(x),"浏览 | ").concat(A),viewCount:l.default.handelViewCount(x),viewCountNum:x,publishIpName:q},paginationCurrent:h||(D?D-1:0),paginationOptions:j||[],articleVoids:m.result.voids||[],articlePkids:m.result.pkids||[],forwardInfo:{title:"汽车资讯："+w,imageUrl:m.result.img?m.result.img:"-1",imageUrlResult:m.result.img?m.result.img:t.data.forwardInfo.imageUrlResult}}),V=(0,p.removeHtmlUnlawfulContent)(U),z=u.default.html2json(V,"article"),O=(0,p.handleHtml2jsonResult)(z,o,12);try{K=(0,p.removeHTMLTag)(V),t.data.articleDescription=K}catch(e){console.error(e)}d.default.wxParse("article","original",O,t,0,(function(){t.observeParagraph(),t.addObserverReadEnd()})),e.next=40;break;case 36:e.prev=36,e.t0=e.catch(3),console.error(e.t0),t.setData({pageNetworkFailed:e.t0.returncode&&e.t0.returncode<0,pageNoData:!0});case 40:return e.prev=40,t.handleSEOData(t.__apiResult),t.handleCityDataReturn(t.__apiResult),e.finish(40);case 44:case"end":return e.stop()}}),a,null,[[3,36,40,44]])})))()},getFollowRelation:function(i,r){var n=this;return a(e().mark((function a(){var o,c,l,u,d,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=wx.getStorageSync("cachekey.userinfo"),c=i.map((function(e){return e.authorid})),e.prev=2,l={userIds:c.toString(),auth:o&&o.data?o.data.session:""},e.next=6,s.default.getUserInfos({data:l});case 6:if(!(u=e.sent).returncode&&u.result){e.next=9;break}throw u;case 9:d=u.result,i.forEach((function(e,a){d.forEach((function(r){e.authorid==r.userId&&(i[a]=t(t({},e),r))}))})),h={objectid:n.data.objectid||-1,author_id:r.authorid||-1,user_id:o&&o.data?o.data.userid:-1,seriesid:r.seriesIds||r.seriesids||-1,sourceid:-1,coop_id:c.toString()||-1,pvid:-1},getApp().AH_STAT.Event.stat("evt","show","article_detail_cooperator_show",t({},h)),n.setData({jointList:i,jointParams:h}),e.next=19;break;case 16:e.prev=16,e.t0=e.catch(2),console.log(e.t0);case 19:case"end":return e.stop()}}),a,null,[[2,16]])})))()},observeParagraph:function(){var e=this;this.__observerParagrah=wx.createIntersectionObserver(this,{thresholds:[0],observeAll:!0}),this.__observerParagrah.relativeToViewport({top:-100,bottom:-100}).observe(".wxParse-p",(function(t){var a=t.dataset.paraid;a&&(0!=t.intersectionRatio?e.articleParagraph.showClick(a,t.time):e.articleParagraph.hideClick(a,t.time))}))},addObserverReadEnd:function(){var e=this,t=this.data.readEndRportData;t&&(this.__observerCard=wx.createIntersectionObserver(),this.__observerCard.relativeToViewport({bottom:0}).observe("#articleEnd",(function(a){0!=a.intersectionRatio&&(getApp().AH_STAT.Event.stat("evt","click","recm_end_read_click",t),e.__observerCard.disconnect())})))},handleSEOData:function(e){if(e){var t=e.id,a=e.title,i=e.description,r=e.thumbnailimg,n=e.newkeywords;try{var s={"@type":"general",uniq_id:"article_".concat(t),title:a,digest:i.substring(0,100),thumbs:[r],tags:n.split(",")};this.setData({wxScopeData:s})}catch(e){console.warn(e)}}},handleCityDataReturn:function(e){var t=this;e&&r.default.getArea().then((function(a){t.setData({cityInfo:JSON.parse(JSON.stringify(a)),bottomDataShow:!0},(function(){t.handleLikeDataReturn(e),t.handlecollectStatusReturn(),t.handleSharePosterInfo()}))}))},handleLikeDataReturn:function(){var t=this;return a(e().mark((function a(){var i,r,n,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.data,r=i.bizType,n=i.objectid,e.next=3,(0,g.likeQueryDataByAPI)({bizId:n,bizType:r});case 3:s=e.sent,t.setData({likeData:s});case 5:case"end":return e.stop()}}),a)})))()},handlecollectStatusReturn:function(){var t=this;return a(e().mark((function a(){var i,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.data.objectid,e.next=3,n.default.selectList({objid:i,typeid:5});case 3:r=e.sent,t.setData({collectStatus:r});case 5:case"end":return e.stop()}}),a)})))()},handleSharePosterInfo:function(){var e=this.data,t=e.articleTitle,a=e.articleDescription,i=e.memberInfo,r=i.avatar,n=i.nickname,s=i.viewCount,o=e.forwardInfo.imageUrl,c=a.substring(0,100);this.setData({sharePosterInfo:{title:t,description:c,img:o,author:n,viewcount:s,avatar:r||"https://x.autoimg.cn/space/images/head_120X120.gif",imgScale:!!o&&o.indexOf("/400x300_0_autohomecar__")>=0}})},onScrollBottom:function(e){console.log("到底啦~");var t=this.selectComponent("#commentlist");t&&t.getCommentData&&t.getCommentData()},sendCommentCount:function(e){var t=e.detail;this.setData({commentCount:t})},toCommentbar:function(){this.setData({intoView:"reply-anchor-point"})},commentClick:(0,o.default)((function(e){this.selectComponent("#commentlist").clickReply(e)}),300),loginSuccessSendReyly:function(){this.selectComponent("#commentlist").loginSuccSending()}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/chejiahao-article/index.js'});require("detailpackage/pages/chejiahao-article/index.js");$gwx7_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_34 || [];
function gz$gwx7_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'forwardInfo']]],[[6],[[7],[3,'forwardInfo']],[3,'imageUrl']]],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([[6],[[7],[3,'memberInfo']],[3,'nickname']])
Z([[7],[3,'bizType']])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[2,'?:'],[[6],[[6],[[7],[3,'wxScopeData']],[3,'tags']],[1,0]],[[6],[[6],[[7],[3,'wxScopeData']],[3,'tags']],[1,0]],[1,'']])
Z([[6],[[7],[3,'sharePosterInfo']],[3,'viewcountNum']])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'sharePosterInfo']]])
Z([3,'playClick'])
Z([3,'pauseClick'])
Z([3,'article'])
Z([3,'interactivePoster'])
Z([[7],[3,'sharePosterInfo']])
Z([[7],[3,'objectid']])
Z([3,'fullScreenLoad'])
Z([[7],[3,'pageNetworkFailed']])
Z([3,'reloadClick'])
Z([1,true])
Z([3,'transparent'])
Z(z[16])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'navSlotShow']],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([3,'article-nav-info'])
Z([3,'center'])
Z([3,'followClick'])
Z(z[12])
Z(z[2])
Z([[7],[3,'memberInfo']])
Z(z[16])
Z(z[16])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageNetworkFailed']]],[[7],[3,'pageNoData']]])
Z([3,'视频已删除'])
Z(z[12])
Z([[10],[[7],[3,'wxScopeData']]])
Z([3,'article-page'])
Z(z[14])
Z([3,'video__box'])
Z([3,'article__videowrap'])
Z([[2,'||'],[[2,'!'],[[7],[3,'videoData']]],[[2,'!'],[[6],[[7],[3,'videoData']],[3,'isPlayed']]]])
Z(z[16])
Z([3,'videoAdClose'])
Z([3,'videoAdError'])
Z([3,'videoAdLoad'])
Z([3,'videoAdPlay'])
Z([3,'playEndClick'])
Z([3,'videoFullScreenChange'])
Z([3,'bindwaiting'])
Z([3,'article__videoposter'])
Z([3,'videoObj'])
Z([[6],[[7],[3,'videoData']],[3,'cover']])
Z([[6],[[6],[[6],[[7],[3,'videoData']],[3,'copies']],[[2,'-'],[[6],[[6],[[7],[3,'videoData']],[3,'copies']],[3,'length']],[1,1]]],[3,'playurl']])
Z([3,'adunit-33eef8a19546337d'])
Z([[2,'&&'],[[7],[3,'videoFullScreen']],[[7],[3,'relatedSeriesId']]])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([[7],[3,'relatedSeriesId']])
Z([3,'tabs'])
Z([3,'selectTab'])
Z([a,[3,'tabs__text '],[[2,'?:'],[[2,'=='],[[7],[3,'currentTab']],[1,1]],[1,'select__tabs'],[1,'']]])
Z([1,1])
Z([[2,'=='],[[7],[3,'currentTab']],[1,1]])
Z(z[54])
Z([a,z[55][1],[[2,'?:'],[[2,'=='],[[7],[3,'currentTab']],[1,2]],[1,'select__tabs'],[1,'']],[3,' ']])
Z([1,2])
Z([[7],[3,'commentCount']])
Z([[2,'=='],[[7],[3,'currentTab']],[1,2]])
Z([[2,'!='],[[7],[3,'currentTab']],[1,1]])
Z(z[22])
Z(z[12])
Z(z[2])
Z([[7],[3,'jointParams']])
Z(z[25])
Z(z[16])
Z([1,false])
Z([[6],[[7],[3,'jointList']],[3,'length']])
Z(z[2])
Z([[7],[3,'jointList']])
Z(z[67])
Z([3,'showSubtitle'])
Z([3,'article__title__img__box'])
Z([[2,'!'],[[7],[3,'showTitle']]])
Z([[7],[3,'showTitle']])
Z(z[78])
Z([3,'likeClick'])
Z(z[12])
Z(z[2])
Z([[6],[[7],[3,'likeData']],[3,'count']])
Z([[6],[[7],[3,'likeData']],[3,'status']])
Z([3,'article__author__record'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'nav']]],[[2,'!'],[[7],[3,'noExt']]]])
Z([[6],[[7],[3,'memberInfo']],[3,'publishIpName']])
Z([[7],[3,'bottomDataShow']])
Z([3,'collectClick'])
Z(z[80])
Z([3,'shareClick'])
Z(z[12])
Z([3,'车家号视频'])
Z([[7],[3,'collectStatus']])
Z(z[2])
Z(z[84])
Z(z[52])
Z([[7],[3,'relatedSeriesIds']])
Z(z[12])
Z(z[2])
Z(z[51])
Z([[6],[[7],[3,'cityInfo']],[3,'cityname']])
Z([3,'relevantSeries'])
Z([3,'detailInquiryInfo'])
Z(z[98])
Z(z[16])
Z(z[2])
Z(z[25])
Z(z[51])
Z([3,'102'])
Z(z[2])
Z(z[52])
Z([1,21])
Z(z[12])
Z(z[2])
Z(z[51])
Z([[7],[3,'isBusiness']])
Z([[7],[3,'orientSetting']])
Z([[6],[[7],[3,'cityInfo']],[3,'provinceid']])
Z(z[98])
Z([[7],[3,'articleTitle']])
Z([3,'activityOpenFloat'])
Z(z[70])
Z([[7],[3,'taskType']])
Z([3,'adunit-884cfaf57b21df49'])
Z([3,'sendCommentCount'])
Z([3,'toCommentPage'])
Z(z[2])
Z([3,'commentlist'])
Z(z[12])
Z([[7],[3,'showCommentList']])
Z([3,'carClick'])
Z(z[89])
Z([3,'commentClick'])
Z([3,'toCommentbar'])
Z(z[80])
Z(z[91])
Z(z[12])
Z(z[93])
Z(z[94])
Z(z[61])
Z(z[2])
Z([3,'interactiveFixed'])
Z(z[84])
Z(z[52])
Z([3,'topic-news'])
Z(z[88])
Z([3,'appInquiry'])
Z([[2,'&&'],[[7],[3,'relatedSeriesIds']],[[7],[3,'detailLookItem']]])
Z(z[12])
Z(z[2])
Z(z[51])
Z(z[102])
Z([3,'detailInquiry'])
Z(z[117])
Z([[7],[3,'detailLookItem']])
Z(z[103])
Z(z[98])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([1,5400])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_34=true;
var x=['./detailpackage/pages/chejiahao-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_34_1()
var hQL=_v()
_(r,hQL)
if(_oz(z,0,e,s,gg)){hQL.wxVkey=1
var tWL=_mz(z,'interactive-forward',['authorName',1,'bizType',1,'cover',2,'labelName',3,'viewCount',4],[],e,s,gg)
_(hQL,tWL)
}
var oRL=_v()
_(r,oRL)
if(_oz(z,6,e,s,gg)){oRL.wxVkey=1
var eXL=_mz(z,'interactive-poster',['bind:close',7,'bind:success',1,'bizType',2,'id',3,'sharedata',4],[],e,s,gg)
_(oRL,eXL)
}
var cSL=_v()
_(r,cSL)
if(_oz(z,12,e,s,gg)){cSL.wxVkey=1
var bYL=_n('app-full-screen')
_rz(z,bYL,'bind:load',13,e,s,gg)
_(cSL,bYL)
}
var oTL=_v()
_(r,oTL)
if(_oz(z,14,e,s,gg)){oTL.wxVkey=1
var oZL=_n('app-network-failed')
_rz(z,oZL,'bind:reload',15,e,s,gg)
_(oTL,oZL)
}
var x1L=_mz(z,'app-navigation',['back',16,'background',1,'home',2],[],e,s,gg)
var o2L=_v()
_(x1L,o2L)
if(_oz(z,19,e,s,gg)){o2L.wxVkey=1
var f3L=_mz(z,'view',['class',20,'slot',1],[],e,s,gg)
var c4L=_mz(z,'article-author',['bind:follow',22,'bizId',1,'bizType',2,'memberInfo',3,'nav',4,'noExt',5],[],e,s,gg)
_(f3L,c4L)
_(o2L,f3L)
}
o2L.wxXCkey=1
o2L.wxXCkey=3
_(r,x1L)
var lUL=_v()
_(r,lUL)
if(_oz(z,28,e,s,gg)){lUL.wxVkey=1
var h5L=_n('page-nodata')
_rz(z,h5L,'text',29,e,s,gg)
_(lUL,h5L)
}
else if(_oz(z,30,e,s,gg)){lUL.wxVkey=2
var o6L=_n('wx-scope')
_rz(z,o6L,'wx:scope-data',31,e,s,gg)
var c7L=_mz(z,'view',['class',32,'hidden',1],[],e,s,gg)
var o8L=_n('view')
_rz(z,o8L,'class',34,e,s,gg)
var l9L=_n('view')
_rz(z,l9L,'class',35,e,s,gg)
var a0L=_v()
_(l9L,a0L)
if(_oz(z,36,e,s,gg)){a0L.wxVkey=1
}
else{a0L.wxVkey=2
var tAM=_mz(z,'video',['autoplay',37,'bindadclose',1,'bindaderror',2,'bindadload',3,'bindadplay',4,'bindended',5,'bindfullscreenchange',6,'bindwaiting',7,'class',8,'id',9,'poster',10,'src',11,'unitId',12],[],e,s,gg)
var eBM=_v()
_(tAM,eBM)
if(_oz(z,50,e,s,gg)){eBM.wxVkey=1
var bCM=_mz(z,'video-full-screen-inquiry',['cityId',51,'seriesId',1],[],e,s,gg)
_(eBM,bCM)
}
eBM.wxXCkey=1
eBM.wxXCkey=3
_(a0L,tAM)
}
a0L.wxXCkey=1
a0L.wxXCkey=3
_(o8L,l9L)
var oDM=_n('view')
_rz(z,oDM,'class',53,e,s,gg)
var xEM=_mz(z,'view',['bindtap',54,'class',1,'data-current',2],[],e,s,gg)
var oFM=_v()
_(xEM,oFM)
if(_oz(z,57,e,s,gg)){oFM.wxVkey=1
}
oFM.wxXCkey=1
_(oDM,xEM)
var fGM=_mz(z,'view',['bindtap',58,'class',1,'data-current',2],[],e,s,gg)
var cHM=_v()
_(fGM,cHM)
if(_oz(z,61,e,s,gg)){cHM.wxVkey=1
}
var hIM=_v()
_(fGM,hIM)
if(_oz(z,62,e,s,gg)){hIM.wxVkey=1
}
cHM.wxXCkey=1
hIM.wxXCkey=1
_(oDM,fGM)
_(o8L,oDM)
_(c7L,o8L)
var oJM=_n('view')
_rz(z,oJM,'hidden',63,e,s,gg)
var aNM=_mz(z,'article-author',['bind:follow',64,'bizId',1,'bizType',2,'jointParams',3,'memberInfo',4,'noExt',5,'showIp',6],[],e,s,gg)
_(oJM,aNM)
var cKM=_v()
_(oJM,cKM)
if(_oz(z,71,e,s,gg)){cKM.wxVkey=1
var tOM=_mz(z,'joint-creation',['bizType',72,'jointList',1,'jointParams',2],[],e,s,gg)
_(cKM,tOM)
}
var ePM=_mz(z,'view',['bindtap',75,'class',1],[],e,s,gg)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,77,e,s,gg)){bQM.wxVkey=1
}
var oRM=_v()
_(ePM,oRM)
if(_oz(z,78,e,s,gg)){oRM.wxVkey=1
}
bQM.wxXCkey=1
oRM.wxXCkey=1
_(oJM,ePM)
var oLM=_v()
_(oJM,oLM)
if(_oz(z,79,e,s,gg)){oLM.wxVkey=1
}
var xSM=_mz(z,'article-like-row',['bind:like',80,'bizId',1,'bizType',2,'likeCount',3,'likeStatus',4],[],e,s,gg)
_(oJM,xSM)
var oTM=_n('view')
_rz(z,oTM,'class',85,e,s,gg)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,86,e,s,gg)){fUM.wxVkey=1
}
var cVM=_v()
_(oTM,cVM)
if(_oz(z,87,e,s,gg)){cVM.wxVkey=1
}
fUM.wxXCkey=1
cVM.wxXCkey=1
_(oJM,oTM)
var lMM=_v()
_(oJM,lMM)
if(_oz(z,88,e,s,gg)){lMM.wxVkey=1
var oXM=_mz(z,'article-doc-option',['like',-1,'bind:collect',89,'bind:like',1,'bind:share',2,'bizId',3,'bizType',4,'collectStatus',5,'data-type',6,'likeStatus',7,'relatedSeriesId',8],[],e,s,gg)
_(lMM,oXM)
var hWM=_v()
_(lMM,hWM)
if(_oz(z,98,e,s,gg)){hWM.wxVkey=1
var cYM=_mz(z,'relevant-car',['bizId',99,'bizType',1,'cityid',2,'cityname',3,'id',4,'otherRelevantId',5,'seriesIds',6,'showPrivacyPopup',7],[],e,s,gg)
_(hWM,cYM)
}
var oZM=_mz(z,'previous-videos',['bizType',107,'memberInfo',1],[],e,s,gg)
_(lMM,oZM)
var l1M=_mz(z,'resources-banner',['cityId',109,'clientType',1],[],e,s,gg)
_(lMM,l1M)
var a2M=_mz(z,'article-guide-add',['biztype',111,'seriesid',1],[],e,s,gg)
_(lMM,a2M)
var t3M=_mz(z,'recommend-about',['appid',113,'bizId',1,'bizType',2,'cityid',3,'isBusiness',4,'orientSetting',5,'provinceid',6,'seriesIds',7,'title',8],[],e,s,gg)
var e4M=_mz(z,'activity-open-float',['id',122,'isFixed',1,'taskType',2],[],e,s,gg)
_(t3M,e4M)
_(lMM,t3M)
var b5M=_n('ad-wx-banner')
_rz(z,b5M,'unitId',125,e,s,gg)
_(lMM,b5M)
hWM.wxXCkey=1
hWM.wxXCkey=3
}
cKM.wxXCkey=1
cKM.wxXCkey=3
oLM.wxXCkey=1
lMM.wxXCkey=1
lMM.wxXCkey=3
_(c7L,oJM)
var o6M=_mz(z,'comment-list',['bind:sendCommentCount',126,'bind:toCommentPage',1,'bizType',2,'id',3,'objectid',4,'showCommentList',5],[],e,s,gg)
_(c7L,o6M)
var x7M=_mz(z,'interactive-fixed',['bind:car',132,'bind:collect',1,'bind:comment',2,'bind:commentFix',3,'bind:like',4,'bind:share',5,'bizId',6,'bizType',7,'collectStatus',8,'commentCount',9,'dataType',10,'id',11,'likeStatus',12,'relatedSeriesId',13,'theme',14],[],e,s,gg)
_(c7L,x7M)
_(o6L,c7L)
_(lUL,o6L)
}
var aVL=_v()
_(r,aVL)
if(_oz(z,147,e,s,gg)){aVL.wxVkey=1
var f9M=_n('app-guide-addrule')
_(aVL,f9M)
var c0M=_n('app-inquiry')
_rz(z,c0M,'id',148,e,s,gg)
_(aVL,c0M)
var o8M=_v()
_(aVL,o8M)
if(_oz(z,149,e,s,gg)){o8M.wxVkey=1
var hAN=_mz(z,'detail-inquiry',['bizId',150,'bizType',1,'cityid',2,'cityname',3,'id',4,'isBusiness',5,'itemInfo',6,'otherRelevantId',7,'seriesIds',8],[],e,s,gg)
_(o8M,hAN)
}
var oBN=_mz(z,'app-user-login',['bind:success',159,'id',1,'zIndex',2],[],e,s,gg)
_(aVL,oBN)
o8M.wxXCkey=1
o8M.wxXCkey=3
}
var cCN=_n('app-privacy-setting')
_rz(z,cCN,'id',162,e,s,gg)
_(r,cCN)
var oDN=_mz(z,'app-privacy-policy',['id',163,'zIndex',1],[],e,s,gg)
_(r,oDN)
hQL.wxXCkey=1
hQL.wxXCkey=3
oRL.wxXCkey=1
oRL.wxXCkey=3
cSL.wxXCkey=1
cSL.wxXCkey=3
oTL.wxXCkey=1
oTL.wxXCkey=3
lUL.wxXCkey=1
lUL.wxXCkey=3
lUL.wxXCkey=3
aVL.wxXCkey=1
aVL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/chejiahao-video/index.wxml'] = [$gwx7_XC_34, './detailpackage/pages/chejiahao-video/index.wxml'];else __wxAppCode__['detailpackage/pages/chejiahao-video/index.wxml'] = $gwx7_XC_34( './detailpackage/pages/chejiahao-video/index.wxml' );
	;__wxRoute = "detailpackage/pages/chejiahao-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/chejiahao-video/index.js";define("detailpackage/pages/chejiahao-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=m(require("../../../service/location.js")),n=m(require("../../../service/collect.js")),r=m(require("../../../requests/request.js")),o=m(require("../../../utils/debounce.js")),s=m(require("../../../service/user.js")),c=m(require("../../../utils/util.js")),u=m(require("../../../service/getSetting.js")),l=require("../../../utils/ImageCommon.js"),d=require("../../../service/handleVideoPlay.js"),h=require("../../../service/like.js"),p=require("../../../service/getWxCode.js"),f=m(require("../../behaviors/video-ad"));function m(e){return e&&e.__esModule?e:{default:e}}var v,g,b="",_=getApp().globalData.navigationBarHeight;Page({behaviors:[f.default],__loginBackFuncName:"",__apiResult:null,data:{showTitle:!1,currentTab:1,pageNetworkFailed:!1,pageNoData:!1,navSlotShow:!1,navSlotShowHeight:338,bizType:14,objectid:0,articleTitle:"",memberInfo:null,relatedSeriesId:0,relatedSeriesIds:"",relatedSeriesInfo:null,isAutoPlay:!1,videoData:null,contentDesc:"",readEndRportData:"",forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"},wxScopeData:null,cityInfo:null,bottomDataShow:!1,likeData:null,collectStatus:null,webUrl:"",sharePosterInfo:null,intoView:"",navigationBarHeight:_,taskType:0,jointList:[],jointParams:{},orientSetting:!0,videoFullScreen:!1},onLoad:(g=a(e().mark((function a(i){var n,r,o,s,l=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this._isFirst=!0,!getApp().globalCurrentPageStatus()){e.next=4;break}return getApp().globalCutOutShareAction(this),e.abrupt("return");case 4:return i=c.default.handleParameters(i),n=i.objectid||i.id,r=i.tasktype||0,this.data.objectid=parseInt(n),e.next=10,(0,u.default)();case 10:o=e.sent,this.setData({objectid:parseInt(n),taskType:r,orientSetting:1==o},(function(){l.getVideoDetail()}));try{this.data.readEndRportData=i.overobj?JSON.parse(i.overobj):""}catch(e){}getApp().AH_STAT.Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_chejiahao_video_pv",t(t({},i),{},{objectid:n})),1036==getApp().globalData.scene&&getApp().AH_STAT.Event.stat("evt","show","share_chejiahao",{fromsource:20030}),s=this,wx.createSelectorQuery().select(".video__box").boundingClientRect((function(e){e&&e.height&&s.setData({videoHeight:e.height},(function(){wx.getSystemInfo({success:function(e){s.setData({statusBarHeight:e.statusBarHeight})}})}))})).exec(),i.comment&&"comment"==i.comment&&this.setData({showCommentList:!0},(function(){l.setData({currentTab:2})}));case 19:case"end":return e.stop()}}),a,this)}))),function(e){return g.apply(this,arguments)}),onReady:function(){var e=this;setTimeout((function(){e.observeVideoShow()}),2e3)},onShow:(v=a(e().mark((function a(){var n,r,o,c,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.data,r=n.selcity,o=n.cityInfo,!r){e.next=7;break}if(r.id!==o.cityid){e.next=4;break}return e.abrupt("return");case 4:this.setData({cityInfo:t(t({},o),{},{cityid:r.id,cityname:r.name,provinceid:r.provinceid}),selcity:""}),e.next=12;break;case 7:if(this._isFirst){e.next=12;break}return e.next=10,i.default.getArea();case 10:c=e.sent,this.prevCityId!=c.cityid&&this.setData({cityInfo:c});case 12:this._isFirst=!1,getApp().AH_STAT.pvBegin("view/home/video/show"),(b=this.options.m?"view/share/chejiahaovideo/moments":"view/chejiahao/video")&&getApp().AH_STAT.pvBegin(b),this.__loginBackFuncName&&(["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)&&(u=s.default.getUser())&&u.userid&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="");case 17:case"end":return e.stop()}}),a,this)}))),function(){return v.apply(this,arguments)}),onHide:function(){this.prevCityId=this.data.cityInfo?this.data.cityInfo.cityid:0,getApp().AH_STAT.pvEnd("view/home/video/show"),b&&getApp().AH_STAT.pvEnd(b)},onUnload:function(){getApp().AH_STAT.pvEnd("view/home/video/show"),b&&getApp().AH_STAT.pvEnd(b),this.__observerCard&&this.__observerCard.disconnect()},onReachBottom:function(){console.log("到底啦~");var e=this.selectComponent("#commentlist");e&&e.getCommentData&&e.getCommentData()},onShareAppMessage:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,i=c.default.setQueryParam({objectid:t,sendfrom:"wechat"}),n=getApp().globalIsPc()&&a.imageUrl&&"-1"!=a.imageUrl;return getApp().globalShareAction({title:a.title,imageUrl:n?a.imageUrl:a.imageUrlResult,path:"/detailpackage/pages/chejiahao-video/index".concat(i)})},onShareTimeline:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,i=c.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:a.title,imageUrl:getApp().globalIsPc()?a.imageUrl:a.imageUrlResult,query:i})},reloadClick:function(){var e=this;this.setData({pageNetworkFailed:!1,pageNoData:!1},(function(){e.onLoad(e.options)}))},loginSuccessClick:function(){this.__loginBackFuncName&&(["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="")},playClick:(0,o.default)((function(e){this._playClick()})),pauseClick:function(){this.videoContext&&this.videoContext.pause()},_playClick:function(){var t=this;return a(e().mark((function a(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.videoContext){e.next=3;break}return t.videoContext.play(),e.abrupt("return");case 3:return e.next=5,(0,d.handleVideoPlay)();case 5:e.sent?(t.setData({"videoData.isPlayed":!0}),t.videoContext=wx.createVideoContext("videoObj")):wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(e){e.confirm&&((0,d.setPlayStatus)(),t.setData({"videoData.isPlayed":!0}),t.videoContext=wx.createVideoContext("videoObj"))}});case 7:case"end":return e.stop()}}),a)})))()},playEndClick:function(){var e=this.data.readEndRportData;e&&(getApp().AH_STAT.Event.stat("evt","click","recm_end_play_click",e),this.data.readEndRportData="")},selectTab:function(e){var t=e.currentTarget.dataset.current;t!==this.data.currentTab&&(2===t?(getApp().AH_STAT.Event.stat("evt","click","auto_mini_videodetail_commenttab_click"),this.setData({showCommentList:!0})):this.setData({showCommentList:!1}),this.setData({currentTab:t}))},showSubtitle:function(){this.setData({showTitle:!this.data.showTitle})},toCommentPage:function(){var e=this;2!==this.data.currentTab&&this.setData({currentTab:2},(function(){e.setData({showCommentList:!0})}))},likeClick:(0,o.default)(function(){var t=a(e().mark((function t(a){var i,n,r,o,s,c=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.data,n=i.bizType,r=i.objectid,!i.likeData.status){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,h.likeAction)({bizId:r,bizType:n});case 5:if("toLogin"!==(o=e.sent)){e.next=9;break}return this.__loginBackFuncName="likeClick",e.abrupt("return");case 9:o&&this.selectComponent("#interactiveFixed").likeSuccess(),s=setTimeout((function(){clearTimeout(s),c.handleLikeDataReturn()}),300);case 11:case"end":return e.stop()}}),t,this)})));return function(e){return t.apply(this,arguments)}}(),300),collectClick:(0,o.default)(function(){var t=a(e().mark((function t(a){var i,r,o,s,c,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=this.data,r=i.webUrl,o=i.objectid,s=i.articleTitle,c=i.videoData.cover,e.next=3,n.default.put({imgurl:c,objtitle:s,objid:o,objurl:r,typeid:12,subtype:14});case 3:if("toLogin"!==(u=e.sent)){e.next=7;break}return this.__loginBackFuncName="collectClick",e.abrupt("return");case 7:if(this.setData({collectStatus:u}),!u){e.next=12;break}return this.selectComponent("#interactiveFixed").collectSuccess(),e.abrupt("return");case 12:case"end":return e.stop()}}),t,this)})));return function(e){return t.apply(this,arguments)}}(),300),shareClick:(0,o.default)(function(){var t=a(e().mark((function t(a){var i,n,r,o=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.data.bizType,n=6,[12,14].includes(i)&&(n=5),!this.data.sharePosterInfo||!this.data.sharePosterInfo.codeImg){e.next=7;break}return this.selectComponent("#interactivePoster").handlePoster(),e.abrupt("return");case 7:return e.next=9,(0,p.getWxCode)(n,this.data.objectid);case 9:r=e.sent,this.setData({"sharePosterInfo.codeImg":r},(function(){o.selectComponent("#interactivePoster").handlePoster()}));case 11:case"end":return e.stop()}}),t,this)})));return function(e){return t.apply(this,arguments)}}(),300),carClick:(0,o.default)(a(e().mark((function t(){var a,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data.detailLookItem,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:a.LINKID,seriesid:a.id,specid:a.specid}),i=this.selectComponent("#detailInquiry")){e.next=6;break}return console.error("未获取到看车组件实例"),e.abrupt("return");case 6:i.showClick(!0);case 7:case"end":return e.stop()}}),t,this)}))),300),getVideoDetail:function(){var t=this;return a(e().mark((function a(){var i,n,o,u,d,h,p,f,m,v,g,b,_,k,w,y,S,x,D,C,A,T,I,j,R,P,q,F,N,B,H,L;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.data.objectid,n=0,t.route.indexOf("chejiahao")>=0&&(n=4),e.prev=3,o={videotype:n,videoid:i},(u=s.default.getUser())&&u.userid&&(o.userId=u.userid),e.next=9,r.default.getVideoDetail({data:o});case 9:if(!(d=e.sent).returncode&&d.result){e.next=12;break}throw d;case 12:t.__apiResult=d.result,h=d.result,p=h.title,f=h.date,m=h.authorid,v=h.authorname,g=h.avatar,b=h.author,_=h.description,k=h.playcount,w=h.poster,y=h.outVideoList,S=h.pclink,x=h.pcurl,D=h.relationcar,C=h.relationseriesids,A=h.ipprovince,T=h.isbusiness,I=h.contenttype,j=h.unionAuthorsList,t.data.webUrl=S||x,R=(C||[]).join(","),P=(C||[])[0],!R&&D&&D.length&&(R=D.map((function(e){return e.seriesid})).join(","),P=D.map((function(e){return e.seriesid}))[0]),q=g||!!b&&b.avatar||"https://x.autoimg.cn/space/images/head_120X120.gif",F=v||b.nickname,N=m||b.userid,B=_;try{B=(B=B.replace(/((&gt;){1,2}(.+?)(&lt;){1,2}|&lt;|&gt;|&quot;|&ldquo;|&rdquo;|&mdash;|\r|\n)/gi,"")).replace(/(&hellip;)/gi,"...")}catch(e){}H=l.ImageCommon.ConvartImage(w,"750x0_q100_c43_");try{wx.setNavigationBarTitle({title:"".concat(p)})}catch(e){console.error(e)}L=!1,(T||I)&&(L=!0),j&&j.length&&t.getFollowRelation(j,d.result),t.setData({isBusiness:L,articleTitle:p,relatedSeriesIds:R,relatedSeriesId:P,contentDesc:B,memberInfo:{memberId:N,avatar:q,nickname:F,publishtime:"".concat(c.default.handelViewCount(k),"次播放"),publishIpName:A,id:d.result.id,poster:d.result.poster,title:d.result.title,releaseTime:f},videoData:{isPause:!1,cover:H,copies:y},forwardInfo:{title:"精彩视频："+p,imageUrl:H||"-1",imageUrlResult:H||t.data.forwardInfo.imageUrlResult}},(function(){t.playClick()})),e.next=35;break;case 31:e.prev=31,e.t0=e.catch(3),console.error(e.t0),t.setData({pageNetworkFailed:e.t0.returncode&&e.t0.returncode<0,pageNoData:!0});case 35:return e.prev=35,t.handleSEOData(t.__apiResult),t.handleCityDataReturn(t.__apiResult),e.finish(35);case 39:case"end":return e.stop()}}),a,null,[[3,31,35,39]])})))()},getFollowRelation:function(i,n){var o=this;return a(e().mark((function a(){var s,c,u,l,d,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=wx.getStorageSync("cachekey.userinfo"),c=i.map((function(e){return e.authorid})),e.prev=2,u={userIds:c.toString(),auth:s&&s.data?s.data.session:""},e.next=6,r.default.getUserInfos({data:u});case 6:if(!(l=e.sent).returncode&&l.result){e.next=9;break}throw l;case 9:d=l.result,i.forEach((function(e,a){d.forEach((function(n){e.authorid==n.userId&&(i[a]=t(t({},e),n))}))})),h={objectid:o.data.objectid||-1,author_id:n.authorid||-1,user_id:s&&s.data?s.data.userid:-1,seriesid:n.seriesIds||n.seriesids||-1,sourceid:-1,coop_id:c.toString()||-1,pvid:-1},getApp().AH_STAT.Event.stat("evt","show","article_detail_cooperator_show",t({},h)),o.setData({jointList:i,jointParams:h}),e.next=19;break;case 16:e.prev=16,e.t0=e.catch(2),console.log(e.t0);case 19:case"end":return e.stop()}}),a,null,[[2,16]])})))()},handleSEOData:function(e){if(e){var t=e.id,a=e.title,i=e.description,n=e.poster,r=e.tag;try{var o={"@type":"general",uniq_id:"article_".concat(t),title:a,digest:i.substring(0,100),thumbs:[n],tags:r.split(",")};this.setData({wxScopeData:o})}catch(e){console.warn(e)}}},observeVideoShow:function(){this.__observerCard=wx.createIntersectionObserver(this),this.__observerCard.relativeToViewport({top:-80,bottom:-80}).observe(".previous__videos",(function(e){0!=e.intersectionRatio&&getApp().AH_STAT.Event.stat("evt","show","auto_mini_videodetail_history_show")}))},handleCityDataReturn:function(e){var t=this;e&&i.default.getArea().then((function(a){t.setData({cityInfo:JSON.parse(JSON.stringify(a)),bottomDataShow:!0},(function(){t.handleLikeDataReturn(),t.handlecollectStatusReturn(),t.handleSharePosterInfo(e)}))}))},handleLikeDataReturn:function(){var t=this;return a(e().mark((function a(){var i,n,r,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.data,n=i.bizType,r=i.objectid,e.next=3,(0,h.likeQueryDataByAPI)({bizId:r,bizType:n});case 3:o=e.sent,t.setData({likeData:o});case 5:case"end":return e.stop()}}),a)})))()},handlecollectStatusReturn:function(){var t=this;return a(e().mark((function a(){var i,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.data.objectid,e.next=3,n.default.selectList({objid:i,typeid:12});case 3:r=e.sent,t.setData({collectStatus:r});case 5:case"end":return e.stop()}}),a)})))()},handleSharePosterInfo:function(e){var t=e.title,a=e.description,i=e.playcount,n=this.data,r=n.memberInfo,o=r.avatar,s=r.nickname,u=n.videoData.cover;a=a.substring(0,100),this.setData({sharePosterInfo:{title:t,img:u,author:s,viewcount:c.default.handelViewCount(i),viewcountNum:i,avatar:o||"https://x.autoimg.cn/space/images/head_120X120.gif",imgScale:!!u&&u.indexOf("/400x300_0_autohomecar__")>=0,videoType:1}})},sendCommentCount:function(e){var t=e.detail;this.setData({commentCount:t})},toCommentbar:function(){this.setData({showCommentList:!0,currentTab:2})},commentClick:(0,o.default)((function(e){this.selectComponent("#commentlist").clickReply(e)}),300),loginSuccessSendReyly:function(){this.selectComponent("#commentlist").loginSuccSending()},videoFullScreenChange:function(e){var t=e.detail,a=t.fullScreen,i=t.direction;this.setData({videoFullScreen:a&&"horizontal"===i})}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/chejiahao-video/index.js'});require("detailpackage/pages/chejiahao-video/index.js");$gwx7_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_35 || [];
function gz$gwx7_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#000000'])
Z([3,'#ffffff'])
Z(z[0])
Z([3,'white'])
Z([3,'小视频'])
Z(z[1])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'swiperChange'])
Z([3,'video-swiper'])
Z([[7],[3,'setSwiperCurrent']])
Z([3,'0'])
Z(z[0])
Z([[7],[3,'videoList']])
Z([3,'index'])
Z([3,'video-swiper-item'])
Z([3,'playEndClick'])
Z([3,'pauseVideo'])
Z([[7],[3,'index']])
Z([[7],[3,'isPause']])
Z([[6],[[7],[3,'item']],[3,'videoIdName']])
Z([[7],[3,'currentIndex']])
Z([[6],[[6],[[7],[3,'item']],[3,'videoInfo']],[3,'cover']])
Z([[6],[[6],[[7],[3,'item']],[3,'videoInfo']],[3,'videoUrl']])
Z([3,'videoEvent'])
Z([3,'info-box'])
Z([[7],[3,'item']])
Z([[2,'=='],[[7],[3,'currentIndex']],[[7],[3,'index']]])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_35=true;
var x=['./detailpackage/pages/club-littlevideo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_35_1()
var aFN=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,aFN)
var tGN=_mz(z,'app-loading',['background',6,'bind:reload',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,tGN)
var eHN=_mz(z,'swiper',['bindchange',10,'class',1,'current',2,'duration',3,'vertical',4],[],e,s,gg)
var bIN=_v()
_(eHN,bIN)
var oJN=function(oLN,xKN,fMN,gg){
var hON=_n('swiper-item')
_rz(z,hON,'class',17,oLN,xKN,gg)
var oPN=_mz(z,'video-wrap',['bind:ended',18,'bind:pause',1,'index',2,'isPause',3,'name',4,'playIndex',5,'poster',6,'src',7],[],oLN,xKN,gg)
_(hON,oPN)
var cQN=_mz(z,'view',['bindtap',26,'class',1],[],oLN,xKN,gg)
var oRN=_mz(z,'travel-mask',['itemdata',28,'seriesShow',1],[],oLN,xKN,gg)
_(cQN,oRN)
_(hON,cQN)
_(fMN,hON)
return fMN
}
bIN.wxXCkey=4
_2z(z,15,oJN,e,s,gg,bIN,'item','index','index')
_(r,eHN)
var lSN=_n('app-guide-addrule')
_(r,lSN)
var aTN=_n('app-privacy-setting')
_rz(z,aTN,'id',30,e,s,gg)
_(r,aTN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/club-littlevideo/index.wxml'] = [$gwx7_XC_35, './detailpackage/pages/club-littlevideo/index.wxml'];else __wxAppCode__['detailpackage/pages/club-littlevideo/index.wxml'] = $gwx7_XC_35( './detailpackage/pages/club-littlevideo/index.wxml' );
	;__wxRoute = "detailpackage/pages/club-littlevideo/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/club-littlevideo/index.js";define("detailpackage/pages/club-littlevideo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=o(require("../../../requests/request.js")),i=o(require("../../../utils/debounce.js")),r=o(require("../../../service/user.js")),n=o(require("../../../utils/util.js"));function o(e){return e&&e.__esModule?e:{default:e}}var s=getApp(),u=s.AH_STAT,l=s.globalData,d=(l.openid,l.windowWidth),c=l.windowHeight,h=l.navigationBarHeight;function g(e,t){var a,i,r,o,s=e.bizid,u=e.width,l=e.height,d=e.coverimg,c=e.contenttext,h=e.share;return{objectid:s,storyIdStr:"video".concat(s),contentInfo:c,authorInfo:(a=e,i=a.pv,r=a.headimage,o=a.nickname,a.publishtime,n.default.handelViewCount(i),{avatar:r||"https://x.autoimg.cn/space/images/head_120X120.gif",userName:o,userNameStr:"@".concat(o)}),videoInfo:p({width:u,height:l,imgUrl:d,videoUrl:t}),shareInfo:{title:h.title,imageUrl:h.imgurl},forwardInfo:{title:h.title,imageUrl:h.imgurl,imageUrlResult:h.imgurl}}}function p(e){var t=e.width,a=e.height,i=e.imgUrl,r=e.videoUrl,n=1.1;try{n=t/a}catch(e){}return{coverImg:i,videoUrl:r,videoStyleStr:"height: ".concat(f({width:t,height:a}),"px"),videoRatio:n}}function f(e){var t=e.width,a=e.height;return parseInt(d*a/t)}Page({data:{networkAwait:!0,networkFailed:!1,containerStyle:"height: ".concat(c-h,"px;"),pageEnd:!1,pageNum:1,pageSize:5,videoList:[],setSwiperCurrent:0,currentIndex:0,isPause:!1},onLoad:function(e){var t=this;getApp().globalCurrentPageStatus()?getApp().globalCutOutShareAction(this):(u.Event.stat("evt","pv","auto_mini_content_club_littlevideo_pv",e),this.setData({objectid:parseInt(e.objectid)},(function(){t.getBaseData()})))},onShareAppMessage:function(){var e=this.data,t=e.videoList,a=e.currentIndex,i=e.forwardInfo,r=t[a],o=r.objectid,s=r.shareInfo,u=n.default.setQueryParam({objectid:o,sendfrom:"wechat"});return getApp().globalShareAction({title:s.title,imageUrl:i?getApp().globalIsPc()?i.imageUrl:i.imageUrlResult:s.imageUrl,path:"/detailpackage/pages/club-littlevideo/index".concat(u)})},onShareTimeline:function(){var e=this.data,t=e.videoList,a=e.currentIndex,i=e.forwardInfo,r=t[a],o=r.objectid,s=r.shareInfo,u=n.default.setQueryParam({objectid:o,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:s.title,imageUrl:i?getApp().globalIsPc()?i.imageUrl:i.imageUrlResult:s.imageUrl,query:u})},videoEvent:(0,i.default)((function(e){var t=this.data,a=t.playIndex,i=t.isPause;-1!==a&&(i?this.playVideo():this.pauseVideo())})),playVideo:(0,i.default)((function(){this.setData({isPause:!1})}),300),pauseVideo:(0,i.default)((function(e){this.setData({isPause:!0})}),300),swiperChange:function(e){var t=this,a=this.data.videoList,i=e.detail.current;this.setData({currentIndex:i,isPause:!1},(function(){a.length-1===i&&t.getRecommendData()}))},getBaseData:function(i){var n=this;return t(e().mark((function t(){var i,o,s,u,l,d,c,h,p,f;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=n.data.objectid,o=r.default.getUser(),e.prev=2,e.next=5,a.default.getCarOwnerShowDetail({data:{contentId:i,authorization:o&&o.session?o.session:""}});case 5:if(!(s=e.sent).returncode){e.next=8;break}throw s;case 8:if(u=s.result,u.pv,l=u.type,u.share,u.imglist,u.headimage,u.nickname,u.publishtime,u.contenttext,d=u.videoid,c="",2!==l){e.next=21;break}return e.prev=11,e.next=14,a.default.getVideoSrc({data:{mid:d}});case 14:h=e.sent,p=h.mediainfos[0].copies,c=p[p.length-1].playurl,e.next=21;break;case 19:e.prev=19,e.t0=e.catch(11);case 21:f=g(s.result,c),n.setData({videoList:[f],networkAwait:!1}),e.next=29;break;case 25:e.prev=25,e.t1=e.catch(2),console.error(e.t1),n.setData({networkAwait:!1,networkFailed:!0});case 29:case"end":return e.stop()}}),t,null,[[2,25],[11,19]])})))()}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/club-littlevideo/index.js'});require("detailpackage/pages/club-littlevideo/index.js");$gwx7_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_36 || [];
function gz$gwx7_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'forwardInfo']]],[[6],[[7],[3,'forwardInfo']],[3,'imageUrl']]],[[7],[3,'memberInfo']]])
Z([[6],[[7],[3,'memberInfo']],[3,'nickname']])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[6],[[7],[3,'memberInfo']],[3,'viewCountNum']])
Z([1,true])
Z(z[4])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'forwardInfo']],[[6],[[7],[3,'forwardInfo']],[3,'title']]],[[6],[[7],[3,'forwardInfo']],[3,'title']],[1,'']])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[7],[3,'articleError']])
Z(z[10])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[2,'>'],[[6],[[7],[3,'sliderList']],[3,'length']],[1,0]])
Z([[7],[3,'objectid']])
Z([[7],[3,'memberInfo']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_36=true;
var x=['./detailpackage/pages/club-picdetail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_36_1()
var eVN=_v()
_(r,eVN)
if(_oz(z,0,e,s,gg)){eVN.wxVkey=1
var oXN=_mz(z,'interactive-forward',['authorName',1,'cover',1,'viewCount',2],[],e,s,gg)
_(eVN,oXN)
}
var xYN=_mz(z,'app-navigation',['back',4,'home',1,'title',2],[],e,s,gg)
_(r,xYN)
var oZN=_mz(z,'app-loading',['bind:reload',7,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,oZN)
var bWN=_v()
_(r,bWN)
if(_oz(z,10,e,s,gg)){bWN.wxVkey=1
var f1N=_n('app-nodata')
_rz(z,f1N,'text',11,e,s,gg)
_(bWN,f1N)
}
else{bWN.wxVkey=2
var c2N=_n('view')
_rz(z,c2N,'hidden',12,e,s,gg)
var h3N=_v()
_(c2N,h3N)
if(_oz(z,13,e,s,gg)){h3N.wxVkey=1
}
var o4N=_mz(z,'article-author',['bizId',14,'memberInfo',1],[],e,s,gg)
_(c2N,o4N)
h3N.wxXCkey=1
_(bWN,c2N)
}
var c5N=_n('app-guide-addrule')
_(r,c5N)
var o6N=_n('app-privacy-setting')
_rz(z,o6N,'id',16,e,s,gg)
_(r,o6N)
eVN.wxXCkey=1
eVN.wxXCkey=3
bWN.wxXCkey=1
bWN.wxXCkey=3
bWN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/club-picdetail/index.wxml'] = [$gwx7_XC_36, './detailpackage/pages/club-picdetail/index.wxml'];else __wxAppCode__['detailpackage/pages/club-picdetail/index.wxml'] = $gwx7_XC_36( './detailpackage/pages/club-picdetail/index.wxml' );
	;__wxRoute = "detailpackage/pages/club-picdetail/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/club-picdetail/index.js";define("detailpackage/pages/club-picdetail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=l(require("../../../requests/request.js")),r=l(require("../../../utils/debounce.js")),i=l(require("../../../service/user.js")),n=l(require("../../../utils/util.js"));function l(e){return e&&e.__esModule?e:{default:e}}var o=getApp(),s=o.AH_STAT,u=o.globalData.windowWidth;function c(e){var t=e.mediaList;return t&&t.length?t.map((function(e){var t,a,r;return e.heightPx=(t=e.width,a=e.height,parseInt((r||u)*a/t)),e.styleText="height: ".concat(e.heightPx,"px"),e})):[]}Page({data:{networkAwait:!0,networkFailed:!1,articleError:"",objectid:0,sliderList:[],sliderCurrent:0,sliderStyle:"",memberInfo:null,contentInfo:"",bottomDataShow:!1,forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"}},onLoad:function(e){var t=this;getApp().globalCurrentPageStatus()?getApp().globalCutOutShareAction(this):(s.Event.stat("evt","pv","auto_mini_content_club_picdetail_pv",e),this.setData({objectid:parseInt(e.objectid)},(function(){t.getBaseData()})))},onReload:(0,r.default)((function(){var e=this;this.setData({networkAwait:!1,networkFailed:!1,articleError:""},(function(){e.getBaseData()}))}),300),onShareTimeline:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,r=a.title,i=(a.imageUrl,e.forwardInfo),l=n.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?",""),o=getApp().globalIsPc()&&i.imageUrl&&"-1"!=i.imageUrl;return getApp().globalShareAction({title:r?"汽车资讯："+r:"",imageUrl:o?i.imageUrl:i.imageUrlResult,query:l})},onShareAppMessage:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,r=n.default.setQueryParam({objectid:t,sendfrom:"wechat"}),i=getApp().globalIsPc()&&a.imageUrl&&"-1"!=a.imageUrl;return getApp().globalShareAction({title:a.title?"汽车资讯："+a.title:"",imageUrl:i?a.imageUrl:a.imageUrlResult,path:"/detailpackage/pages/club-picdetail/index".concat(r)})},sliderChange:function(e){var t=this.data.sliderList,a=e.detail.current;this.setData({sliderCurrent:a,sliderStyle:t[a].styleText},(function(){wx.pageScrollTo({scrollTop:0,duration:0})}))},getBaseData:function(r){var l=this;return t(e().mark((function t(){var r,o,s,u,d,g,p,m,h,f,w,b,v;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=l.data.objectid,o=i.default.getUser(),e.prev=2,e.next=5,a.default.getCarOwnerShowDetail({data:{contentId:r,authorization:o&&o.session?o.session:""}});case 5:if(!(s=e.sent).returncode){e.next=8;break}throw s;case 8:if(u=s.result,d=u.pv,g=u.type,p=u.share,m=u.imglist,h=u.headimage,f=u.nickname,w=u.publishtime,b=u.contenttext,2!==g){e.next=12;break}return wx.redirectTo({url:"/detailpackage/pages/club-littlevideo/index?objectid=".concat(r)}),e.abrupt("return");case 12:v=c({mediaList:m}),l.setData({sliderList:v,sliderStyle:v.length>0?v[0].styleText:"",memberInfo:{avatar:h||"https://x.autoimg.cn/space/images/head_120X120.gif",nickname:f,publishtime:"".concat(n.default.handelViewCount(d),"浏览 | ").concat(w),viewCount:n.default.handelViewCount(d),viewCountNum:d},contentInfo:b,networkAwait:!1,forwardInfo:{title:p.title,imageUrl:p.imgurl?p.imgurl:"-1",imageUrlResult:p.imgurl?p.imgurl:l.data.forwardInfo.imageUrlResult},bottomDataShow:!0}),e.next=20;break;case 16:e.prev=16,e.t0=e.catch(2),console.error(e.t0),l.setData({networkAwait:!1,networkFailed:!0});case 20:case"end":return e.stop()}}),t,null,[[2,16]])})))()}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/club-picdetail/index.js'});require("detailpackage/pages/club-picdetail/index.js");$gwx7_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_37 || [];
function gz$gwx7_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'forwardInfo']]],[[6],[[7],[3,'forwardInfo']],[3,'imageUrl']]],[[7],[3,'memberInfo']]])
Z([[6],[[7],[3,'memberInfo']],[3,'nickname']])
Z([3,'201'])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'sharePosterInfo']]])
Z([3,'article'])
Z([3,'interactivePoster'])
Z([[7],[3,'sharePosterInfo']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'navSlotShow']],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([3,'article-nav-info'])
Z([3,'center'])
Z([[7],[3,'objectid']])
Z(z[2])
Z([[7],[3,'memberInfo']])
Z([[7],[3,'pageNetworkFailed']])
Z([3,'reloadClick'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageNetworkFailed']]],[[7],[3,'pageNoData']]])
Z([3,'文章已删除'])
Z(z[11])
Z([[10],[[7],[3,'wxScopeData']]])
Z([3,'article-page'])
Z(z[14])
Z(z[11])
Z(z[2])
Z(z[13])
Z([[9],[[8],'wxParseData',[[6],[[7],[3,'article']],[3,'nodes']]],[[8],'videoInfo',[[7],[3,'videoInfo']]]])
Z([3,'wxParse'])
Z([[7],[3,'bottomDataShow']])
Z([[7],[3,'orientSetting']])
Z([3,'activityOpenFloat'])
Z([1,false])
Z([3,'9'])
Z(z[11])
Z([[7],[3,'relatedSeriesIds']])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z(z[11])
Z([3,'汽车点评'])
Z(z[30])
Z(z[2])
Z([3,'interactiveFixed'])
Z([[6],[[7],[3,'likeData']],[3,'status']])
Z([3,'0'])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_37=true;
var x=['./detailpackage/pages/commentDetail/index.wxml','../../wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_37_1()
var a8N=e_[x[0]].i
_ai(a8N,x[1],e_,x[0],2,2)
var t9N=_v()
_(r,t9N)
if(_oz(z,0,e,s,gg)){t9N.wxVkey=1
var xCO=_mz(z,'interactive-forward',['authorName',1,'bizType',1,'cover',2],[],e,s,gg)
_(t9N,xCO)
}
var e0N=_v()
_(r,e0N)
if(_oz(z,4,e,s,gg)){e0N.wxVkey=1
var oDO=_mz(z,'interactive-poster',['bizType',5,'id',1,'sharedata',2],[],e,s,gg)
_(e0N,oDO)
}
var fEO=_mz(z,'app-navigation',['back',-1,'home',-1],[],e,s,gg)
var cFO=_v()
_(fEO,cFO)
if(_oz(z,8,e,s,gg)){cFO.wxVkey=1
var hGO=_mz(z,'view',['class',9,'slot',1],[],e,s,gg)
var oHO=_mz(z,'article-author',['nav',-1,'noExt',-1,'bizId',11,'bizType',1,'memberInfo',2],[],e,s,gg)
_(hGO,oHO)
_(cFO,hGO)
}
cFO.wxXCkey=1
cFO.wxXCkey=3
_(r,fEO)
var bAO=_v()
_(r,bAO)
if(_oz(z,14,e,s,gg)){bAO.wxVkey=1
var cIO=_n('app-network-failed')
_rz(z,cIO,'bind:reload',15,e,s,gg)
_(bAO,cIO)
}
var oBO=_v()
_(r,oBO)
if(_oz(z,16,e,s,gg)){oBO.wxVkey=1
var oJO=_n('page-nodata')
_rz(z,oJO,'text',17,e,s,gg)
_(oBO,oJO)
}
else if(_oz(z,18,e,s,gg)){oBO.wxVkey=2
var lKO=_n('wx-scope')
_rz(z,lKO,'wx:scope-data',19,e,s,gg)
var aLO=_mz(z,'view',['class',20,'hidden',1],[],e,s,gg)
var eNO=_mz(z,'article-author',['bizId',22,'bizType',1,'memberInfo',2],[],e,s,gg)
_(aLO,eNO)
var bOO=_v()
_(aLO,bOO)
var oPO=_oz(z,26,e,s,gg)
var xQO=_gd(x[0],oPO,e_,d_)
if(xQO){
var oRO=_1z(z,25,e,s,gg) || {}
var cur_globalf=gg.f
bOO.wxXCkey=3
xQO(oRO,oRO,bOO,gg)
gg.f=cur_globalf
}
else _w(oPO,x[0],9,364)
var tMO=_v()
_(aLO,tMO)
if(_oz(z,27,e,s,gg)){tMO.wxVkey=1
var fSO=_mz(z,'recommend-about',['setSlotShow',-1,'orientSetting',28],[],e,s,gg)
var cTO=_mz(z,'activity-open-float',['id',29,'isFixed',1,'taskType',2],[],e,s,gg)
_(fSO,cTO)
var hUO=_mz(z,'comment-float',['objectid',32,'seriesid',1],[],e,s,gg)
_(fSO,hUO)
_(tMO,fSO)
var oVO=_mz(z,'interactive-fixed',['bind:like',34,'bind:share',1,'bizId',2,'bizType',3,'collect',4,'dataType',5,'id',6,'likeStatus',7,'zIndex',8],[],e,s,gg)
_(tMO,oVO)
}
var cWO=_n('app-guide-addrule')
_(aLO,cWO)
var oXO=_mz(z,'app-user-login',['bind:success',43,'id',1],[],e,s,gg)
_(aLO,oXO)
tMO.wxXCkey=1
tMO.wxXCkey=3
_(lKO,aLO)
_(oBO,lKO)
}
var lYO=_n('app-privacy-setting')
_rz(z,lYO,'id',45,e,s,gg)
_(r,lYO)
t9N.wxXCkey=1
t9N.wxXCkey=3
e0N.wxXCkey=1
e0N.wxXCkey=3
bAO.wxXCkey=1
bAO.wxXCkey=3
oBO.wxXCkey=1
oBO.wxXCkey=3
oBO.wxXCkey=3
a8N.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/commentDetail/index.wxml'] = [$gwx7_XC_37, './detailpackage/pages/commentDetail/index.wxml'];else __wxAppCode__['detailpackage/pages/commentDetail/index.wxml'] = $gwx7_XC_37( './detailpackage/pages/commentDetail/index.wxml' );
	;__wxRoute = "detailpackage/pages/commentDetail/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/commentDetail/index.js";define("detailpackage/pages/commentDetail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=g(require("../../../service/location.js")),r=g(require("../../../requests/request.js")),n=g(require("../../../utils/debounce.js")),s=g(require("../../../service/user.js")),o=g(require("../../../utils/util.js")),l=g(require("../../wxParse/html2json.js")),c=g(require("../../wxParse/wxParse.js")),u=g(require("../../../service/getSetting.js")),d=require("../../wxParse/customTool.js"),h=require("../../../service/like.js"),p=require("../../../service/getWxCode.js");function g(e){return e&&e.__esModule?e:{default:e}}var m,f="https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png";Page({__loginBackFuncName:"",__observerCard:"",data:{pageNetworkFailed:!1,pageNoData:!1,navSlotShow:!1,navSlotShowHeight:128,bizType:201,objectid:0,articleTitle:"",memberInfo:null,relatedSeriesIds:"",article:null,videoInfo:null,readEndRportData:"",forwardInfo:{imageUrlResult:f},wxScopeData:null,cityInfo:null,bottomDataShow:!1,likeData:null,sharePosterInfo:null,orientSetting:!0},onLoad:(m=a(e().mark((function a(i){var r,n,s=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!getApp().globalCurrentPageStatus()){e.next=3;break}return getApp().globalCutOutShareAction(this),e.abrupt("return");case 3:return i=o.default.handleParameters(i),r=i.objectid||i.id,e.next=7,(0,u.default)();case 7:n=e.sent,this.setData({objectid:parseInt(r),orientSetting:1==n},(function(){s.getArticleDetail()}));try{this.data.readEndRportData=i.overobj?JSON.parse(i.overobj):""}catch(e){}getApp().AH_STAT.Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_dianping_pv",t(t({},i),{},{objectid:r}));case 12:case"end":return e.stop()}}),a,this)}))),function(e){return m.apply(this,arguments)}),onReady:function(){},onShow:function(){if(getApp().ah_stat().pvBegin("dianping201_detail_pv"),this.__loginBackFuncName){if(["likeClick","collectClick"].includes(this.__loginBackFuncName)){var e=s.default.getUser();e&&e.userid&&(this.handleLikeDataReturn(),this[this.__loginBackFuncName]())}this.__loginBackFuncName=""}},onHide:function(){getApp().ah_stat().pvEnd("dianping201_detail_pv")},onUnload:function(){getApp().ah_stat().pvEnd("dianping201_detail_pv"),this.__observerCard&&this.__observerCard.disconnect()},onShareAppMessage:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,i=o.default.setQueryParam({objectid:t,sendfrom:"wechat"}),r=getApp().globalIsPc()&&a.imageUrl&&"-1"!=a.imageUrl;return getApp().globalShareAction({title:a.title?"汽车资讯："+a.title:"",imageUrl:r?a.imageUrl:a.imageUrlResult,path:"/detailpackage/pages/commentDetail/index".concat(i)})},onShareTimeline:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,i=o.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:a.title?"汽车资讯："+a.title:"",imageUrl:getApp().globalIsPc()?a.imageUrl:a.imageUrlResult,query:i})},onPageScroll:function(e){var t=this.data,a=t.navSlotShow,i=t.navSlotShowHeight,r=0;try{r=e.scrollTop}catch(e){}r>i&&!a&&this.setData({navSlotShow:!0}),r<=i&&a&&this.setData({navSlotShow:!1})},reloadClick:function(){var e=this;this.setData({pageNetworkFailed:!1,pageNoData:!1},(function(){e.onLoad(e.options)}))},loginSuccessClick:function(){this.__loginBackFuncName&&("refreshVotes"===this.__loginBackFuncName&&(this.data.articleVoids&&this.getVoteList(this.data.articleVoids,0),this.data.articlePkids&&this.getVoteList(this.data.articlePkids,1)),["likeClick","collectClick"].includes(this.__loginBackFuncName)&&(this.handleLikeDataReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="")},likeClick:(0,n.default)(function(){var t=a(e().mark((function t(a){var i,r,n,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.data,r=i.bizType,n=i.objectid,!(s=i.likeData).status){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,h.likeAction)({bizId:n,bizType:r});case 5:if("toLogin"!==e.sent){e.next=9;break}return this.__loginBackFuncName="likeClick",e.abrupt("return");case 9:this.setData({likeData:{status:!0,count:s.count+1}}),this.selectComponent("#interactiveFixed").likeSuccess();case 12:case"end":return e.stop()}}),t,this)})));return function(e){return t.apply(this,arguments)}}(),300),shareClick:(0,n.default)(a(e().mark((function t(){var a,i=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,p.getWxCode)(79,this.data.objectid);case 2:a=e.sent,this.setData({"sharePosterInfo.codeImg":a},(function(){i.selectComponent("#interactivePoster").handlePoster()}));case 4:case"end":return e.stop()}}),t,this)}))),300),getArticleDetail:function(){var t=this;return a(e().mark((function a(){var i,n,s,o,u,h,p,g,m,v,b,_,k,S;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.data.objectid,e.prev=1,n={url:"https://lapp.api.autohome.com.cn/yczj/m/autohome/v2/api/carcase/detail/".concat(i),data:{carCaseId:i}},e.next=5,r.default.getCommentDetailById(n);case 5:if(!(s=e.sent).returncode&&s.result){e.next=8;break}throw s;case 8:o=s.result,u=o.authorName,h=o.authorPic,p=o.postDate,g=o.title,m=o.content,v=o.imgs,b=o.seriesIds,t.setData({articleTitle:g,relatedSeriesIds:b,memberInfo:{avatar:h||"https://x.autoimg.cn/space/images/head_120X120.gif",nickname:u,publishtime:p},forwardInfo:{title:g}},(function(){t.handleSEOData(s.result)})),_=(0,d.removeHtmlUnlawfulContent)(m),k=l.default.html2json(_,"article"),S=(0,d.handleHtml2jsonResult)(k,i,201),c.default.wxParse("article","original",S,t,0,(function(){var e=t.data.article.imageUrls;t.setData({"forwardInfo.imageUrl":e&&e.length?e[0]:v?v.split(",")[0]:"-1","forwardInfo.imageUrlResult":e&&e.length?e[0]:v?v.split(",")[0]:f}),t.addObserverReadEnd(),t.handleCityDataReturn(s.result)})),e.next=20;break;case 16:e.prev=16,e.t0=e.catch(1),console.error(e.t0),t.setData({pageNetworkFailed:e.t0.returncode&&e.t0.returncode<0,pageNoData:!0});case 20:case"end":return e.stop()}}),a,null,[[1,16]])})))()},addObserverReadEnd:function(){var e=this,t=this.data.readEndRportData;t&&(this.__observerCard=wx.createIntersectionObserver(),this.__observerCard.relativeToViewport({bottom:0}).observe("#articleEnd",(function(a){0!=a.intersectionRatio&&(getApp().AH_STAT.Event.stat("evt","click","recm_end_read_click",t),e.__observerCard.disconnect())})))},handleSEOData:function(e){var t=e.carCaseId,a=e.title,i=e.contentSummary,r=e.imgs,n=e.thumbnailimg,s=e.newkeywords,o=e.labelsName;try{var l={"@type":"general",uniq_id:"article_".concat(t),title:a,digest:i.substring(0,100),thumbs:n?[n]:r?r.split(","):"",tags:s?s.split(","):o?[o]:"汽车点评"};this.setData({wxScopeData:l})}catch(e){console.warn(e)}},handleCityDataReturn:function(e){var t=this;i.default.getArea().then((function(a){t.setData({cityInfo:JSON.parse(JSON.stringify(a)),bottomDataShow:!0},(function(){t.handleLikeDataReturn(e),t.handleSharePosterInfo(e)}))}))},handleLikeDataReturn:function(){var e=this.data,t=e.bizType,a=e.objectid,i=(0,h.likeQueryStatus)({bizId:a,bizType:t});this.setData({likeData:{status:i}})},handleSharePosterInfo:function(e){var t=this.data,a=t.articleTitle,i=t.memberInfo,r=i.avatar,n=i.nickname,s=t.forwardInfo.imageUrl,o=e.contentSummary.substring(0,100);this.setData({sharePosterInfo:{title:a,description:o,img:s,author:n,avatar:r||"https://x.autoimg.cn/space/images/head_120X120.gif",imgScale:!!s&&s.indexOf("/400x300_0_autohomecar__")>=0}})}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/commentDetail/index.js'});require("detailpackage/pages/commentDetail/index.js");$gwx7_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_38 || [];
function gz$gwx7_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'pageNoData']])
Z([3,'文章已被删除'])
Z([[10],[[7],[3,'wxScopeData']]])
Z([3,'article-page'])
Z([[7],[3,'objectid']])
Z([[7],[3,'bizType']])
Z([[7],[3,'flase']])
Z([[7],[3,'memberInfo']])
Z([[6],[[7],[3,'articleImages']],[3,'length']])
Z([[7],[3,'bottomDataShow']])
Z(z[4])
Z(z[5])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([[7],[3,'orientSetting']])
Z([[7],[3,'articleTitle']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_38=true;
var x=['./detailpackage/pages/cyq-pics/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_38_1()
var e2O=_mz(z,'app-navigation',['back',-1,'home',-1],[],e,s,gg)
_(r,e2O)
var t1O=_v()
_(r,t1O)
if(_oz(z,0,e,s,gg)){t1O.wxVkey=1
var b3O=_n('page-nodata')
_rz(z,b3O,'text',1,e,s,gg)
_(t1O,b3O)
}
else{t1O.wxVkey=2
var o4O=_n('wx-scope')
_rz(z,o4O,'wx:scope-data',2,e,s,gg)
var x5O=_n('view')
_rz(z,x5O,'class',3,e,s,gg)
var c8O=_mz(z,'article-author',['bizId',4,'bizType',1,'follow',2,'memberInfo',3],[],e,s,gg)
_(x5O,c8O)
var o6O=_v()
_(x5O,o6O)
if(_oz(z,8,e,s,gg)){o6O.wxVkey=1
}
var f7O=_v()
_(x5O,f7O)
if(_oz(z,9,e,s,gg)){f7O.wxVkey=1
var h9O=_mz(z,'recommend-about',['setSlotShow',-1,'bizId',10,'bizType',1,'cityid',2,'orientSetting',3,'title',4],[],e,s,gg)
_(f7O,h9O)
}
var o0O=_n('app-guide-addrule')
_(x5O,o0O)
o6O.wxXCkey=1
f7O.wxXCkey=1
f7O.wxXCkey=3
_(o4O,x5O)
_(t1O,o4O)
}
var cAP=_n('app-privacy-setting')
_rz(z,cAP,'id',15,e,s,gg)
_(r,cAP)
t1O.wxXCkey=1
t1O.wxXCkey=3
t1O.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/cyq-pics/index.wxml'] = [$gwx7_XC_38, './detailpackage/pages/cyq-pics/index.wxml'];else __wxAppCode__['detailpackage/pages/cyq-pics/index.wxml'] = $gwx7_XC_38( './detailpackage/pages/cyq-pics/index.wxml' );
	;__wxRoute = "detailpackage/pages/cyq-pics/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/cyq-pics/index.js";define("detailpackage/pages/cyq-pics/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=l(require("../../../requests/request.js")),n=l(require("../../../utils/debounce.js")),o=l(require("../../../service/user.js")),s=l(require("../../../utils/util.js")),c=l(require("../../../config.js")),u=l(require("../../../service/getSetting.js"));function l(e){return e&&e.__esModule?e:{default:e}}Page({data:{pageNoData:!1,navSlotShow:!1,navSlotShowHeight:70,bizType:700014,objectid:0,articleText:"",articleCover:"",articleImages:[],memberInfo:null,readEndRportData:"",wxScopeData:null,bottomDataShow:!1,orientSetting:!0},onLoad:(e=r(t().mark((function e(r){var i,n,o=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!getApp().globalCurrentPageStatus()){e.next=3;break}return getApp().globalCutOutShareAction(this),e.abrupt("return");case 3:return i=r.objectid,e.next=6,(0,u.default)();case 6:n=e.sent,this.setData({objectid:parseInt(i),orientSetting:1==n},(function(){o.getArticleDetail()}));try{this.data.readEndRportData=r.overobj?JSON.parse(r.overobj):""}catch(e){}getApp().AH_STAT.Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_cheyouquan_pics_pv",a(a({},r),{},{objectid:i}));case 11:case"end":return e.stop()}}),e,this)}))),function(t){return e.apply(this,arguments)}),onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){this.__observerCard&&this.__observerCard.disconnect()},onShareAppMessage:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,r=s.default.setQueryParam({objectid:t,sendfrom:"wechat"});return getApp().globalShareAction({title:a.title,imageUrl:a.imageUrl,path:"/detailpackage/pages/cyq-pics/index".concat(r)})},onShareTimeline:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,r=s.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:a.title,imageUrl:a.imageUrl,query:r})},detailImagePreview:(0,n.default)((function(e){var t=e.currentTarget.dataset.current,a=this.data.articleImages;wx.previewImage({current:t,urls:a})})),getArticleDetail:function(e){var a=this;return r(t().mark((function e(){var r,n,s,u;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=a.data.objectid,e.prev=1,n=o.default.getUser(),e.next=5,i.default.getCheyouquanDetail({data:{_nosignparams:"_appid,_v",userid:n?n.userid:0,v:c.default.statAppVersion,bizid:r,nocheck:0,videoid:"",type:1,pm:1}});case 5:if(!(s=e.sent).returncode&&s.result){e.next=8;break}throw s;case 8:u=s.result,a.setData({memberInfo:{memberId:u.userid,avatar:u.userimg||"https://x.autoimg.cn/space/images/head_120X120.gif",nickname:u.name,publishtime:u.showtime},articleTitle:u.title,articleText:u.title,articleImages:u.list.map((function(e){return e.imgurl})),forwardInfo:{title:u.title,imageUrl:u.coverimg}},(function(){a.addObserverReadEnd(),a.handleSEOData(s.result),a.handleCityDataReturn(s.result)})),e.next=16;break;case 12:e.prev=12,e.t0=e.catch(1),console.log(e.t0),a.setData({pageNoData:!0});case 16:case"end":return e.stop()}}),e,null,[[1,12]])})))()},addObserverReadEnd:function(){var e=this,t=this.data.readEndRportData;t&&(this.__observerCard=wx.createIntersectionObserver(),this.__observerCard.relativeToViewport({bottom:0}).observe("#articleEnd",(function(a){0!=a.intersectionRatio&&(getApp().ah_stat().Event.stat("evt","click","recm_end_read_click",t),e.__observerCard.disconnect())})))},handleSEOData:function(e){var t=this.data,a=t.objectid,r=t.articleText,i=t.articleTitle,n=t.articleImages;try{var o={"@type":"general",uniq_id:"article_".concat(a),title:i.substring(0,100),digest:r.substring(0,100),thumbs:n,tags:e.labels&&e.labels.length?e.labels.map((function(e){return e.labelname})):["汽车之家车友圈"]};this.setData({wxScopeData:o})}catch(e){console.warn(e)}},handleCityDataReturn:function(e){this.setData({bottomDataShow:!0},(function(){}))},onPageScroll:function(e){}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/cyq-pics/index.js'});require("detailpackage/pages/cyq-pics/index.js");$gwx7_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_39 || [];
function gz$gwx7_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'forwardInfo']]],[[6],[[7],[3,'forwardInfo']],[3,'imageUrl']]],[[7],[3,'koubeiScoreTable']]])
Z([[7],[3,'bizType']])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[2,'?:'],[[6],[[7],[3,'koubeiScoreTable']],[3,'mileage']],[[2,'+'],[[2,'+'],[1,'目前行驶：'],[[6],[[7],[3,'koubeiScoreTable']],[3,'mileage']]],[1,'公里']],[1,'']])
Z([[2,'?:'],[[6],[[7],[3,'koubeiScoreTable']],[3,'eleStr']],[[2,'+'],[[2,'+'],[1,'平均电耗：'],[[6],[[7],[3,'koubeiScoreTable']],[3,'eleStr']]],[1,'Wk/100km']],[[2,'?:'],[[6],[[7],[3,'koubeiScoreTable']],[3,'oilStr']],[[2,'+'],[[2,'+'],[1,'车主油耗：'],[[6],[[7],[3,'koubeiScoreTable']],[3,'oilStr']]],[1,'L/100km']],[1,'']]])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'sharePosterInfo']]])
Z([3,'koubei'])
Z([3,'interactivePoster'])
Z([[7],[3,'sharePosterInfo']])
Z([[7],[3,'pageNetworkFailed']])
Z([3,'reloadClick'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageNetworkFailed']]],[[7],[3,'pageNoData']]])
Z([3,'该内容已被删除！'])
Z([[7],[3,'objectid']])
Z([3,'onScroll'])
Z([3,'onScrollBottom'])
Z([3,'koubeiContainer article-page'])
Z(z[9])
Z([[7],[3,'intoView']])
Z([[2,'!'],[[7],[3,'pageDisableScrollY']]])
Z([1,true])
Z([[6],[[7],[3,'navData']],[3,'background']])
Z(z[20])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'navSlotShow']],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([3,'article-nav-info'])
Z([3,'center'])
Z(z[13])
Z(z[1])
Z([1,false])
Z([[7],[3,'memberInfo']])
Z(z[20])
Z(z[20])
Z([[7],[3,'pageCoverImage']])
Z([3,'page_hole_cover'])
Z([[2,'?:'],[[7],[3,'pageCoverImage']],[1,'transform: translateY(-40rpx);padding-top: 40rpx;'],[1,'']])
Z(z[13])
Z(z[1])
Z(z[28])
Z(z[29])
Z([[7],[3,'relatedSeriesInfo']])
Z([3,'koubei-carinfo'])
Z([[6],[[7],[3,'relatedSeriesInfo']],[3,'medal']])
Z([[7],[3,'koubeiScoreTable']])
Z([3,'koubei-carinfo-intro'])
Z([[2,'>'],[[6],[[7],[3,'koubeiScoreTable']],[3,'mileage']],[1,0]])
Z([[6],[[7],[3,'koubeiScoreTable']],[3,'showRange']])
Z([[6],[[7],[3,'koubeiScoreTable']],[3,'showBattery']])
Z([[2,'>'],[[6],[[7],[3,'koubeiScoreTable']],[3,'oilStr']],[1,0]])
Z([[6],[[7],[3,'appendsData']],[3,'isShow']])
Z([[6],[[7],[3,'appendsData']],[3,'isOpen']])
Z([3,'koubei-appends__tr flex-center flex-between'])
Z([[6],[[7],[3,'appendsData']],[3,'oilStr']])
Z([[6],[[7],[3,'appendsData']],[3,'eleStr']])
Z([3,'item'])
Z([[7],[3,'contentCards']])
Z([3,'index'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'name']],[[6],[[7],[3,'item']],[3,'content']]])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[6],[[7],[3,'item']],[3,'score']])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'subContent']],[3,'length']],[1,0]])
Z([3,'subIndex'])
Z([3,'subItem'])
Z([[6],[[7],[3,'item']],[3,'subContent']])
Z(z[60])
Z([[2,'&&'],[[6],[[7],[3,'subItem']],[3,'sceneName']],[[6],[[7],[3,'subItem']],[3,'sceneContent']]])
Z([[6],[[7],[3,'subItem']],[3,'sceneName']])
Z([3,'collectClick'])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z(z[13])
Z([3,'口碑'])
Z([[7],[3,'collectStatus']])
Z(z[1])
Z([[6],[[7],[3,'likeData']],[3,'status']])
Z([[6],[[7],[3,'relatedSeriesInfo']],[3,'seriesId']])
Z([[7],[3,'bottomDataShow']])
Z(z[74])
Z(z[13])
Z(z[1])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([[6],[[7],[3,'cityInfo']],[3,'cityname']])
Z([3,'relevantSeries'])
Z([3,'koubeirelevantSeries'])
Z(z[74])
Z(z[20])
Z(z[13])
Z(z[1])
Z(z[79])
Z([[7],[3,'orientSetting']])
Z(z[74])
Z([[7],[3,'articleTitle']])
Z([3,'activityOpenFloat'])
Z(z[28])
Z([[7],[3,'taskType']])
Z([3,'sendCommentCount'])
Z(z[1])
Z([3,'commentlist'])
Z(z[13])
Z([3,'carClick'])
Z(z[66])
Z([3,'commentClick'])
Z([3,'toCommentbar'])
Z(z[67])
Z(z[68])
Z(z[13])
Z(z[70])
Z(z[71])
Z([[7],[3,'commentCount']])
Z(z[1])
Z([3,'interactiveFixed'])
Z(z[73])
Z(z[74])
Z([3,'topic-news'])
Z(z[75])
Z([3,'appInquiry'])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([1,5400])
Z([[2,'&&'],[[6],[[7],[3,'relatedSeriesInfo']],[3,'seriesId']],[[7],[3,'detailLookItem']]])
Z(z[13])
Z(z[1])
Z(z[79])
Z(z[80])
Z([3,'detailInquiry'])
Z([[7],[3,'detailLookItem']])
Z([3,'koubeiInquiryPop'])
Z(z[20])
Z(z[74])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_39=true;
var x=['./detailpackage/pages/koubei-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_39_1()
var lCP=_v()
_(r,lCP)
if(_oz(z,0,e,s,gg)){lCP.wxVkey=1
var oHP=_mz(z,'interactive-forward',['bizType',1,'cover',1,'mileage',2,'oil',3],[],e,s,gg)
_(lCP,oHP)
}
var aDP=_v()
_(r,aDP)
if(_oz(z,5,e,s,gg)){aDP.wxVkey=1
var xIP=_mz(z,'interactive-poster',['bizType',6,'id',1,'sharedata',2],[],e,s,gg)
_(aDP,xIP)
}
var tEP=_v()
_(r,tEP)
if(_oz(z,9,e,s,gg)){tEP.wxVkey=1
var oJP=_n('app-network-failed')
_rz(z,oJP,'bind:reload',10,e,s,gg)
_(tEP,oJP)
}
var eFP=_v()
_(r,eFP)
if(_oz(z,11,e,s,gg)){eFP.wxVkey=1
var fKP=_n('page-nodata')
_rz(z,fKP,'text',12,e,s,gg)
_(eFP,fKP)
}
else if(_oz(z,13,e,s,gg)){eFP.wxVkey=2
var cLP=_mz(z,'scroll-view',['bindscroll',14,'bindscrolltolower',1,'class',2,'hidden',3,'scrollIntoView',4,'scrollY',5],[],e,s,gg)
var cOP=_mz(z,'app-navigation',['back',20,'background',1,'home',2],[],e,s,gg)
var oPP=_v()
_(cOP,oPP)
if(_oz(z,23,e,s,gg)){oPP.wxVkey=1
var lQP=_mz(z,'view',['class',24,'slot',1],[],e,s,gg)
var aRP=_mz(z,'article-author',['bizId',26,'bizType',1,'follow',2,'memberInfo',3,'nav',4,'noExt',5],[],e,s,gg)
_(lQP,aRP)
_(oPP,lQP)
}
oPP.wxXCkey=1
oPP.wxXCkey=3
_(cLP,cOP)
var hMP=_v()
_(cLP,hMP)
if(_oz(z,32,e,s,gg)){hMP.wxVkey=1
}
var tSP=_mz(z,'view',['class',33,'style',1],[],e,s,gg)
var bUP=_mz(z,'article-author',['bizId',35,'bizType',1,'follow',2,'memberInfo',3,'relatedSeriesInfo',4],[],e,s,gg)
_(tSP,bUP)
var oVP=_n('view')
_rz(z,oVP,'class',40,e,s,gg)
var xWP=_v()
_(oVP,xWP)
if(_oz(z,41,e,s,gg)){xWP.wxVkey=1
}
var oXP=_v()
_(oVP,oXP)
if(_oz(z,42,e,s,gg)){oXP.wxVkey=1
var fYP=_n('view')
_rz(z,fYP,'class',43,e,s,gg)
var cZP=_v()
_(fYP,cZP)
if(_oz(z,44,e,s,gg)){cZP.wxVkey=1
}
var h1P=_v()
_(fYP,h1P)
if(_oz(z,45,e,s,gg)){h1P.wxVkey=1
}
var o2P=_v()
_(fYP,o2P)
if(_oz(z,46,e,s,gg)){o2P.wxVkey=1
}
var c3P=_v()
_(fYP,c3P)
if(_oz(z,47,e,s,gg)){c3P.wxVkey=1
}
cZP.wxXCkey=1
h1P.wxXCkey=1
o2P.wxXCkey=1
c3P.wxXCkey=1
_(oXP,fYP)
}
xWP.wxXCkey=1
oXP.wxXCkey=1
_(tSP,oVP)
var eTP=_v()
_(tSP,eTP)
if(_oz(z,48,e,s,gg)){eTP.wxVkey=1
var o4P=_v()
_(eTP,o4P)
if(_oz(z,49,e,s,gg)){o4P.wxVkey=1
var l5P=_n('view')
_rz(z,l5P,'class',50,e,s,gg)
var a6P=_v()
_(l5P,a6P)
if(_oz(z,51,e,s,gg)){a6P.wxVkey=1
}
var t7P=_v()
_(l5P,t7P)
if(_oz(z,52,e,s,gg)){t7P.wxVkey=1
}
a6P.wxXCkey=1
t7P.wxXCkey=1
_(o4P,l5P)
}
o4P.wxXCkey=1
}
var e8P=_v()
_(tSP,e8P)
var b9P=function(xAQ,o0P,oBQ,gg){
var cDQ=_v()
_(oBQ,cDQ)
if(_oz(z,56,xAQ,o0P,gg)){cDQ.wxVkey=1
var oFQ=_v()
_(cDQ,oFQ)
if(_oz(z,57,xAQ,o0P,gg)){oFQ.wxVkey=1
var cGQ=_v()
_(oFQ,cGQ)
if(_oz(z,58,xAQ,o0P,gg)){cGQ.wxVkey=1
}
cGQ.wxXCkey=1
}
oFQ.wxXCkey=1
}
var hEQ=_v()
_(oBQ,hEQ)
if(_oz(z,59,xAQ,o0P,gg)){hEQ.wxVkey=1
var oHQ=_v()
_(hEQ,oHQ)
var lIQ=function(tKQ,aJQ,eLQ,gg){
var oNQ=_v()
_(eLQ,oNQ)
if(_oz(z,64,tKQ,aJQ,gg)){oNQ.wxVkey=1
var xOQ=_v()
_(oNQ,xOQ)
if(_oz(z,65,tKQ,aJQ,gg)){xOQ.wxVkey=1
}
xOQ.wxXCkey=1
}
oNQ.wxXCkey=1
return eLQ
}
oHQ.wxXCkey=2
_2z(z,62,lIQ,xAQ,o0P,gg,oHQ,'subItem','subIndex','subIndex')
}
cDQ.wxXCkey=1
hEQ.wxXCkey=1
return oBQ
}
e8P.wxXCkey=2
_2z(z,54,b9P,e,s,gg,e8P,'item','index','index')
var oPQ=_mz(z,'article-doc-option',['like',-1,'bind:collect',66,'bind:like',1,'bind:share',2,'bizId',3,'bizType',4,'collectStatus',5,'data-type',6,'likeStatus',7,'relatedSeriesId',8],[],e,s,gg)
_(tSP,oPQ)
eTP.wxXCkey=1
_(cLP,tSP)
var oNP=_v()
_(cLP,oNP)
if(_oz(z,75,e,s,gg)){oNP.wxVkey=1
var fQQ=_v()
_(oNP,fQQ)
if(_oz(z,76,e,s,gg)){fQQ.wxVkey=1
var cRQ=_mz(z,'relevant-car',['bizId',77,'bizType',1,'cityid',2,'cityname',3,'id',4,'otherRelevantId',5,'seriesIds',6,'showPrivacyPopup',7],[],e,s,gg)
_(fQQ,cRQ)
}
var hSQ=_mz(z,'recommend-about',['bizId',85,'bizType',1,'cityid',2,'orientSetting',3,'seriesIds',4,'title',5],[],e,s,gg)
var oTQ=_mz(z,'activity-open-float',['id',91,'isFixed',1,'taskType',2],[],e,s,gg)
_(hSQ,oTQ)
_(oNP,hSQ)
var cUQ=_n('ad-wx-banner')
_(oNP,cUQ)
var oVQ=_mz(z,'comment-list',['bind:sendCommentCount',94,'bizType',1,'id',2,'objectid',3],[],e,s,gg)
_(oNP,oVQ)
var lWQ=_mz(z,'interactive-fixed',['bind:car',98,'bind:collect',1,'bind:comment',2,'bind:commentFix',3,'bind:like',4,'bind:share',5,'bizId',6,'bizType',7,'collectStatus',8,'commentCount',9,'dataType',10,'id',11,'likeStatus',12,'relatedSeriesId',13,'theme',14],[],e,s,gg)
_(oNP,lWQ)
fQQ.wxXCkey=1
fQQ.wxXCkey=3
}
hMP.wxXCkey=1
oNP.wxXCkey=1
oNP.wxXCkey=3
_(eFP,cLP)
}
var bGP=_v()
_(r,bGP)
if(_oz(z,113,e,s,gg)){bGP.wxVkey=1
var tYQ=_n('app-inquiry')
_rz(z,tYQ,'id',114,e,s,gg)
_(bGP,tYQ)
var eZQ=_n('app-guide-addrule')
_(bGP,eZQ)
var b1Q=_mz(z,'app-user-login',['bind:success',115,'id',1,'zIndex',2],[],e,s,gg)
_(bGP,b1Q)
var aXQ=_v()
_(bGP,aXQ)
if(_oz(z,118,e,s,gg)){aXQ.wxVkey=1
var o2Q=_mz(z,'detail-inquiry',['bizId',119,'bizType',1,'cityid',2,'cityname',3,'id',4,'itemInfo',5,'otherRelevantId',6,'scrollPage',7,'seriesIds',8],[],e,s,gg)
_(aXQ,o2Q)
}
aXQ.wxXCkey=1
aXQ.wxXCkey=3
}
var x3Q=_n('app-privacy-setting')
_rz(z,x3Q,'id',128,e,s,gg)
_(r,x3Q)
var o4Q=_mz(z,'app-privacy-policy',['id',129,'zIndex',1],[],e,s,gg)
_(r,o4Q)
lCP.wxXCkey=1
lCP.wxXCkey=3
aDP.wxXCkey=1
aDP.wxXCkey=3
tEP.wxXCkey=1
tEP.wxXCkey=3
eFP.wxXCkey=1
eFP.wxXCkey=3
eFP.wxXCkey=3
bGP.wxXCkey=1
bGP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/koubei-detail/index.wxml'] = [$gwx7_XC_39, './detailpackage/pages/koubei-detail/index.wxml'];else __wxAppCode__['detailpackage/pages/koubei-detail/index.wxml'] = $gwx7_XC_39( './detailpackage/pages/koubei-detail/index.wxml' );
	;__wxRoute = "detailpackage/pages/koubei-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/koubei-detail/index.js";define("detailpackage/pages/koubei-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=g(require("../../../service/location.js")),r=g(require("../../../service/collect.js")),o=g(require("../../../requests/request.js")),s=g(require("../../../utils/debounce.js")),c=g(require("../../../service/user.js")),u=g(require("../../../utils/dayjs.js")),l=g(require("../../../utils/util.js")),d=g(require("../../../service/getSetting.js")),p=require("../../../service/like.js"),h=require("../../../utils/ImageCommon.js"),m=require("../../../service/getWxCode.js");function g(e){return e&&e.__esModule?e:{default:e}}var f,b,v=getApp().globalData.navigationBarHeight;function k(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=e.map((function(e){return e.photos=S(e.photos),e}));return t}function S(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=e.map((function(e){return e.heightPercent="".concat(e.height/e.width*100,"%"),e}));return t}function w(e,t,n){if(!t||0===t.length)return e;var i=t[0];return a(a({},e),{},{isShow:!0,timeDiffStr:n,oilStr:i.oilConsumption,eleStr:i.batteryConsumption,mileage:i.drivenKilometers})}Page({__loginBackFuncName:"",__observerCard:"",data:{navSlotShow:!1,navSlotShowHeight:128,pageNetworkFailed:!1,pageNoData:!1,bizType:11,objectid:0,articleTitle:"",memberInfo:null,contentCards:[],koubeiScoreTable:null,appendsData:{isShow:!1,isOpen:!1,timeDiffStr:"",oilStr:"",eleStr:"",mileage:""},relatedSeriesInfo:null,readEndRportData:"",sharePosterInfo:null,forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"},bottomDataShow:!1,cityInfo:null,likeData:null,collectStatus:null,detailLookItem:null,pageCoverImage:"",pageCoverImageShow:"",navData:{background:"transparent"},navigationBarHeight:v,intoView:"",taskType:0,pageDisableScrollY:!1,orientSetting:!0},onLoad:(b=n(t().mark((function e(n){var i,r,o,s,c=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this._isFirst=!0,!getApp().globalCurrentPageStatus()){e.next=4;break}return getApp().globalCutOutShareAction(this),e.abrupt("return");case 4:return(n=l.default.handleParameters(n)).objectid=n.koubeiid||n.objectid||0,i=n.objectid,r=n.showid||"",o=n.tasktype||0,this.data.showid=r,this.data.objectid=parseInt(i),e.next=13,(0,d.default)();case 13:s=e.sent,this.setData({showid:r,objectid:parseInt(i),taskType:o,orientSetting:1==s},(function(){c.getArticleDetail()}));try{this.data.readEndRportData=n.overobj?JSON.parse(n.overobj):""}catch(e){}getApp().AH_STAT.Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_koubei_detail_pv",a(a({},n),{},{seriesid:n.seriesid||0,objectid:n.koubeiid||0})),n.pageShowId=getApp().AH_STAT.Event.stat("evt","show",n.pageShowId,n);case 19:case"end":return e.stop()}}),e,this)}))),function(e){return b.apply(this,arguments)}),onReady:function(){},onShow:(f=n(t().mark((function e(){var n,r,o,s,u;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.data,r=n.selcity,o=n.cityInfo,!r){e.next=7;break}if(r.id!==o.cityid){e.next=4;break}return e.abrupt("return");case 4:this.setData({cityInfo:a(a({},o),{},{cityid:r.id,cityname:r.name,provinceid:r.provinceid}),selcity:""}),e.next=12;break;case 7:if(this._isFirst){e.next=12;break}return e.next=10,i.default.getArea();case 10:s=e.sent,this.prevCityId!=s.cityid&&this.setData({cityInfo:s});case 12:this._isFirst=!1,getApp().ah_stat().pvBegin("view/koubei/detail/detail"),this.__loginBackFuncName&&("refreshVotes"===this.__loginBackFuncName&&(this.data.articleVoids&&this.getVoteList(this.data.articleVoids,0),this.data.articlePkids&&this.getVoteList(this.data.articlePkids,1)),["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)&&(u=c.default.getUser())&&u.userid&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="");case 15:case"end":return e.stop()}}),e,this)}))),function(){return f.apply(this,arguments)}),onHide:function(){this.prevCityId=this.data.cityInfo?this.data.cityInfo.cityid:0,getApp().ah_stat().pvEnd("view/koubei/detail/detail")},onUnload:function(){getApp().ah_stat().pvEnd("view/koubei/detail/detail"),this.__observerCard&&this.__observerCard.disconnect()},onShareAppMessage:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,n=l.default.setQueryParam({objectid:t,sendfrom:"wechat"}),i=getApp().globalIsPc()&&a.imageUrl&&"-1"!=a.imageUrl;return getApp().globalShareAction({title:a.title,imageUrl:i?a.imageUrl:a.imageUrlResult,path:"/detailpackage/pages/koubei-detail/index".concat(n)})},onShareTimeline:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,n=l.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:a.title,imageUrl:getApp().globalIsPc()?a.imageUrl:a.imageUrlResult,query:n})},onScrollBottom:function(){console.log("到底啦~");var e=this.selectComponent("#commentlist");e&&e.getCommentData&&e.getCommentData()},onScroll:function(e){var t=this.data,a=t.navSlotShow,n=t.navSlotShowHeight,i=0;try{i=e.detail.scrollTop}catch(e){console.error(e)}i>n&&!a&&this.setData({"navData.background":"#FFFFFF",navSlotShow:!0}),i<=n&&a&&this.setData({"navData.background":"transparent",navSlotShow:!1})},reloadClick:function(){var e=this;this.setData({pageNetworkFailed:!1,pageNoData:!1},(function(){e.onLoad(e.options)}))},loginSuccessClick:function(){this.__loginBackFuncName&&("refreshVotes"===this.__loginBackFuncName&&(this.data.articleVoids&&this.getVoteList(this.data.articleVoids,0),this.data.articlePkids&&this.getVoteList(this.data.articlePkids,1)),["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="")},jumpKoubeiList:function(){var e=this.data.relatedSeriesInfo,t=e.seriesId,a=e.specId,n=this.data.objectid;getApp().AH_STAT.Event.stat("evt","click","auto_mini_koubei_detail_spec_click",{seriesId:t,specId:a,objectid:n}),wx.navigateTo({url:"/car-package/pages/spec/index?seriesid=".concat(t,"&specid=").concat(a)})},handleAppendSwitch:(0,s.default)((function(){var e=this.data.appendsData.isOpen;this.setData({"appendsData.isOpen":!e})})),detailImagePreview:(0,s.default)((function(t){var a=t.currentTarget.dataset.current,n=this.data,i=n.contentCards,r=n.pageCoverImage,o=[];i.map((function(t){if(t.images&&t.images.length>0){var a=t.images.map((function(e){return e.source}));o=[].concat(e(o),e(a))}t.subContent&&t.subContent.length>0&&t.subContent.map((function(t){var a=t.photos.map((function(e){return e.source}));o=[].concat(e(o),e(a))}))})),r&&o.unshift(r),wx.previewImage({current:a,urls:o})})),likeClick:(0,s.default)(function(){var e=n(t().mark((function e(a){var n,i,r,o;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.data,i=n.bizType,r=n.objectid,!(o=n.likeData).status){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,p.likeAction)({bizId:r,bizType:i});case 5:if("toLogin"!==e.sent){e.next=9;break}return this.__loginBackFuncName="likeClick",e.abrupt("return");case 9:this.setData({likeData:{status:!0,count:o.count+1}}),this.selectComponent("#interactiveFixed").likeSuccess();case 12:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),collectClick:(0,s.default)(function(){var e=n(t().mark((function e(a){var n,i,o,s,c;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=this.data,i=n.bizType,o=n.objectid,s=n.relatedSeriesInfo.specName,e.next=3,r.default.put({typeid:i,objid:o,objtitle:s,objurl:"https://k.autohome.com.cn/".concat(o),imgurl:""});case 3:if("toLogin"!==(c=e.sent)){e.next=6;break}return e.abrupt("return");case 6:this.setData({collectStatus:c}),c&&this.selectComponent("#interactiveFixed").collectSuccess();case 8:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),shareClick:(0,s.default)(function(){var e=n(t().mark((function e(a){var n,i=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,m.getWxCode)(9,this.data.objectid);case 2:n=e.sent,this.setData({"sharePosterInfo.codeImg":n},(function(){i.selectComponent("#interactivePoster").handlePoster()}));case 4:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),carClick:(0,s.default)(n(t().mark((function e(){var a,n;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data.detailLookItem,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:a.LINKID,seriesid:a.id,specid:a.specid}),n=this.selectComponent("#detailInquiry")){e.next=6;break}return console.error("未获取到看车组件实例"),e.abrupt("return");case 6:n.showClick(!0);case 7:case"end":return e.stop()}}),e,this)}))),300),sendCommentCount:function(e){var t=e.detail;this.setData({commentCount:t})},getArticleDetail:function(){var a=this;return n(t().mark((function n(){var i,r,s,c,d,p,m,g,f,b,v,C,y,_,I,D,x,A,j,N,T,F,P,R,B,q,L,U,O,V,E,H,z,Y,M,K,J,Q,W,G,X,Z,$,ee,te,ae,ne,ie,re,oe,se;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=a.data,r=i.objectid,s=i.showid,c=i.appendsData,t.prev=1,t.next=4,o.default.getKouBeiDetail({data:{isLoadAppend:1,eid:r,showid:s}});case 4:if(!(d=t.sent).returncode&&d.result){t.next=7;break}throw d;case 7:p=d.result,m=p.eid,g=p.nickName,f=p.headImage,b=p.lastAppend,v=p.carOwnershipPeriod,C=p.coverphoto,y=p.feelingSummary,_=p.brandId,I=p.brandName,D=p.seriesId,x=p.seriesName,A=p.specId,j=p.specImg,N=p.specName,T=p.electricity,F=p.appends,P=p.driveKiloMeter,R=p.price,B=p.oil,q=p.ip_location,L=p.boughtDate,U=p.boughtCityName,O=p.powerDrivenType,V=p.purpose,E=p.userId,H=p.boughtProvinceName,z=p.dealerName,Y=p.springRange,M=p.summerRange,K=p.winterCruisingRange,J=p.springBattery,Q=p.summerBattery,W=p.winterBattery,G=p.visitCount,X=p.medal,Z=p.writeSeason,$=(new Date).getMonth()+1,ee="",te="",ae="",ne=[6,7,8],ie=[1,2,12],[3,4,5,9,10,11].includes($)&&(ee=Y,te=J,ae="春秋"),ne.includes($)&&(ee=M,te=Q,ae="夏季"),ie.includes($)&&(ee=K,te=W,ae="冬季"),ee&&te||(1==Z&&(ee=Y,te=J,ae="春秋"),2==Z&&(ee=M,te=Q,ae="夏季"),3==Z&&(ee=K,te=W,ae="冬季")),n=d.result,re=[{name:"最满意",content:n.best},{name:"最不满意",content:n.worst},{name:"空间",score:n.spaceScore,content:n.spaceFeeling,images:S(n.spacePhotos),subContent:k(n.spaceScenes)},{name:"动力",score:n.powerScore,content:n.powerFeeling,images:S(n.powerPhotos),subContent:k(n.powerScenes)},{name:"操纵",score:n.maneuverabilityScore,content:n.maneuverabilityFeeling,images:S(n.maneuverabilityPhotos),subContent:k(n.maneuverabilityScenes)},{name:n.oil>=0&&"纯电动"!=n.powerName?"油耗":"电耗",score:n.oilScore,content:n.oilFeeling,images:S(n.oilPhotos),subContent:k(n.oilScenes)},{name:"舒适性",score:n.comfortablenessScore,content:n.comfortablenessFeeling,images:S(n.comfortablenessPhotos),subContent:k(n.comfortablenessScenes)},{name:"外观",score:n.apperanceScore,content:n.apperanceFeeling,images:S(n.apperancePhotos),subContent:k(n.apperanceScenes)},{name:"内饰",score:n.internalScore,content:n.internalFeeling,images:S(n.internalPhotos),subContent:k(n.internalScenes)},{name:"性价比",score:n.costefficientScore,content:n.costefficientFeeling,images:S(n.costefficientPhotos),subContent:k(n.costefficientScenes)},{name:"",score:0,content:"",images:S(n.koubeiPhotos),subContent:[]}],oe=w(c,F,v),se=[];try{re.map((function(t){if(t.images&&t.images.length>0){var a=t.images.map((function(e){return e.source}));se=[].concat(e(se),e(a))}t.subContent&&t.subContent.length>0&&t.subContent.map((function(t){var a=t.photos.map((function(e){return e.source}));se=[].concat(e(se),e(a))}))}))}catch(e){}a.setData({objectid:m,appParameter:"autohome://reputation/reputationdetail?seriesid=".concat(D,"&specid=").concat(A,"&koubeiid=").concat(m,"&from=19"),articleTitle:y,memberInfo:{avatar:f?"https://car3.autoimg.cn/cardfs/product".concat(f):"https://x.autoimg.cn/space/images/head_120X120.gif",nickname:g,publishtime:(0,u.default)(b).format("YYYY-MM-DD HH:mm"),publishIpName:q,memberId:E,viewCountresult:G?l.default.handelViewCount(G):0},relatedSeriesInfo:{brandId:_,brandName:I,seriesid:D,seriesId:D,seriesName:x,specId:A,specImg:j,specName:N,medal:X},appendsData:oe,contentCards:re,koubeiScoreTable:{price:R,oilStr:0===O?B.toFixed(1):0,eleStr:1===O?T:0,mileage:P,buyTime:(0,u.default)(L).format("YYYY年M月"),buyTimeOriginal:L,buyCity:U,buyUseTo:(V||[]).map((function(e){return e.purposename})).join(","),boughtProvinceName:H,dealerName:z,showRange:ee,showBattery:te?te.toFixed(1):"",showText:ae},forwardInfo:{title:"汽车口碑-"+y,imageUrl:C&&C.url?C.url:se.length&&se[0]?se[0]:j||"-1",imageUrlResult:C&&C.url?C.url:se.length&&se[0]?se[0]:j||a.data.forwardInfo.imageUrlResult},pageCoverImage:C&&C.url?C.url:"",pageCoverImageShow:C&&C.url?h.ImageCommon.ConvartImage(C.url,"750x0_c42_"):""},(function(){a.addObserverReadEnd(),a.handleCityDataReturn(d.result)})),t.next=30;break;case 26:t.prev=26,t.t0=t.catch(1),console.error(t.t0),a.setData({pageNetworkFailed:t.t0.returncode&&t.t0.returncode<0,pageNoData:!0});case 30:case"end":return t.stop()}var n}),n,null,[[1,26]])})))()},addObserverReadEnd:function(){var e=this,t=this.data.readEndRportData;t&&(this.__observerCard=wx.createIntersectionObserver(),this.__observerCard.relativeToViewport({bottom:0}).observe("#articleEnd",(function(a){0!=a.intersectionRatio&&(getApp().AH_STAT.Event.stat("evt","click","recm_end_read_click",t),e.__observerCard.disconnect())})))},commentClick:(0,s.default)((function(e){this.selectComponent("#commentlist").clickReply(e)}),300),loginSuccessSendReyly:function(){this.selectComponent("#commentlist").loginSuccSending()},toCommentbar:function(){this.setData({intoView:"reply-anchor-point"})},handleCityDataReturn:function(e){var t=this;e&&i.default.getArea().then((function(a){t.setData({cityInfo:JSON.parse(JSON.stringify(a)),bottomDataShow:!0},(function(){t.handleLikeDataReturn(e),t.handlecollectStatusReturn(),t.handleSharePosterInfo(e)}))}))},handleLikeDataReturn:function(){var e=arguments,a=this;return n(t().mark((function n(){var i,r,o,s,c,u,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=e.length>0&&void 0!==e[0]?e[0]:null,r=a.data,o=r.bizType,s=r.objectid,c=r.likeData,u=0,i?u=parseInt(i.likecount||0):c&&(u=c.count),l=(0,p.likeQueryStatus)({bizId:s,bizType:o}),a.setData({likeData:{status:l,count:l?u+1:u}});case 6:case"end":return t.stop()}}),n)})))()},handlecollectStatusReturn:function(){var e=this;return n(t().mark((function a(){var n,i,o,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data,i=n.bizType,o=n.objectid,t.next=3,r.default.selectList({typeid:i,objid:o});case 3:s=t.sent,e.setData({collectStatus:s});case 5:case"end":return t.stop()}}),a)})))()},handleSharePosterInfo:function(e){var t=this.data,a=t.articleTitle,n=(t.contentCards,t.memberInfo),i=n.avatar,r=n.nickname,o=n.publishtime,s=t.relatedSeriesInfo,c=s.seriesName,u=s.specName,d=t.forwardInfo.imageUrl,p=t.koubeiScoreTable,h=(p.buyTimeOriginal,p.mileage);this.setData({sharePosterInfo:{isKoubei:!0,title:a,avatar:i,author:r,viewcount:e.visitCount?l.default.handelViewCount(e.visitCount):0,replyCount:0|e.commentCount,likeCount:0|e.helpfulCount,publishtime:o,img:d,imgScale:d.indexOf("/400x300_0_autohomecar__")>=0,seriesSpecName:"".concat(c," ").concat(u),driveKiloMeter:h,boughtDate:e.carOwnershipPeriod,medal:e.medal}})}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/koubei-detail/index.js'});require("detailpackage/pages/koubei-detail/index.js");$gwx7_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_40 || [];
function gz$gwx7_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'forwardInfo']]],[[6],[[7],[3,'forwardInfo']],[3,'imageUrl']]],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([[6],[[7],[3,'memberInfo']],[3,'nickname']])
Z([1,12])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[2,'?:'],[[6],[[6],[[7],[3,'wxScopeData']],[3,'tags']],[1,0]],[[6],[[6],[[7],[3,'wxScopeData']],[3,'tags']],[1,0]],[1,'']])
Z([[6],[[7],[3,'memberInfo']],[3,'viewcountNum']])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'sharePosterInfo']]])
Z([3,'article'])
Z([3,'interactivePoster'])
Z([[7],[3,'sharePosterInfo']])
Z([3,'onScroll'])
Z([3,'onScrollBottom'])
Z([3,'scroll__view'])
Z([[7],[3,'intoView']])
Z([1,true])
Z([[7],[3,'networkAwait']])
Z(z[14])
Z(z[14])
Z([[2,'&&'],[[7],[3,'memberInfo']],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([3,'article-nav-info'])
Z([3,'center'])
Z([[7],[3,'objectid']])
Z(z[2])
Z([[7],[3,'memberInfo']])
Z(z[14])
Z(z[14])
Z(z[14])
Z([[7],[3,'pageNetworkFailed']])
Z([3,'reloadClick'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageNetworkFailed']]],[[7],[3,'pageNoData']]])
Z([3,'文章已删除'])
Z(z[21])
Z([[10],[[7],[3,'wxScopeData']]])
Z([3,'article-page'])
Z(z[27])
Z([[7],[3,'articleImages']])
Z([[7],[3,'bottomDataShow']])
Z([[7],[3,'relatedSeriesIds']])
Z(z[21])
Z([[7],[3,'bizType']])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([[6],[[7],[3,'cityInfo']],[3,'cityname']])
Z([3,'relevantSeries'])
Z([3,'detailInquiryInfo'])
Z(z[37])
Z(z[14])
Z([[6],[[7],[3,'memberInfo']],[3,'publishtime']])
Z([3,'collectClick'])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z(z[21])
Z([3,'车家号轻文'])
Z([[7],[3,'collectStatus']])
Z(z[39])
Z([[6],[[7],[3,'likeData']],[3,'status']])
Z(z[40])
Z([3,'102'])
Z([3,'sendCommentCount'])
Z(z[39])
Z([3,'commentlist'])
Z(z[21])
Z([3,'carClick'])
Z(z[47])
Z([3,'commentClick'])
Z([3,'toCommentbar'])
Z(z[48])
Z(z[49])
Z(z[21])
Z(z[51])
Z(z[52])
Z([[7],[3,'commentCount']])
Z(z[2])
Z([3,'interactiveFixed'])
Z(z[54])
Z([[7],[3,'relatedSeriesId']])
Z([3,'topic-news'])
Z(z[39])
Z(z[74])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([1,5400])
Z(z[36])
Z([3,'appInquiry'])
Z([[2,'&&'],[[7],[3,'relatedSeriesIds']],[[7],[3,'detailLookItem']]])
Z(z[21])
Z(z[39])
Z(z[40])
Z(z[41])
Z([3,'detailInquiry'])
Z([[7],[3,'detailLookItem']])
Z(z[42])
Z(z[14])
Z(z[37])
Z(z[78])
Z(z[79])
Z(z[80])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_40=true;
var x=['./detailpackage/pages/lighttext/lighttext.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_40_1()
var c6Q=_v()
_(r,c6Q)
if(_oz(z,0,e,s,gg)){c6Q.wxVkey=1
var c9Q=_mz(z,'interactive-forward',['authorName',1,'bizType',1,'cover',2,'labelName',3,'viewCount',4],[],e,s,gg)
_(c6Q,c9Q)
}
var h7Q=_v()
_(r,h7Q)
if(_oz(z,6,e,s,gg)){h7Q.wxVkey=1
var o0Q=_mz(z,'interactive-poster',['bizType',7,'id',1,'sharedata',2],[],e,s,gg)
_(h7Q,o0Q)
}
var lAR=_mz(z,'scroll-view',['bindscroll',10,'bindscrolltolower',1,'class',2,'scrollIntoView',3,'scrollY',4],[],e,s,gg)
var eDR=_n('page-loading')
_rz(z,eDR,'networkAwait',15,e,s,gg)
_(lAR,eDR)
var bER=_mz(z,'app-navigation',['back',16,'home',1],[],e,s,gg)
var oFR=_v()
_(bER,oFR)
if(_oz(z,18,e,s,gg)){oFR.wxVkey=1
var xGR=_mz(z,'view',['class',19,'slot',1],[],e,s,gg)
var oHR=_mz(z,'article-author',['bizId',21,'bizType',1,'memberInfo',2,'nav',3,'noExt',4,'shortStyle',5],[],e,s,gg)
_(xGR,oHR)
_(oFR,xGR)
}
oFR.wxXCkey=1
oFR.wxXCkey=3
_(lAR,bER)
var aBR=_v()
_(lAR,aBR)
if(_oz(z,27,e,s,gg)){aBR.wxVkey=1
var fIR=_n('app-network-failed')
_rz(z,fIR,'bind:reload',28,e,s,gg)
_(aBR,fIR)
}
var tCR=_v()
_(lAR,tCR)
if(_oz(z,29,e,s,gg)){tCR.wxVkey=1
var cJR=_n('page-nodata')
_rz(z,cJR,'text',30,e,s,gg)
_(tCR,cJR)
}
else if(_oz(z,31,e,s,gg)){tCR.wxVkey=2
var hKR=_n('wx-scope')
_rz(z,hKR,'wx:scope-data',32,e,s,gg)
var oLR=_mz(z,'view',['class',33,'hidden',1],[],e,s,gg)
var oNR=_n('Banner')
_rz(z,oNR,'list',35,e,s,gg)
_(oLR,oNR)
var cMR=_v()
_(oLR,cMR)
if(_oz(z,36,e,s,gg)){cMR.wxVkey=1
var lOR=_v()
_(cMR,lOR)
if(_oz(z,37,e,s,gg)){lOR.wxVkey=1
var tQR=_mz(z,'relevant-car',['bizId',38,'bizType',1,'cityid',2,'cityname',3,'id',4,'otherRelevantId',5,'seriesIds',6,'showPrivacyPopup',7],[],e,s,gg)
_(lOR,tQR)
}
var aPR=_v()
_(cMR,aPR)
if(_oz(z,46,e,s,gg)){aPR.wxVkey=1
}
var eRR=_mz(z,'article-doc-option',['like',-1,'bind:collect',47,'bind:like',1,'bind:share',2,'bizId',3,'bizType',4,'collectStatus',5,'data-type',6,'likeStatus',7],[],e,s,gg)
_(cMR,eRR)
var bSR=_mz(z,'resources-banner',['cityId',55,'clientType',1],[],e,s,gg)
_(cMR,bSR)
var oTR=_n('ad-wx-banner')
_(cMR,oTR)
var xUR=_mz(z,'comment-list',['bind:sendCommentCount',57,'bizType',1,'id',2,'objectid',3],[],e,s,gg)
_(cMR,xUR)
var oVR=_mz(z,'interactive-fixed',['bind:car',61,'bind:collect',1,'bind:comment',2,'bind:commentFix',3,'bind:like',4,'bind:share',5,'bizId',6,'bizType',7,'collectStatus',8,'commentCount',9,'dataType',10,'id',11,'likeStatus',12,'relatedSeriesId',13,'theme',14],[],e,s,gg)
_(cMR,oVR)
lOR.wxXCkey=1
lOR.wxXCkey=3
aPR.wxXCkey=1
}
var fWR=_mz(z,'app-guide-addrule',['biztype',76,'seriesid',1],[],e,s,gg)
_(oLR,fWR)
var cXR=_mz(z,'app-user-login',['bind:success',78,'id',1,'zIndex',2],[],e,s,gg)
_(oLR,cXR)
cMR.wxXCkey=1
cMR.wxXCkey=3
_(hKR,oLR)
_(tCR,hKR)
}
aBR.wxXCkey=1
aBR.wxXCkey=3
tCR.wxXCkey=1
tCR.wxXCkey=3
tCR.wxXCkey=3
_(r,lAR)
var o8Q=_v()
_(r,o8Q)
if(_oz(z,81,e,s,gg)){o8Q.wxVkey=1
var oZR=_n('app-guide-addrule')
_(o8Q,oZR)
var c1R=_n('app-inquiry')
_rz(z,c1R,'id',82,e,s,gg)
_(o8Q,c1R)
var hYR=_v()
_(o8Q,hYR)
if(_oz(z,83,e,s,gg)){hYR.wxVkey=1
var o2R=_mz(z,'detail-inquiry',['bizId',84,'bizType',1,'cityid',2,'cityname',3,'id',4,'itemInfo',5,'otherRelevantId',6,'scrollPage',7,'seriesIds',8],[],e,s,gg)
_(hYR,o2R)
}
var l3R=_mz(z,'app-user-login',['bind:success',93,'id',1,'zIndex',2],[],e,s,gg)
_(o8Q,l3R)
hYR.wxXCkey=1
hYR.wxXCkey=3
}
var a4R=_n('app-privacy-setting')
_rz(z,a4R,'id',96,e,s,gg)
_(r,a4R)
var t5R=_mz(z,'app-privacy-policy',['id',97,'zIndex',1],[],e,s,gg)
_(r,t5R)
c6Q.wxXCkey=1
c6Q.wxXCkey=3
h7Q.wxXCkey=1
h7Q.wxXCkey=3
o8Q.wxXCkey=1
o8Q.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/lighttext/lighttext.wxml'] = [$gwx7_XC_40, './detailpackage/pages/lighttext/lighttext.wxml'];else __wxAppCode__['detailpackage/pages/lighttext/lighttext.wxml'] = $gwx7_XC_40( './detailpackage/pages/lighttext/lighttext.wxml' );
	;__wxRoute = "detailpackage/pages/lighttext/lighttext";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/lighttext/lighttext.js";define("detailpackage/pages/lighttext/lighttext.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=m(require("../../utils/handleArticleParagraph.js")),n=m(require("../../../service/location.js")),o=m(require("../../../service/collect.js")),s=m(require("../../../requests/request.js")),c=m(require("../../../utils/debounce.js")),l=m(require("../../../service/user.js")),u=m(require("../../../utils/util.js")),d=m(require("../../../service/getSetting.js")),h=require("../../../utils/ImageCommon.js"),p=require("../../../service/like.js"),g=require("../../../service/getWxCode.js");function m(e){return e&&e.__esModule?e:{default:e}}var f,v="",b=getApp().globalData.navigationBarHeight;Page({__loginBackFuncName:"",data:{pageNetworkFailed:!1,pageNoData:!1,navSlotShow:!0,navSlotShowHeight:70,bizType:13,objectid:0,articleText:"",articleCover:"",articleImages:[],memberInfo:null,readEndRportData:"",forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"},wxScopeData:null,bottomDataShow:!1,likeData:null,collectStatus:null,webUrl:"",sharePosterInfo:null,intoView:"",navigationBarHeight:b,orientSetting:!0,relatedSeriesId:0,relatedSeriesIds:""},onLoad:(f=r(t().mark((function e(r){var i,n,o=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!getApp().globalCurrentPageStatus()){e.next=3;break}return getApp().globalCutOutShareAction(this),e.abrupt("return");case 3:return i=r.objectid||r.id,e.next=6,(0,d.default)();case 6:n=e.sent,this.setData({objectid:parseInt(i),orientSetting:1==n},(function(){o.getArticleDetail()}));try{this.data.readEndRportData=r.overobj?JSON.parse(r.overobj):""}catch(e){}getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_chejiahao_short_pv",a(a({},r),{},{objectid:i})),1036==getApp().globalData.scene&&getApp().ah_stat().Event.stat("evt","show","share_chejiahao_qingwen",{fromsource:20030});case 11:case"end":return e.stop()}}),e,this)}))),function(e){return f.apply(this,arguments)}),onReady:function(){},onShow:function(){if(v="view/article/chejiahao/album",getApp().ah_stat().pvBegin(v),this.__loginBackFuncName){if(["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)){var e=l.default.getUser();e&&e.userid&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]())}this.__loginBackFuncName=""}},onHide:function(){v&&getApp().ah_stat().pvEnd(v)},onUnload:function(){v&&getApp().ah_stat().pvEnd(v),this.__observerCard&&this.__observerCard.disconnect()},onPullDownRefresh:function(){},onShareAppMessage:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,r=u.default.setQueryParam({objectid:t,sendfrom:"wechat"}),i=getApp().globalIsPc()&&a.imageUrl&&"-1"!=a.imageUrl;return getApp().globalShareAction({title:a.title,imageUrl:i?a.imageUrl:a.imageUrlResult,path:"/detailpackage/pages/lighttext/lighttext".concat(r)})},onShareTimeline:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,r=u.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:a.title,imageUrl:getApp().globalIsPc()?a.imageUrl:a.imageUrlResult,query:r})},onScroll:function(e){var t=this.data,a=t.navSlotShow,r=t.navSlotShowHeight,i=0;try{i=e.detail.scrollTop}catch(e){}i>r&&!a&&this.setData({navSlotShow:!0}),i<=r&&a&&this.setData({navSlotShow:!1})},reloadClick:function(){var e=this;this.setData({pageNetworkFailed:!1,pageNoData:!1},(function(){e.onLoad(e.options)}))},loginSuccessClick:function(){this.__loginBackFuncName&&(["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="")},detailImagePreview:(0,c.default)((function(e){var t=e.currentTarget.dataset.current,a=this.data.articleImages;wx.previewImage({current:h.ImageCommon.ConvartImage(t,"750x0_0_q100_"),urls:a.map((function(e){return h.ImageCommon.ConvartImage(e,"750x0_0_q100_")}))})})),likeClick:(0,c.default)(function(){var e=r(t().mark((function e(a){var r,i,n,o,s,c=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,i=r.bizType,n=r.objectid,!r.likeData.status){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,p.likeAction)({bizId:n,bizType:i});case 5:if("toLogin"!==(o=e.sent)){e.next=9;break}return this.__loginBackFuncName="likeClick",e.abrupt("return");case 9:o&&this.selectComponent("#interactiveFixed").likeSuccess(),s=setTimeout((function(){clearTimeout(s),c.handleLikeDataReturn()}),300);case 11:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),carClick:(0,c.default)(r(t().mark((function e(){var a,r;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data.detailLookItem,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:a.LINKID,seriesid:a.id,specid:a.specid}),r=this.selectComponent("#detailInquiry")){e.next=6;break}return console.error("未获取到看车组件实例"),e.abrupt("return");case 6:r.showClick(!0);case 7:case"end":return e.stop()}}),e,this)}))),300),collectClick:(0,c.default)(function(){var a=r(t().mark((function a(r){var i,n,s,c,l,u,d,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=this.data,n=i.webUrl,s=i.objectid,c=i.articleTitle,l=i.articleCover,u=i.articleImages,d=u,l&&(d=[l].concat(e(d))),t.next=5,o.default.put({imgurl:d&&d.length?d[0]:"",objtitle:c,objid:s,objurl:n,typeid:5,subtype:13});case 5:if("toLogin"!==(h=t.sent)){t.next=9;break}return this.__loginBackFuncName="collectClick",t.abrupt("return");case 9:if(this.setData({collectStatus:h}),!h){t.next=14;break}return this.selectComponent("#interactiveFixed").collectSuccess(),t.abrupt("return");case 14:case"end":return t.stop()}}),a,this)})));return function(e){return a.apply(this,arguments)}}(),300),shareClick:(0,c.default)(function(){var e=r(t().mark((function e(a){var r,i=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,g.getWxCode)(24,this.data.objectid);case 2:r=e.sent,this.setData({"sharePosterInfo.codeImg":r},(function(){i.selectComponent("#interactivePoster").handlePoster()}));case 4:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),getArticleDetail:function(){var e=this;return r(t().mark((function a(){var r,n,o,c,d,h,p,g,m,f,v,b,k,_,w;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,n=r.bizType,o=r.objectid,t.prev=1,c={articleId:o,type:4,startIndex:1},(d=l.default.getUser())&&d.userid&&(c.userId=d.userid),t.next=7,s.default.getArticlesPicAndTwo({data:c});case 7:if(!(h=t.sent).returncode&&h.result){t.next=10;break}throw h;case 10:p=h.result,g=p.album,m=p.author,f=p.pcurl,v=p.publishtime,b=p.ipprovince,k=p.seriesids,e.articleParagraph=new i.default({bizType:n,self:e,bizId:o}),e.data.webUrl=f,_=(g.list||[]).map((function(e){return e.image})),w=k.toString(),e.setData({memberInfo:{memberId:m.userid,avatar:m.avatar,nickname:m.nickname,publishtime:"".concat(v,"  ").concat(u.default.handelViewCount(g.pv||0),"浏览"),viewcount:u.default.handelViewCount(g.pv||0),viewcountNum:g.pv||0,publishIpName:b},articleTitle:g.title,articleCover:g.pic,articleText:g.list.length?g.list[0].summary:"",articleImages:_,relatedSeriesIds:w,relatedSeriesId:w?w.split(",")[0]:0,forwardInfo:{title:"汽车资讯："+g.title,imageUrl:g.pic?g.pic:"-1",imageUrlResult:g.pic?g.pic:e.data.forwardInfo.imageUrlResult}},(function(){e.observeParagraph(),e.addObserverReadEnd(),e.handleSEOData(h.result),e.handleCityDataReturn(h.result)})),t.next=22;break;case 18:t.prev=18,t.t0=t.catch(1),console.error(t.t0),e.setData({pageNetworkFailed:t.t0.returncode&&t.t0.returncode<0,pageNoData:!0});case 22:case"end":return t.stop()}}),a,null,[[1,18]])})))()},observeParagraph:function(){var e=this;this.__observerParagrah=wx.createIntersectionObserver(),this.__observerParagrah.relativeToViewport({top:-100,bottom:-60}).observe(".article__textbox",(function(t){0!=t.intersectionRatio?e.articleParagraph.showClick(-1,t.time):e.articleParagraph.hideClick(-1,t.time)}))},addObserverReadEnd:function(){var e=this,t=this.data.readEndRportData;t&&(this.__observerCard=wx.createIntersectionObserver(),this.__observerCard.relativeToViewport({bottom:0}).observe("#articleEnd",(function(a){0!=a.intersectionRatio&&(getApp().ah_stat().Event.stat("evt","click","recm_end_read_click",t),e.__observerCard.disconnect())})))},handleSEOData:function(e){var t=e.album.tag,a=this.data,r=a.objectid,i=a.articleTitle,n=a.articleText,o=a.articleImages;try{var s={"@type":"general",uniq_id:"article_".concat(r),title:i.substring(0,100),digest:n.substring(0,100),thumbs:o,tags:t?t.split(","):[]};this.setData({wxScopeData:s})}catch(e){console.warn(e)}},handleLikeDataReturn:function(){var e=this;return r(t().mark((function a(){var r,i,n,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,i=r.bizType,n=r.objectid,t.next=3,(0,p.likeQueryDataByAPI)({bizId:n,bizType:i});case 3:o=t.sent,e.setData({likeData:o});case 5:case"end":return t.stop()}}),a)})))()},handleCityDataReturn:function(e){var t=this;n.default.getArea().then((function(a){t.setData({cityInfo:JSON.parse(JSON.stringify(a)),bottomDataShow:!0},(function(){t.handleLikeDataReturn(e),t.handlecollectStatusReturn(),t.handleSharePosterInfo(e)}))}))},handlecollectStatusReturn:function(){var e=this;return r(t().mark((function a(){var r,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.objectid,t.next=3,o.default.selectList({objid:r,typeid:5});case 3:i=t.sent,e.setData({collectStatus:i});case 5:case"end":return t.stop()}}),a)})))()},handleSharePosterInfo:function(e){var t=this.data,a=t.memberInfo,r=a.avatar,i=a.nickname,n=a.viewcount,o=t.articleTitle,s=t.articleText,c=t.articleCover,l=s.substring(0,100);this.setData({sharePosterInfo:{title:o,img:c,description:l,author:i,viewcount:n,avatar:r||"https://x.autoimg.cn/space/images/head_120X120.gif"}})},onScrollBottom:function(e){console.log("到底啦~");var t=this.selectComponent("#commentlist");t&&t.getCommentData&&t.getCommentData()},sendCommentCount:function(e){var t=e.detail;this.setData({commentCount:t})},toCommentbar:function(){this.setData({intoView:"reply-anchor-point"})},commentClick:(0,c.default)((function(e){this.selectComponent("#commentlist").clickReply(e)}),300),loginSuccessSendReyly:function(){this.selectComponent("#commentlist").loginSuccSending()}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/lighttext/lighttext.js'});require("detailpackage/pages/lighttext/lighttext.js");$gwx7_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_41 || [];
function gz$gwx7_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'transparent'])
Z([3,'#ffffff'])
Z(z[0])
Z([3,'white'])
Z([3,''])
Z([[7],[3,'pageNetworkFailed']])
Z([3,'reloadClick'])
Z([3,'black'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageNetworkFailed']]],[[7],[3,'pageNoData']]])
Z([3,'视频已删除'])
Z([[7],[3,'objectid']])
Z([3,'swiperChange'])
Z([3,'video-swiper'])
Z([[7],[3,'setSwiperCurrent']])
Z([3,'300'])
Z(z[0])
Z([[7],[3,'videoList']])
Z([3,'index'])
Z([3,'video-swiper-item'])
Z([3,'playEndClick'])
Z([3,'pauseVideo'])
Z([[7],[3,'index']])
Z([[7],[3,'isPause']])
Z([[6],[[7],[3,'item']],[3,'videoIdName']])
Z([[7],[3,'currentIndex']])
Z([[6],[[6],[[7],[3,'item']],[3,'videoInfo']],[3,'cover']])
Z([[6],[[6],[[7],[3,'item']],[3,'videoInfo']],[3,'videoUrl']])
Z([3,'videoEvent'])
Z([3,'info-box'])
Z([3,'clickComment'])
Z(z[21])
Z([3,'playVideo'])
Z([[2,'==='],[[7],[3,'currentIndex']],[[7],[3,'index']]])
Z([[7],[3,'commentCount']])
Z([[7],[3,'item']])
Z([[2,'>'],[[6],[[7],[3,'videoList']],[3,'length']],[1,0]])
Z([3,'appInquiry'])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([1,5400])
Z([3,'guide-share'])
Z(z[0])
Z([1,30])
Z([3,'clickReply'])
Z([3,'renewLike'])
Z([3,'sendCommentCount'])
Z([1,0])
Z([3,'comment-pop'])
Z([[6],[[6],[[7],[3,'videoList']],[[7],[3,'currentIndex']]],[3,'videoid']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_41=true;
var x=['./detailpackage/pages/little-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_41_1()
var o0R=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,o0R)
var b7R=_v()
_(r,b7R)
if(_oz(z,6,e,s,gg)){b7R.wxVkey=1
var fAS=_mz(z,'app-network-failed',['bind:reload',7,'theme',1],[],e,s,gg)
_(b7R,fAS)
}
var o8R=_v()
_(r,o8R)
if(_oz(z,9,e,s,gg)){o8R.wxVkey=1
var cBS=_n('page-nodata')
_rz(z,cBS,'text',10,e,s,gg)
_(o8R,cBS)
}
else if(_oz(z,11,e,s,gg)){o8R.wxVkey=2
var hCS=_mz(z,'swiper',['bindchange',12,'class',1,'current',2,'duration',3,'vertical',4],[],e,s,gg)
var oDS=_v()
_(hCS,oDS)
var cES=function(lGS,oFS,aHS,gg){
var eJS=_n('swiper-item')
_rz(z,eJS,'class',19,lGS,oFS,gg)
var bKS=_mz(z,'video-wrap',['bind:ended',20,'bind:pause',1,'index',2,'isPause',3,'name',4,'playIndex',5,'poster',6,'src',7],[],lGS,oFS,gg)
_(eJS,bKS)
var oLS=_mz(z,'view',['bindtap',28,'class',1],[],lGS,oFS,gg)
var xMS=_mz(z,'video-mask',['bind:comment',30,'bind:pause',1,'bind:play',2,'blockShow',3,'commentCount',4,'itemdata',5],[],lGS,oFS,gg)
_(oLS,xMS)
_(eJS,oLS)
_(aHS,eJS)
return aHS
}
oDS.wxXCkey=4
_2z(z,17,cES,e,s,gg,oDS,'item','index','index')
_(o8R,hCS)
}
var x9R=_v()
_(r,x9R)
if(_oz(z,36,e,s,gg)){x9R.wxVkey=1
var oNS=_n('app-inquiry')
_rz(z,oNS,'id',37,e,s,gg)
_(x9R,oNS)
var fOS=_n('app-guide-addrule')
_(x9R,fOS)
var cPS=_mz(z,'app-user-login',['bind:success',38,'id',1,'zIndex',2],[],e,s,gg)
_(x9R,cPS)
var hQS=_mz(z,'app-guide-share',['id',41,'isFixed',1],[],e,s,gg)
_(x9R,hQS)
var oRS=_mz(z,'comment-list-pop',['appid',43,'bind:clickReply',1,'bind:renewLike',2,'bind:sendCommentCount',3,'bizType',4,'id',5,'objectid',6],[],e,s,gg)
_(x9R,oRS)
}
var cSS=_n('app-privacy-setting')
_rz(z,cSS,'id',50,e,s,gg)
_(r,cSS)
b7R.wxXCkey=1
b7R.wxXCkey=3
o8R.wxXCkey=1
o8R.wxXCkey=3
o8R.wxXCkey=3
x9R.wxXCkey=1
x9R.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/little-video/index.wxml'] = [$gwx7_XC_41, './detailpackage/pages/little-video/index.wxml'];else __wxAppCode__['detailpackage/pages/little-video/index.wxml'] = $gwx7_XC_41( './detailpackage/pages/little-video/index.wxml' );
	;__wxRoute = "detailpackage/pages/little-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/little-video/index.js";define("detailpackage/pages/little-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=l(require("../../../requests/request.js")),r=l(require("../../../utils/debounce.js")),o=l(require("../../../service/user.js")),s=l(require("../../../utils/util.js")),c=require("../../../service/handleVideoPlay.js"),d=require("../../../service/getWxCode.js"),u=l(require("../../../utils/dayjs.js"));function l(e){return e&&e.__esModule?e:{default:e}}var p="https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png";function h(e){var t,i,a,n=1.1;try{n=e.width/e.height}catch(e){console.error(e)}return{cover:e.videoimg,videoUrl:e.playurl,heightRpx:(t=e,i=t.width,a=t.height,Math.ceil(750*a/i)),videoRatio:n}}function g(){var e=getCurrentPages();return 1!==e.length&&"car-package/pages/series/index"===e[e.length-2].route}Page({data:{pageNetworkFailed:!1,pageNoData:!1,playIcon:"https://x.autoimg.cn/news/miniprogram/icon-player.png",objectid:0,setSwiperCurrent:0,currentIndex:0,videoList:[],pageEnd:!1,isPause:!1,forwardInfo:{imageUrlResult:p},commentCount:0},onLoad:function(e){var t=this;if(getApp().globalCurrentPageStatus())getApp().globalCutOutShareAction(this);else{(e=s.default.handleParameters(e)).objectid=parseInt(e.objectid||e.videoid||e.id),e.seriesid=e.seriesid?parseInt(e.seriesid):0,this.setData({objectid:e.objectid,seriesid:e.seriesid},(function(){t.getBaseData(e)}));try{this.data.readEndRportData=e.overobj?JSON.parse(e.overobj):""}catch(e){}getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_little_video_pv",e)}},onShow:function(){if(getApp().ah_stat().pvBegin("autowx_svideo_chenjin_essencetab_pv"),this.__loginBackFuncName){if(["loginSuccessSendReyly"].includes(this.__loginBackFuncName)){var e=o.default.getUser();e&&e.userid&&this[this.__loginBackFuncName]()}this.__loginBackFuncName=""}},onHide:function(){getApp().ah_stat().pvEnd("autowx_svideo_chenjin_essencetab_pv")},onUnload:function(){getApp().ah_stat().pvEnd("autowx_svideo_chenjin_essencetab_pv")},onPageScroll:function(e){this.__scrollTop=e.scrollTop},onShareAppMessage:function(){var e=this.data,t=e.forwardInfo,i=e.currentIndex,a=e.videoList[i],n=a?a.videoid:this.data.objectid,r=a?a.forwardInfo:{},o=s.default.setQueryParam({objectid:n,sendfrom:"wechat"}),c=getApp().globalIsPc()&&r.imageUrl&&"-1"!=r.imageUrl;return getApp().globalShareAction({title:r.title,imageUrl:t&&t.imageUrlResult&&c?r.imageUrl:t.imageUrlResult,path:"/detailpackage/pages/little-video/index".concat(o)})},onShareTimeline:function(){var e=this.data,t=e.forwardInfo,i=e.currentIndex,a=e.videoList,n=a[i].videoid,r=a[i].forwardInfo,o=s.default.setQueryParam({objectid:n,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:r.title,imageUrl:t?getApp().globalIsPc()?t.imageUrl:t.imageUrlResult:r.imageUrl,query:o})},reloadClick:function(){var e=this;this.setData({pageNetworkFailed:!1,pageNoData:!1},(function(){e.onLoad(e.options)}))},videoEvent:(0,r.default)((function(e){var t=this.data,i=t.playIndex,a=t.isPause;-1!==i&&(a?(this.playVideo(),getApp().AH_STAT.Event.stat("evt","click","autowx_svideo_chenjin_essencetab_play_click")):(this.pauseVideo(),getApp().AH_STAT.Event.stat("evt","click","autowx_svideo_chenjin_essencetab_pause_click")))})),playVideo:(0,r.default)((function(){this.setData({isPause:!1})}),300),pauseVideo:(0,r.default)((function(e){this.setData({isPause:!0})}),300),playEndClick:function(){var e=this.data,t=e.objectid,i=e.videoList,a=e.currentIndex,n=e.readEndRportData;n&&i[a].videoid===t&&(getApp().AH_STAT.Event.stat("evt","click","recm_end_play_click",n),this.data.readEndRportData="")},swiperChange:function(e){var t=this,i=e.detail.current;this.setData({currentIndex:i,isPause:!1},(function(){t.getNextVideoList(i)}))},shareClick:(0,r.default)(function(){var e=a(t().mark((function e(a){var n,r,o,s,c,u,l,p,h,g=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.data,r=n.currentIndex,o=n.videoList,s=o[r],c=s.videoid,u=s.sharePosterInfo,l=s.videoInfo.videoRatio,u.codeImg){e.next=8;break}return e.next=5,(0,d.getWxCode)(11,c);case 5:p=e.sent,h="videoList[".concat(r,"].sharePosterInfo.codeImg"),this.setData(i({},h,p),(function(){l>=1?g.selectComponent("#interactivePoster").handlePoster("refresh"):g.selectComponent("#poster").handlePoster("refresh")}));case 8:if(!(l>=1)){e.next=12;break}return this.selectComponent("#interactivePoster").handlePoster("refresh"),e.abrupt("return");case 12:this.selectComponent("#poster").handlePoster("refresh");case 14:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),getNextVideoList:function(e){var i=this;return a(t().mark((function a(){var r,s,c,d,u,l,p,h,m,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=i.data,s=r.objectid,c=r.seriesid,d=r.pageEnd,r.videoList.length-1!==e||d){t.next=19;break}return u=g()?90400013:90400025,l=0,(p=o.default.getUser())&&p.userid&&(l=p.userid),h={data:{pid:u,userid:l,objid:s,seriesids:c||0,source:"miniapp",containtype:68,operation:0,version:1,number:1,uuid:getApp().globalData.openid||0}},t.prev=7,t.next=10,n.default.getLittleVideoListBySeries(h);case 10:if(!(m=t.sent).returncode&&m.number){t.next=13;break}throw m;case 13:0===m.returncode&&m.number>0&&(f=m.result.itemlist.map((function(e){return e.resourceobj.biz_id})).join(","),i.getBaseData({videoids:f})),t.next=19;break;case 16:t.prev=16,t.t0=t.catch(7),i.setData({pageEnd:!0});case 19:case"end":return t.stop()}}),a,null,[[7,16]])})))()},getBaseData:function(i){var r=this;return a(t().mark((function a(){var d,l,g,m,f,v,_,b,k,x,w;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return d=i.objectid,l=i.videoids,g=r.data.videoList,t.next=4,(0,c.getNetwork)();case 4:return m=t.sent,f=0,(v=o.default.getUser())&&v.userid&&(f=v.userid),_={data:{userid:f,netmode:m,videoids:l||d,_appid:"quickapp",_random:Math.random().toFixed(8)}},t.prev=9,t.next=12,n.default.getvideoinfo(_);case 12:if(!(b=t.sent).returncode&&b.result&&b.result.length){t.next=15;break}throw b;case 15:k=b.result,x=k.map((function(e){return i=(t=e).author,a=t.videoid,n=t.videotitle,r=t.playcount,o=t.seriesIds,c=t.bf_label,d=t.publishtime,l=o?o.split(",")[0]:0,g=t.videoimg43||t.videoimg,{videoid:a,videoIdName:"video".concat(a),videoInfo:h(t),topictitle:t.topictitle||"",contentInfo:n,relatedSeriesId:l?parseInt(l):0,memberInfo:{memberId:i.userid,avatar:i.portrait||"https://x.autoimg.cn/space/images/head_120X120.png",nickname:i.nickname,nicknameFormat:"@".concat(i.nickname),publishIpName:c.replace(/市|省/g,""),publishtime:(0,u.default)(d).format("YYYY-MM-DD hh:mm"),playcount:s.default.handelViewCount(r),playcountNum:r},likeData:{status:t.islike,count:t.likecount},forwardInfo:{title:"精彩视频："+(n||"这里有超多汽车小视频等你发现，快来看看吧！"),imageUrl:g||"-1",imageUrlResult:g||p},sharePosterInfo:{title:n,avatar:i.portrait||"https://x.autoimg.cn/space/images/head_120X120.png",author:i.nickname,img:t.videoimg,codeImg:t.qrcodeurl||"",viewcount:s.default.handelViewCount(r)}};var t,i,a,n,r,o,c,d,l,g})),d&&(w=x.map((function(e){return e.videoid})).indexOf(d),r.setData({setSwiperCurrent:w,currentIndex:w})),r.setData({videoList:[].concat(e(g),e(x)),pageEnd:d&&l},(function(){d&&!l&&r.getNextVideoList(0)})),t.next=25;break;case 21:t.prev=21,t.t0=t.catch(9),console.error(t.t0),r.setData({pageNetworkFailed:t.t0.returncode&&t.t0.returncode<0,pageNoData:!0});case 25:case"end":return t.stop()}}),a,null,[[9,21]])})))()},loginSuccessClick:function(){if(this.__loginBackFuncName){if(["loginSuccessSendReyly"].includes(this.__loginBackFuncName)){var e=o.default.getUser();e&&e.userid&&this[this.__loginBackFuncName]()}this.__loginBackFuncName=""}},clickComment:function(e){this.selectComponent("#comment-pop").showPopup()},sendCommentCount:function(e){var t=e.detail;this.setData({commentCount:t})},loginSuccessSendReyly:function(){this.selectComponent("#comment-pop").loginSuccSending()}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/little-video/index.js'});require("detailpackage/pages/little-video/index.js");$gwx7_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_42 || [];
function gz$gwx7_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_42=true;
var x=['./detailpackage/pages/littlevideo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_42_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/littlevideo/index.wxml'] = [$gwx7_XC_42, './detailpackage/pages/littlevideo/index.wxml'];else __wxAppCode__['detailpackage/pages/littlevideo/index.wxml'] = $gwx7_XC_42( './detailpackage/pages/littlevideo/index.wxml' );
	;__wxRoute = "detailpackage/pages/littlevideo/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/littlevideo/index.js";define("detailpackage/pages/littlevideo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../utils/util"))&&e.__esModule?e:{default:e};Page({onLoad:function(e){e=t.default.handleParameters(e),getApp().globalCurrentPageStatus()?getApp().globalCutOutShareAction(this,"/detailpackage/pages/little-video/index"):wx.redirectTo({url:"/detailpackage/pages/little-video/index".concat(t.default.setQueryParam(e))})}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/littlevideo/index.js'});require("detailpackage/pages/littlevideo/index.js");$gwx7_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_43 || [];
function gz$gwx7_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'forwardInfo']]],[[6],[[7],[3,'forwardInfo']],[3,'imageUrl']]],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([[6],[[7],[3,'memberInfo']],[3,'nickname']])
Z([3,'1'])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[2,'?:'],[[6],[[7],[3,'showKeywords']],[1,0]],[[6],[[7],[3,'showKeywords']],[1,0]],[1,'']])
Z([[6],[[7],[3,'memberInfo']],[3,'viewCountNum']])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'sharePosterInfo']]])
Z([3,'article'])
Z([3,'interactivePoster'])
Z([[7],[3,'sharePosterInfo']])
Z([[7],[3,'objectid']])
Z([3,'fullScreenLoad'])
Z([3,'onScroll'])
Z([3,'onScrollBottom'])
Z([3,'scroll__view'])
Z([[7],[3,'intoView']])
Z([[2,'!'],[[7],[3,'pageDisableScrollY']]])
Z([1,true])
Z(z[17])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'navSlotShow']],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([3,'article-nav-info'])
Z([3,'center'])
Z(z[10])
Z([[7],[3,'bizType']])
Z([[7],[3,'memberInfo']])
Z(z[17])
Z(z[17])
Z([[7],[3,'pageNetworkFailed']])
Z([3,'reloadClick'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageNetworkFailed']]],[[7],[3,'pageNoData']]])
Z([3,'文章已删除'])
Z(z[10])
Z([[10],[[7],[3,'wxScopeData']]])
Z([3,'article-page'])
Z(z[27])
Z(z[33])
Z(z[10])
Z(z[23])
Z([[7],[3,'jointParams']])
Z(z[24])
Z([[6],[[7],[3,'jointList']],[3,'length']])
Z(z[23])
Z([[7],[3,'jointList']])
Z(z[38])
Z([[7],[3,'relatedSeriesId']])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([1,6])
Z(z[44])
Z([3,'article__contentbox'])
Z([[9],[[9],[[8],'wxParseData',[[6],[[7],[3,'article']],[3,'nodes']]],[[8],'moduleList',[[7],[3,'moduleList']]]],[[8],'videoInfo',[[7],[3,'videoInfo']]]])
Z([3,'wxParse'])
Z([[2,'&&'],[[7],[3,'article']],[[2,'>'],[[6],[[7],[3,'paginationOptions']],[3,'length']],[1,0]]])
Z([3,'paginationClick'])
Z([[7],[3,'paginationCurrent']])
Z([[7],[3,'paginationOptions']])
Z([[7],[3,'bottomDataShow']])
Z([[6],[[7],[3,'showKeywords']],[3,'length']])
Z([3,'collectClick'])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z(z[10])
Z([3,'原创文章'])
Z([[7],[3,'collectStatus']])
Z(z[23])
Z([[6],[[7],[3,'likeData']],[3,'status']])
Z(z[44])
Z([[7],[3,'relatedSeriesIds']])
Z(z[10])
Z(z[23])
Z(z[45])
Z([[6],[[7],[3,'cityInfo']],[3,'cityname']])
Z([3,'relevantSeries'])
Z([3,'detailInquiryInfo'])
Z(z[66])
Z(z[17])
Z(z[45])
Z([3,'102'])
Z(z[23])
Z(z[44])
Z(z[10])
Z(z[23])
Z(z[45])
Z([[7],[3,'orientSetting']])
Z([[6],[[7],[3,'cityInfo']],[3,'provinceid']])
Z(z[66])
Z([[7],[3,'articleTitle']])
Z([3,'activityOpenFloat'])
Z([1,false])
Z([[7],[3,'taskType']])
Z(z[10])
Z([3,'ad-banner'])
Z([3,'adunit-eb5388d29b008f70'])
Z([3,'sendCommentCount'])
Z(z[23])
Z(z[70])
Z([3,'commentlist'])
Z(z[10])
Z([3,'carClick'])
Z(z[57])
Z([3,'commentClick'])
Z([3,'toCommentbar'])
Z(z[58])
Z(z[59])
Z(z[10])
Z(z[61])
Z(z[62])
Z([[7],[3,'commentCount']])
Z(z[23])
Z([3,'interactiveFixed'])
Z(z[64])
Z(z[44])
Z([3,'topic-news'])
Z(z[55])
Z([3,'appInquiry'])
Z([[2,'&&'],[[7],[3,'relatedSeriesIds']],[[7],[3,'detailLookItem']]])
Z(z[10])
Z(z[23])
Z(z[45])
Z(z[70])
Z([3,'detailInquiry'])
Z([[7],[3,'detailLookItem']])
Z(z[71])
Z(z[17])
Z(z[66])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([1,5400])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_43=true;
var x=['./detailpackage/pages/original-article/index.wxml','../../wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_43_1()
var aVS=e_[x[0]].i
_ai(aVS,x[1],e_,x[0],2,2)
var tWS=_v()
_(r,tWS)
if(_oz(z,0,e,s,gg)){tWS.wxVkey=1
var x1S=_mz(z,'interactive-forward',['authorName',1,'bizType',1,'cover',2,'labelName',3,'viewCount',4],[],e,s,gg)
_(tWS,x1S)
}
var eXS=_v()
_(r,eXS)
if(_oz(z,6,e,s,gg)){eXS.wxVkey=1
var o2S=_mz(z,'interactive-poster',['bizType',7,'id',1,'sharedata',2],[],e,s,gg)
_(eXS,o2S)
}
var bYS=_v()
_(r,bYS)
if(_oz(z,10,e,s,gg)){bYS.wxVkey=1
var f3S=_n('app-full-screen')
_rz(z,f3S,'bind:load',11,e,s,gg)
_(bYS,f3S)
}
var c4S=_mz(z,'scroll-view',['bindscroll',12,'bindscrolltolower',1,'class',2,'scrollIntoView',3,'scrollY',4],[],e,s,gg)
var c7S=_mz(z,'app-navigation',['back',17,'home',1],[],e,s,gg)
var o8S=_v()
_(c7S,o8S)
if(_oz(z,19,e,s,gg)){o8S.wxVkey=1
var l9S=_mz(z,'view',['class',20,'slot',1],[],e,s,gg)
var a0S=_mz(z,'article-author',['bizId',22,'bizType',1,'memberInfo',2,'nav',3,'noExt',4],[],e,s,gg)
_(l9S,a0S)
_(o8S,l9S)
}
o8S.wxXCkey=1
o8S.wxXCkey=3
_(c4S,c7S)
var h5S=_v()
_(c4S,h5S)
if(_oz(z,27,e,s,gg)){h5S.wxVkey=1
var tAT=_n('app-network-failed')
_rz(z,tAT,'bind:reload',28,e,s,gg)
_(h5S,tAT)
}
var o6S=_v()
_(c4S,o6S)
if(_oz(z,29,e,s,gg)){o6S.wxVkey=1
var eBT=_n('page-nodata')
_rz(z,eBT,'text',30,e,s,gg)
_(o6S,eBT)
}
else if(_oz(z,31,e,s,gg)){o6S.wxVkey=2
var bCT=_n('wx-scope')
_rz(z,bCT,'wx:scope-data',32,e,s,gg)
var oDT=_mz(z,'view',['class',33,'hidden',1,'id',2],[],e,s,gg)
var cHT=_mz(z,'article-author',['bizId',36,'bizType',1,'jointParams',2,'memberInfo',3],[],e,s,gg)
_(oDT,cHT)
var xET=_v()
_(oDT,xET)
if(_oz(z,40,e,s,gg)){xET.wxVkey=1
var hIT=_mz(z,'joint-creation',['bizType',41,'jointList',1,'jointParams',2],[],e,s,gg)
_(xET,hIT)
}
var oFT=_v()
_(oDT,oFT)
if(_oz(z,44,e,s,gg)){oFT.wxVkey=1
var oJT=_mz(z,'resources-banner',['cityId',45,'placeId',1,'seriesId',2],[],e,s,gg)
_(oFT,oJT)
}
var cKT=_n('view')
_rz(z,cKT,'class',48,e,s,gg)
var lMT=_v()
_(cKT,lMT)
var aNT=_oz(z,50,e,s,gg)
var tOT=_gd(x[0],aNT,e_,d_)
if(tOT){
var ePT=_1z(z,49,e,s,gg) || {}
var cur_globalf=gg.f
lMT.wxXCkey=3
tOT(ePT,ePT,lMT,gg)
gg.f=cur_globalf
}
else _w(aNT,x[0],7,1746)
var oLT=_v()
_(cKT,oLT)
if(_oz(z,51,e,s,gg)){oLT.wxVkey=1
var bQT=_mz(z,'article-pagination',['bind:change',52,'current',1,'options',2],[],e,s,gg)
_(oLT,bQT)
}
oLT.wxXCkey=1
oLT.wxXCkey=3
_(oDT,cKT)
var fGT=_v()
_(oDT,fGT)
if(_oz(z,55,e,s,gg)){fGT.wxVkey=1
var oRT=_v()
_(fGT,oRT)
if(_oz(z,56,e,s,gg)){oRT.wxVkey=1
}
var oTT=_mz(z,'article-doc-option',['like',-1,'bind:collect',57,'bind:like',1,'bind:share',2,'bizId',3,'bizType',4,'collectStatus',5,'data-type',6,'likeStatus',7,'relatedSeriesId',8],[],e,s,gg)
_(fGT,oTT)
var xST=_v()
_(fGT,xST)
if(_oz(z,66,e,s,gg)){xST.wxVkey=1
var fUT=_mz(z,'relevant-car',['bizId',67,'bizType',1,'cityid',2,'cityname',3,'id',4,'otherRelevantId',5,'seriesIds',6,'showPrivacyPopup',7],[],e,s,gg)
_(xST,fUT)
}
var cVT=_mz(z,'resources-banner',['cityId',75,'clientType',1],[],e,s,gg)
_(fGT,cVT)
var hWT=_mz(z,'article-guide-add',['biztype',77,'seriesid',1],[],e,s,gg)
_(fGT,hWT)
var oXT=_mz(z,'recommend-about',['bizId',79,'bizType',1,'cityid',2,'orientSetting',3,'provinceid',4,'seriesIds',5,'title',6],[],e,s,gg)
var cYT=_mz(z,'activity-open-float',['id',86,'isFixed',1,'taskType',2],[],e,s,gg)
_(oXT,cYT)
_(fGT,oXT)
var oZT=_n('jia-comment')
_rz(z,oZT,'bizId',89,e,s,gg)
_(fGT,oZT)
var l1T=_mz(z,'ad-wx-banner',['id',90,'unitId',1],[],e,s,gg)
_(fGT,l1T)
var a2T=_mz(z,'comment-list',['bind:sendCommentCount',92,'bizType',1,'cityname',2,'id',3,'objectid',4],[],e,s,gg)
_(fGT,a2T)
var t3T=_mz(z,'interactive-fixed',['bind:car',97,'bind:collect',1,'bind:comment',2,'bind:commentFix',3,'bind:like',4,'bind:share',5,'bizId',6,'bizType',7,'collectStatus',8,'commentCount',9,'dataType',10,'id',11,'likeStatus',12,'relatedSeriesId',13,'theme',14],[],e,s,gg)
_(fGT,t3T)
oRT.wxXCkey=1
xST.wxXCkey=1
xST.wxXCkey=3
}
xET.wxXCkey=1
xET.wxXCkey=3
oFT.wxXCkey=1
oFT.wxXCkey=3
fGT.wxXCkey=1
fGT.wxXCkey=3
_(bCT,oDT)
_(o6S,bCT)
}
h5S.wxXCkey=1
h5S.wxXCkey=3
o6S.wxXCkey=1
o6S.wxXCkey=3
o6S.wxXCkey=3
_(r,c4S)
var oZS=_v()
_(r,oZS)
if(_oz(z,112,e,s,gg)){oZS.wxVkey=1
var b5T=_n('app-guide-addrule')
_(oZS,b5T)
var o6T=_n('app-inquiry')
_rz(z,o6T,'id',113,e,s,gg)
_(oZS,o6T)
var e4T=_v()
_(oZS,e4T)
if(_oz(z,114,e,s,gg)){e4T.wxVkey=1
var x7T=_mz(z,'detail-inquiry',['bizId',115,'bizType',1,'cityid',2,'cityname',3,'id',4,'itemInfo',5,'otherRelevantId',6,'scrollPage',7,'seriesIds',8],[],e,s,gg)
_(e4T,x7T)
}
var o8T=_mz(z,'app-user-login',['bind:success',124,'id',1,'zIndex',2],[],e,s,gg)
_(oZS,o8T)
e4T.wxXCkey=1
e4T.wxXCkey=3
}
var f9T=_n('app-privacy-setting')
_rz(z,f9T,'id',127,e,s,gg)
_(r,f9T)
var c0T=_mz(z,'app-privacy-policy',['id',128,'zIndex',1],[],e,s,gg)
_(r,c0T)
tWS.wxXCkey=1
tWS.wxXCkey=3
eXS.wxXCkey=1
eXS.wxXCkey=3
bYS.wxXCkey=1
bYS.wxXCkey=3
oZS.wxXCkey=1
oZS.wxXCkey=3
aVS.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/original-article/index.wxml'] = [$gwx7_XC_43, './detailpackage/pages/original-article/index.wxml'];else __wxAppCode__['detailpackage/pages/original-article/index.wxml'] = $gwx7_XC_43( './detailpackage/pages/original-article/index.wxml' );
	;__wxRoute = "detailpackage/pages/original-article/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/original-article/index.js";define("detailpackage/pages/original-article/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/defineProperty"),n=w(require("../../utils/handleArticleParagraph.js")),o=w(require("../../../service/location.js")),s=w(require("../../../service/collect.js")),c=w(require("../../../requests/request.js")),l=w(require("../../../utils/debounce.js")),u=w(require("../../../service/user.js")),d=w(require("../../../utils/dayjs.js")),p=w(require("../../../utils/util.js")),h=w(require("../../wxParse/html2json.js")),g=w(require("../../wxParse/wxParse.js")),f=w(require("../../../service/getSetting.js")),v=require("../../wxParse/customTool.js"),m=require("../../../service/like.js"),k=require("../../../service/getWxCode.js"),b=w(require("../../wxParse/be-content-video"));function w(e){return e&&e.__esModule?e:{default:e}}var _,y,S="",x=getApp().globalData.navigationBarHeight;Page({behaviors:[b.default],__loginBackFuncName:"",__observerCard:"",__apiResult:null,data:r(r(r(r({pageNetworkFailed:!1,pageNoData:!1,navSlotShow:!1,navSlotShowHeight:128,bizType:1,articleTitle:"",articleDescription:"",memberInfo:null,showKeywords:[],relatedSeriesId:0,relatedSeriesIds:"",relatedSeriesInfo:null,showGzhInquiry:!1,article:null,videoInfo:null,moduleList:null,articleVoids:null,articlePkids:null,paginationCurrent:0,paginationOptions:[],readEndRportData:"",sharePosterInfo:null,forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"},wxScopeData:null,cityInfo:null,bottomDataShow:!1,likeData:null,collectStatus:null,webUrl:"",detailLookItem:null,intoView:"",navigationBarHeight:x,taskType:0,jointList:[]},"taskType",0),"pageDisableScrollY",!1),"jointParams",{}),"orientSetting",!0),onLoad:(y=a(t().mark((function e(a){var r,n,o,s=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this._isFirst=!0,!getApp().globalCurrentPageStatus()){e.next=4;break}return getApp().globalCutOutShareAction(this),e.abrupt("return");case 4:return a=p.default.handleParameters(a),r=a.objectid||a.articleid,this.data.objectid=parseInt(r),n=a.tasktype||0,e.next=10,(0,f.default)();case 10:o=e.sent,this.setData({objectid:parseInt(r),taskType:n,orientSetting:1==o},(function(){s.getArticleDetail()}));try{this.data.readEndRportData=a.overobj?JSON.parse(a.overobj):""}catch(e){}getApp().AH_STAT.Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_original_detail_pv",i(i({},a),{},{objectid:r})),a.pageShowId=getApp().AH_STAT.Event.stat("evt","show",a.pageShowId,a);case 16:case"end":return e.stop()}}),e,this)}))),function(e){return y.apply(this,arguments)}),onReady:function(){},onShow:(_=a(t().mark((function e(){var a,r,n,s,c;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data,r=a.selcity,n=a.cityInfo,!r){e.next=7;break}if(r.id!==n.cityid){e.next=4;break}return e.abrupt("return");case 4:this.setData({cityInfo:i(i({},n),{},{cityid:r.id,cityname:r.name,provinceid:r.provinceid}),selcity:""}),e.next=12;break;case 7:if(this._isFirst){e.next=12;break}return e.next=10,o.default.getArea();case 10:s=e.sent,this.prevCityId!=s.cityid&&this.setData({cityInfo:s});case 12:this._isFirst=!1,getApp().AH_STAT.pvBegin("view/article/show"),(S=this.options.m?"view/share/originalarticle/moments":"view/article/original")&&getApp().AH_STAT.pvBegin(S),this.__loginBackFuncName&&("refreshVotes"===this.__loginBackFuncName&&(this.data.articleVoids&&this.getVoteList(this.data.articleVoids,0),this.data.articlePkids&&this.getVoteList(this.data.articlePkids,1)),["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)&&(c=u.default.getUser())&&c.userid&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="");case 17:case"end":return e.stop()}}),e,this)}))),function(){return _.apply(this,arguments)}),onHide:function(){this.prevCityId=this.data.cityInfo?this.data.cityInfo.cityid:0,getApp().AH_STAT.pvEnd("view/article/show"),S&&getApp().AH_STAT.pvEnd(S)},onUnload:function(){this.prevCityId=this.data.cityInfo?this.data.cityInfo.cityid:0,getApp().AH_STAT.pvEnd("view/article/show"),S&&getApp().AH_STAT.pvEnd(S),this.__observerCard&&this.__observerCard.disconnect()},onShareAppMessage:function(){var e=this.data,t=e.objectid,i=e.forwardInfo,a=p.default.setQueryParam({objectid:t,sendfrom:"wechat"}),r=getApp().globalIsPc()&&i.imageUrl&&"-1"!=i.imageUrl;return getApp().globalShareAction({title:i.title,imageUrl:r?i.imageUrl:i.imageUrlResult,path:"/detailpackage/pages/original-article/index".concat(a)})},onShareTimeline:function(){var e=this.data,t=e.objectid,i=e.forwardInfo,a=p.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:i.title,imageUrl:getApp().globalIsPc()?i.imageUrl:i.imageUrlResult,query:a})},onScroll:function(e){var t=this.data,i=t.navSlotShow,a=t.navSlotShowHeight,r=0;try{r=e.detail.scrollTop}catch(e){console.error(e)}r>a&&!i&&this.setData({navSlotShow:!0}),r<=a&&i&&this.setData({navSlotShow:!1})},reloadClick:function(){var e=this;this.setData({pageNetworkFailed:!1,pageNoData:!1},(function(){e.onLoad(e.options)}))},loginSuccessClick:function(){this.__loginBackFuncName&&("refreshVotes"===this.__loginBackFuncName&&(this.data.articleVoids&&this.getVoteList(this.data.articleVoids,0),this.data.articlePkids&&this.getVoteList(this.data.articlePkids,1)),["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="")},wxParseTagATap:(0,l.default)((function(e){var t=e.currentTarget.dataset.src,i=this.data.objectid;"https://www.autohome.com.cn/news/"!==t?1233206===i&&wx.navigateTo({url:"/detailpackage/pages/original-article/index?objectid=1163778"}):wx.reLaunch({url:"/pages/home/index?sendtype=news"})})),customLinkClick:(0,l.default)((function(e){var t=e.currentTarget.dataset,i=t.type,a=t.seriesid,r=t.linkid;"series"===i&&wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(a)}),"config"===i&&(getApp().AH_STAT.Event.stat("evt","click","wenzhangchaolian-xunjia-second-click"),wx.navigateTo({url:"/view/series/config?seriesid=".concat(a)})),"inquiry"===i&&(getApp().AH_STAT.Event.stat("evt","click","wenzhangchaolian-xunjia-first-click"),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:r,seriesid:a}),getApp().inquiry({linkid:r,seriesid:a}))})),customVoteOptionClick:(0,l.default)((function(e){var t=this.data.moduleList,i=e.currentTarget.dataset,a=i.voteid,r=i.optionid,n=t[a];n.isvoted?console.log("已结束"):(n.options=n.options.map((function(e){return 0===n.type&&(e.checked=e.optionid===r),1===n.type&&e.optionid===r&&(e.checked=!e.checked),e})),t[a]=JSON.parse(JSON.stringify(n)),this.setData({moduleList:t}))}),300),customVoteSubmitClick:(0,l.default)(function(){var e=a(t().mark((function e(i){var a,r,n,o,s,l;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=u.default.getUser(),r=this.data.moduleList,n=i.currentTarget.dataset.voteid,o=r[n],(s=o.options.filter((function(e){return e.checked})).map((function(e){return e.optionid}))).length){e.next=9;break}return this.__loginBackFuncName="refreshVotes",u.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 9:if(1!==o.type){e.next=19;break}if(2!==o.status){e.next=15;break}return wx.showToast({icon:"none",title:"已经过期，无法参与"}),e.abrupt("return");case 15:if(a&&a.userid){e.next=19;break}return this.__loginBackFuncName="refreshVotes",u.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 19:return e.prev=19,e.next=22,c.default.AddVotePkSubject({data:{type:o.paramsType,votePkid:o.voteid,popclub:a?a.session:"",noLoginId:getApp().globalData.openid,optionIds:s.join(",")}});case 22:if(!(l=e.sent).returncode&&l.result){e.next=25;break}throw l;case 25:this.getVoteList([o.voteid],o.paramsType),e.next=31;break;case 28:e.prev=28,e.t0=e.catch(19),wx.showToast({icon:"none",title:"投票失败，请稍后再试"});case 31:case"end":return e.stop()}}),e,this,[[19,28]])})));return function(t){return e.apply(this,arguments)}}(),300),customPkOptionClick:(0,l.default)(function(){var e=a(t().mark((function e(i){var a,r,n,o,s,l,d;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=u.default.getUser(),r=this.data.moduleList,n=i.currentTarget.dataset,o=n.optionid,s=n.voteid,l=r[s],e.prev=4,e.next=7,c.default.AddVotePkSubject({data:{type:l.paramsType,votePkid:l.voteid,popclub:a?a.session:"",noLoginId:getApp().globalData.openid,optionIds:"".concat(o)}});case 7:if(!(d=e.sent).returncode&&d.result){e.next=10;break}throw d;case 10:this.getVoteList([l.voteid],l.paramsType),e.next=17;break;case 13:e.prev=13,e.t0=e.catch(4),console.error(e.t0),wx.showToast({icon:"none",title:"投票失败，请稍后再试"});case 17:case"end":return e.stop()}}),e,this,[[4,13]])})));return function(t){return e.apply(this,arguments)}}(),300),paginationClick:(0,l.default)((function(e){var t=this;this.setData({paginationCurrent:e.detail},(function(){t.articleParagraph.endClick(),t.getArticleDetail("change")}))}),300),onCheckCode:(0,l.default)((function(){try{this.submitClick({detail:{checkIcsEnd:!0}})}catch(e){console.error(e)}}),300),likeClick:(0,l.default)(a(t().mark((function e(){var i,a,r,n,o,s=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.data,a=i.bizType,r=i.objectid,!i.likeData.status){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,m.likeAction)({bizId:r,bizType:a});case 5:if("toLogin"!==(n=e.sent)){e.next=9;break}return this.__loginBackFuncName="likeClick",e.abrupt("return");case 9:n&&this.selectComponent("#interactiveFixed").likeSuccess(),o=setTimeout((function(){clearTimeout(o),s.handleLikeDataReturn()}),300);case 11:case"end":return e.stop()}}),e,this)}))),300),collectClick:(0,l.default)(a(t().mark((function e(){var i,a,r,n,o,c;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=this.data,a=i.webUrl,r=i.objectid,n=i.articleTitle,o=i.article.imageUrls,e.next=3,s.default.put({imgurl:o&&o.length?o[0]:"",objtitle:n,objid:r,objurl:a,typeid:5,subtype:1});case 3:if("toLogin"!==(c=e.sent)){e.next=7;break}return this.__loginBackFuncName="collectClick",e.abrupt("return");case 7:if(this.setData({collectStatus:c}),!c){e.next=12;break}return this.selectComponent("#interactiveFixed").collectSuccess(),e.abrupt("return");case 12:case"end":return e.stop()}}),e,this)}))),300),shareClick:(0,l.default)(a(t().mark((function e(){var i,a,r,n=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=this.data.bizType,a=1,[12,14].includes(i)&&(a=4),e.next=5,(0,k.getWxCode)(a,this.data.objectid);case 5:r=e.sent,this.setData({"sharePosterInfo.codeImg":r},(function(){n.selectComponent("#interactivePoster").handlePoster()}));case 7:case"end":return e.stop()}}),e,this)}))),300),carClick:(0,l.default)(a(t().mark((function e(){var i,a;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.data.detailLookItem,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:i.LINKID,seriesid:i.id,specid:i.specid}),a=this.selectComponent("#detailInquiry")){e.next=6;break}return console.error("未获取到看车组件实例"),e.abrupt("return");case 6:a.showClick(!0);case 7:case"end":return e.stop()}}),e,this)}))),300),getArticleDetail:function(){var i=arguments,r=this;return a(t().mark((function a(){var o,s,l,u,d,f,m,k,b,w,_,y,S,x,A,T,I,C,D,j,P,L,R,N,V,q,F,U,B,E,H,O;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=i.length>0&&void 0!==i[0]?i[0]:"",s=r.data,l=s.bizType,u=s.objectid,d=s.paginationCurrent,f=1,[12,14].includes(l)&&(f=4),t.prev=4,m={type:f,articleid:u,currpage:d},o||d||(m.firstIndex=1),t.next=9,c.default.getArticleDetailById({data:m});case 9:if(!(k=t.sent).returncode&&k.result){t.next=12;break}throw k;case 12:r.__apiResult=k.result,b=k.result,w=b.title,_=b.avatar,y=b.authorid,S=b.memberId,x=b.authorname,A=b.publishtime,T=b.clickcount,I=b.seriesids,C=b.seriesIds,D=b.titleList,j=b.endPage,P=b.pcurl,L=b.webUrl,R=b.showKeywords,N=b.editProvinceName,V=b.coauthorList,q=k.result.content,F=C||I,console.log(e(F)),1285597===u&&(F="6030"),U=F?F.split(",")[0]:0,r.data.webUrl=P||L,r.articleParagraph=new n.default({bizType:l,self:r,bizId:u,seriesIds:F});try{wx.setNavigationBarTitle({title:"".concat(w)})}catch(e){console.error(e)}V&&V.length&&r.getFollowRelation(V,k.result),r.setData({articleTitle:w,relatedSeriesIds:F,relatedSeriesId:U,showKeywords:R?R.split(","):[],memberInfo:{memberId:S,authorId:y,avatar:_||"https://x.autoimg.cn/space/images/head_120X120.gif",nickname:x,publishtime:"".concat(p.default.handelViewCount(T),"浏览 | ").concat(A),viewCount:p.default.handelViewCount(T),viewCountNum:T,publishIpName:N},paginationCurrent:d||(j?j-1:0),paginationOptions:D||[],articleVoids:k.result.voids||[],articlePkids:k.result.pkids||[],forwardInfo:{title:"汽车资讯："+w,imageUrl:k.result.img?k.result.img:"-1",imageUrlResult:k.result.img?k.result.img:r.data.forwardInfo.imageUrlResult}},(function(){o&&"change"===o&&r.setData({intoView:"article-page"})})),B=(0,v.removeHtmlUnlawfulContent)(q,1),E=h.default.html2json(B,"article"),H=(0,v.handleHtml2jsonResult)(E,u,1);try{O=(0,v.removeHTMLTag)(B),r.data.articleDescription=O}catch(e){console.error(e)}g.default.wxParse("article","original",H,r,0,(function(){r.observeParagraph(),r.addObserverReadEnd()})),k.result.voids&&k.result.voids.length&&r.getVoteList(k.result.voids,0),k.result.pkids&&k.result.pkids.length&&r.getVoteList(k.result.pkids,1),t.next=37;break;case 33:t.prev=33,t.t0=t.catch(4),console.error(t.t0),r.setData({pageNetworkFailed:t.t0.returncode&&t.t0.returncode<0,pageNoData:!0});case 37:return t.prev=37,r.handleSEOData(r.__apiResult),r.handleCityDataReturn(r.__apiResult),t.finish(37);case 41:case"end":return t.stop()}}),a,null,[[4,33,37,41]])})))()},getFollowRelation:function(e,r){var n=this;return a(t().mark((function a(){var o,s,l,u,d,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=wx.getStorageSync("cachekey.userinfo"),s=e.map((function(e){return e.authorId})),t.prev=2,l={userIds:s.toString(),auth:o&&o.data?o.data.session:""},t.next=6,c.default.getUserInfos({data:l});case 6:if(!(u=t.sent).returncode&&u.result){t.next=9;break}throw u;case 9:d=u.result,e.forEach((function(t,a){d.forEach((function(r){t.authorId==r.userId&&(e[a]=i(i({},t),r))}))})),p={objectid:n.data.objectid||-1,author_id:r.authorid||-1,user_id:o&&o.data?o.data.userid:-1,seriesid:r.seriesIds||r.seriesids||-1,sourceid:-1,coop_id:s.toString()||-1,pvid:-1},getApp().AH_STAT.Event.stat("evt","show","article_detail_cooperator_show",i({},p)),n.setData({jointList:e,jointParams:p}),t.next=19;break;case 16:t.prev=16,t.t0=t.catch(2),console.log(t.t0);case 19:case"end":return t.stop()}}),a,null,[[2,16]])})))()},getVoteList:function(e,t){var i=this,a=this,r=u.default.getUser();e.map((function(e){c.default.GetvotePkList({data:{type:t,votePKid:e,popclub:r?r.session:"",noLoginId:getApp().globalData.openid,_random:Math.random()}}).then((function(r){if(0===r.returncode&&r.result){var n=r.result.voteinfo;if(1===t){(n=r.result.pkinfo).paramsType=1,n.voteid=n.pkid,n.options=[];var o=(100*n.provotes/(100*n.totalcount)*100).toFixed(2),s=(100*n.oppvotes/(100*n.totalcount)*100).toFixed(2);n.options.push({optionid:0,imgurl:n.propositionimg,title:n.proposition,ratio:o,ratioStr:"".concat(o,"%"),checked:!1}),n.options.push({optionid:1,imgurl:n.oppositionimg,title:n.opposition,ratio:s,ratioStr:"".concat(s,"%"),checked:!1})}0===t&&(n.paramsType=0,n.options=n.options.map((function(e){if(n.voteids){var t=n.voteids.split(",").map((function(e){return parseInt(e)}));e.checked=t.indexOf(e.optionid)>=0}return e.ratio=(100*e.count/(100*n.totalcount)*100).toFixed(2),e.ratioStr="".concat(e.ratio,"%"),e}))),n.endtime&&(n.isvoted=(0,d.default)().isAfter((0,d.default)(n.endtime)));var c=i.data.moduleList;(c=c||{})[e]=n,a.setData({moduleList:c})}}))}))},observeParagraph:function(){var e=this;this.__observerParagrah=wx.createIntersectionObserver(this,{thresholds:[0],observeAll:!0}),this.__observerParagrah.relativeToViewport({top:-100,bottom:-100}).observe(".wxParse-p",(function(t){var i=t.dataset.paraid;i&&(0!=t.intersectionRatio?e.articleParagraph.showClick(i,t.time):e.articleParagraph.hideClick(i,t.time))}))},addObserverReadEnd:function(){var e=this,t=this.data.readEndRportData;t&&(this.__observerCard=wx.createIntersectionObserver(),this.__observerCard.relativeToViewport({bottom:0}).observe("#articleEnd",(function(i){0!=i.intersectionRatio&&(getApp().AH_STAT.Event.stat("evt","click","recm_end_read_click",t),e.__observerCard.disconnect())})))},handleSEOData:function(e){if(e){var t=e.id,i=e.title,a=e.description,r=e.thumbnailimg,n=e.newkeywords;try{var o={"@type":"general",uniq_id:"article_".concat(t),title:i,digest:a.substring(0,100),thumbs:[r],tags:n.split(",")};this.setData({wxScopeData:o})}catch(e){console.warn(e)}}},handleCityDataReturn:function(e){var t=this;e&&o.default.getArea().then((function(i){t.setData({cityInfo:JSON.parse(JSON.stringify(i)),bottomDataShow:!0},(function(){t.handleLikeDataReturn(e),t.handlecollectStatusReturn(),t.handleSharePosterInfo()}))}))},handleLikeDataReturn:function(){var e=this;return a(t().mark((function i(){var a,r,n,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,r=a.bizType,n=a.objectid,t.next=3,(0,m.likeQueryDataByAPI)({bizId:n,bizType:r});case 3:o=t.sent,e.setData({likeData:o});case 5:case"end":return t.stop()}}),i)})))()},handlecollectStatusReturn:function(){var e=this;return a(t().mark((function i(){var a,r,n,o,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,r=a.bizType,n=a.objectid,o=5,[12,14].includes(r)&&(o=14),t.next=5,s.default.selectList({objid:n,typeid:o});case 5:c=t.sent,e.setData({collectStatus:c});case 7:case"end":return t.stop()}}),i)})))()},handleSharePosterInfo:function(){var e=this.data,t=e.articleTitle,i=e.articleDescription,a=e.memberInfo,r=a.avatar,n=a.nickname,o=a.viewCount,s=e.forwardInfo.imageUrl,c=i.substring(0,100);this.setData({sharePosterInfo:{title:t,description:c,img:s,author:n,viewcount:o,avatar:r||"https://x.autoimg.cn/space/images/head_120X120.gif",imgScale:!!s&&s.indexOf("/400x300_0_autohomecar__")>=0}})},onScrollBottom:function(e){console.log("到底啦~");var t=this.selectComponent("#commentlist");t&&t.getCommentData&&t.getCommentData()},sendCommentCount:function(e){var t=e.detail;this.setData({commentCount:t})},toCommentbar:function(){this.setData({intoView:"reply-anchor-point"})},commentClick:(0,l.default)((function(e){this.selectComponent("#commentlist").clickReply(e)}),300),loginSuccessSendReyly:function(){this.selectComponent("#commentlist").loginSuccSending()}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/original-article/index.js'});require("detailpackage/pages/original-article/index.js");$gwx7_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_44 || [];
function gz$gwx7_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'forwardInfo']]],[[6],[[7],[3,'forwardInfo']],[3,'imageUrl']]],[[7],[3,'memberInfo']]])
Z([[6],[[7],[3,'memberInfo']],[3,'nickname']])
Z([3,'1'])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[6],[[7],[3,'memberInfo']],[3,'viewCountNum']])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'sharePosterInfo']]])
Z([3,'article'])
Z([3,'interactivePoster'])
Z([[7],[3,'sharePosterInfo']])
Z([[7],[3,'pageNetworkFailed']])
Z([1,true])
Z([3,'transparent'])
Z([3,'#FFFFFF'])
Z(z[10])
Z([3,'white'])
Z([3,'汽车之家'])
Z([3,'reloadClick'])
Z([3,'black'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageNetworkFailed']]],[[7],[3,'pageNoData']]])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[10])
Z(z[14])
Z(z[15])
Z([3,'文章已被删除'])
Z([[7],[3,'relatedSeriesInfoLoad']])
Z([3,'pics-box'])
Z(z[11])
Z(z[12])
Z(z[14])
Z(z[15])
Z([[7],[3,'objectid']])
Z(z[2])
Z([[7],[3,'memberInfo']])
Z(z[17])
Z([[2,'&&'],[[7],[3,'relatedSeriesInfo']],[[6],[[7],[3,'relatedSeriesInfo']],[3,'seriesId']]])
Z([3,'collectClick'])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z([3,'原创图说'])
Z([[7],[3,'collectStatus']])
Z(z[2])
Z([3,'interactiveFixed'])
Z([[6],[[7],[3,'likeData']],[3,'status']])
Z(z[17])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'relatedSeriesInfoLoad']]])
Z(z[32])
Z([3,'2'])
Z([[7],[3,'orientSetting']])
Z([[7],[3,'relatedSeriesIds']])
Z(z[10])
Z([3,'appInquiry'])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_44=true;
var x=['./detailpackage/pages/original-pics/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_44_1()
var oBU=_v()
_(r,oBU)
if(_oz(z,0,e,s,gg)){oBU.wxVkey=1
var tGU=_mz(z,'interactive-forward',['authorName',1,'bizType',1,'cover',2,'viewCount',3],[],e,s,gg)
_(oBU,tGU)
}
var cCU=_v()
_(r,cCU)
if(_oz(z,5,e,s,gg)){cCU.wxVkey=1
var eHU=_mz(z,'interactive-poster',['bizType',6,'id',1,'sharedata',2],[],e,s,gg)
_(cCU,eHU)
}
var oDU=_v()
_(r,oDU)
if(_oz(z,9,e,s,gg)){oDU.wxVkey=1
var bIU=_n('view')
var oJU=_mz(z,'app-navigation',['back',10,'background',1,'color',2,'home',3,'iconTheme',4,'title',5],[],e,s,gg)
_(bIU,oJU)
var xKU=_mz(z,'app-network-failed',['bind:reload',16,'theme',1],[],e,s,gg)
_(bIU,xKU)
_(oDU,bIU)
}
var lEU=_v()
_(r,lEU)
if(_oz(z,18,e,s,gg)){lEU.wxVkey=1
var oLU=_n('view')
var fMU=_mz(z,'app-navigation',['back',19,'background',1,'color',2,'home',3,'iconTheme',4,'title',5],[],e,s,gg)
_(oLU,fMU)
var cNU=_n('page-nodata')
_rz(z,cNU,'text',25,e,s,gg)
_(oLU,cNU)
_(lEU,oLU)
}
else if(_oz(z,26,e,s,gg)){lEU.wxVkey=2
var hOU=_n('view')
_rz(z,hOU,'class',27,e,s,gg)
var cQU=_mz(z,'app-navigation',['back',-1,'home',-1,'background',28,'color',1,'iconTheme',2,'title',3],[],e,s,gg)
_(hOU,cQU)
var oRU=_mz(z,'article-author',['bizId',32,'bizType',1,'memberInfo',2,'theme',3],[],e,s,gg)
_(hOU,oRU)
var oPU=_v()
_(hOU,oPU)
if(_oz(z,36,e,s,gg)){oPU.wxVkey=1
}
var lSU=_mz(z,'interactive-fixed',['bind:collect',37,'bind:like',1,'bind:share',2,'bizType',3,'collectStatus',4,'dataType',5,'id',6,'likeStatus',7,'theme',8],[],e,s,gg)
_(hOU,lSU)
oPU.wxXCkey=1
_(lEU,hOU)
}
var aFU=_v()
_(r,aFU)
if(_oz(z,46,e,s,gg)){aFU.wxVkey=1
var aTU=_mz(z,'recommend-about',['bizId',47,'bizType',1,'orientSetting',2,'seriesIds',3,'setSlotShow',4],[],e,s,gg)
_(aFU,aTU)
var tUU=_n('app-inquiry')
_rz(z,tUU,'id',52,e,s,gg)
_(aFU,tUU)
var eVU=_mz(z,'app-user-login',['bind:success',53,'id',1],[],e,s,gg)
_(aFU,eVU)
}
var bWU=_n('app-privacy-setting')
_rz(z,bWU,'id',55,e,s,gg)
_(r,bWU)
oBU.wxXCkey=1
oBU.wxXCkey=3
cCU.wxXCkey=1
cCU.wxXCkey=3
oDU.wxXCkey=1
oDU.wxXCkey=3
lEU.wxXCkey=1
lEU.wxXCkey=3
lEU.wxXCkey=3
aFU.wxXCkey=1
aFU.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/original-pics/index.wxml'] = [$gwx7_XC_44, './detailpackage/pages/original-pics/index.wxml'];else __wxAppCode__['detailpackage/pages/original-pics/index.wxml'] = $gwx7_XC_44( './detailpackage/pages/original-pics/index.wxml' );
	;__wxRoute = "detailpackage/pages/original-pics/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/original-pics/index.js";define("detailpackage/pages/original-pics/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e,t=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=f(require("../../../service/collect.js")),s=f(require("../../../requests/request.js")),c=f(require("../../../utils/debounce.js")),o=f(require("../../../service/user.js")),u=f(require("../../../utils/dayjs.js")),l=f(require("../../../utils/util.js")),d=f(require("../../../service/getSetting.js")),p=require("../../../utils/ImageCommon.js"),h=require("../../../service/like.js"),g=require("../../../service/getWxCode.js");function f(e){return e&&e.__esModule?e:{default:e}}var m,v="xs_wxapp_9999999999_WXQCZJXCXTSXQYXDJ_0000_2GubGsmW",b=getApp().globalData.navigationBarHeight,k=b;Page((t(t(t(t(t(t(t(t(t(t(e={__loginBackFuncName:"",__apiResult:null,data:{navigationBarHeight:k,pageNetworkFailed:!1,pageNoData:!1,objectid:0,articleTitle:"",memberInfo:null,relatedSeriesIds:"",relatedSeriesInfo:null,contentCards:[],forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"},bottomDataShow:!1,likeData:null,collectStatus:null,webUrl:"",sharePosterInfo:null,orientSetting:!0},onLoad:(m=i(a().mark((function e(t){var i,n,s=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!getApp().globalCurrentPageStatus()){e.next=3;break}return getApp().globalCutOutShareAction(this),e.abrupt("return");case 3:return t=l.default.handleParameters(t),i=t.objectid||t.id,e.next=7,(0,d.default)();case 7:n=e.sent,this.setData({objectid:parseInt(i),pageType:t.pagetype,orientSetting:1==n},(function(){t.pagetype&&"tujie"===t.pagetype?s.getArticleDetail2():s.getArticleDetail1()}));try{this.data.readEndRportData=t.overobj?JSON.parse(t.overobj):""}catch(e){}getApp().AH_STAT.Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_original_picture_pv",r(r({},t),{},{objectid:i}));case 12:case"end":return e.stop()}}),e,this)}))),function(e){return m.apply(this,arguments)}),onReady:function(){try{var e=getApp().globalSystemInfo,t=e.navBarHeight,a=e.navBarExtendHeight;k=t+a}catch(e){k=b}this.setData({navigationBarHeight:k})}},"onReady",(function(){})),"onShow",(function(){if(this.__loginBackFuncName){if(["likeClick","collectClick"].includes(this.__loginBackFuncName)){var e=o.default.getUser();e&&e.userid&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]())}this.__loginBackFuncName=""}})),"onHide",(function(){})),"onUnload",(function(){this.__observerCard&&this.__observerCard.disconnect()})),"onPullDownRefresh",(function(){})),"onReachBottom",(function(){})),"onShareAppMessage",(function(){var e=this.data,t=e.objectid,a=e.forwardInfo,r=l.default.setQueryParam({objectid:t,pagetype:"tujie",type:1,sendfrom:"wechat"}),i=getApp().globalIsPc()&&a.imageUrl&&"-1"!=a.imageUrl;return getApp().globalShareAction({title:a.title?"汽车资讯："+a.title:"",imageUrl:i?a.imageUrl:a.imageUrlResult,path:"/detailpackage/pages/original-pics/index".concat(r)})})),"onShareTimeline",(function(){var e=this.data,t=e.objectid,a=e.forwardInfo,r=l.default.setQueryParam({objectid:t,type:1,pageType:"tujie",sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:a.title?"汽车资讯："+a.title:"",imageUrl:getApp().globalIsPc()?a.imageUrl:a.imageUrlResult,query:r})})),"reloadClick",(function(){var e=this;this.setData({pageNetworkFailed:!1,pageNoData:!1},(function(){e.onLoad(e.options)}))})),"loginSuccessClick",(function(){this.__loginBackFuncName&&(["likeClick","collectClick"].includes(this.__loginBackFuncName)&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="")})),t(t(t(t(t(t(t(t(t(t(e,"swiperChange",(function(e){var t=e.detail.current,a=this.data,r=a.contentCards,i=a.readEndRportData;t+1===r.length&&i&&getApp().AH_STAT.Event.stat("evt","click","recm_end_read_click",i)})),"detailImagePreview",(0,c.default)((function(e){var t=e.currentTarget.dataset.src;wx.previewImage({urls:[t]})}))),"seriesInquiryClick",(0,c.default)((function(e){var t=this.data.relatedSeriesInfo.seriesId;getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{seriesid:t,linkid:v}),getApp().inquiry({seriesid:t,linkid:v})}))),"likeClick",(0,c.default)(function(){var e=i(a().mark((function e(t){var r,i,n,s,c=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,i=r.objectid,!r.likeData.status){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,h.likeAction)({bizId:i,bizType:1});case 5:if("toLogin"!==(n=e.sent)){e.next=9;break}return this.__loginBackFuncName="likeClick",e.abrupt("return");case 9:n&&this.selectComponent("#interactiveFixed").likeSuccess(),s=setTimeout((function(){clearTimeout(s),c.handleLikeDataReturn()}),300);case 11:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300)),"collectClick",(0,c.default)(function(){var e=i(a().mark((function e(t){var r,i,s,c,o,u;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=this.data,i=r.webUrl,s=r.objectid,c=r.articleTitle,o=r.forwardInfo.imageUrl,5,e.next=4,n.default.put({imgurl:o,objtitle:c,objid:s,objurl:i,typeid:5});case 4:if("toLogin"!==(u=e.sent)){e.next=8;break}return this.__loginBackFuncName="collectClick",e.abrupt("return");case 8:if(this.setData({collectStatus:u}),!u){e.next=13;break}return this.selectComponent("#interactiveFixed").collectSuccess(),e.abrupt("return");case 13:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300)),"shareClick",(0,c.default)(function(){var e=i(a().mark((function e(t){var r,i,n,s,c=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=this.data.pageType,i=60,n={},r&&"tujie"===r&&(i=61,n={pagetype:"tujie"}),e.next=6,(0,g.getWxCode)(i,this.data.objectid,n);case 6:s=e.sent,this.setData({"sharePosterInfo.codeImg":s},(function(){c.selectComponent("#interactivePoster").handlePoster()}));case 8:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300)),"getArticleDetail1",(function(){var e=this;return i(a().mark((function t(){var r,i,n,c,o;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.objectid,t.prev=1,t.next=4,s.default.getArticlesPicAndTwo({data:{articleId:r,startIndex:1,type:1}});case 4:if(!(i=t.sent).returncode&&i.result){t.next=7;break}throw i;case 7:if(n=i.result,c=n.album,o=n.pcurl,e.__apiResult=i.result,!c.list||0!==c.list.length){t.next=12;break}return wx.redirectTo({url:"/detailpackage/pages/original-article/index?objectid=".concat(r)}),t.abrupt("return");case 12:e.data.webUrl=o;try{wx.setNavigationBarTitle({title:"".concat(c.title,"|汽车|汽车试驾|汽车评测|汽车报价|原创|自媒体|汽车之家")})}catch(e){console.error(e)}e.setData({articleTitle:c.title,memberInfo:{authorId:c.authorid,memberId:c.memberId,avatar:c.avatar,nickname:c.authorname,publishtime:"".concat(l.default.handelViewCount(c.clickcount),"浏览 / ").concat(c.publishtime),viewCount:l.default.handelViewCount(c.clickcount),viewCountNum:c.clickcount,publishIpName:c.editProvinceName},contentCards:c.list.map((function(e){return{img:p.ImageCommon.ConvartImage(e.image,"620x0_"),text:(t=e.summary,t.replace(/&nbsp;/gi," ").replace(/((&gt;){1,2}(.+?)(&lt;){1,2}|&lt;|&gt;)/gi,""))};var t})),relatedSeriesIds:c.seriesIds,forwardInfo:{title:c.title,imageUrl:c.pic?c.pic:"-1",imageUrlResult:c.pic?c.pic:e.data.forwardInfo.imageUrlResult}}),t.next=21;break;case 17:t.prev=17,t.t0=t.catch(1),console.error(t.t0),e.setData({pageNetworkFailed:t.t0.returncode&&t.t0.returncode<0,pageNoData:!0});case 21:return t.prev=21,e.handleCityDataReturn(e.__apiResult),t.finish(21);case 24:case"end":return t.stop()}}),t,null,[[1,17,21,24]])})))()})),"getArticleDetail2",(function(){var e=this;return i(a().mark((function t(){var r,i,n,c,o,d,h,g,f,m,v,b,k,_,w,I;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.objectid,t.prev=1,t.next=4,s.default.articledetailsWithVideoVr({data:{newid:r,unpublish:"unpublish"}});case 4:if(!(i=t.sent).returncode&&i.result){t.next=7;break}throw i;case 7:n=i.result,c=n.author,o=n.images,d=n.shortTitle,h=n.editorAvatar,g=n.publishTime,f=n.clickCount,m=n.seriesIds,v=n.img,b=n.webUrl,k=n.authorId,_=n.memberId,w=n.editProvinceName,e.__apiResult=i.result,I=parseInt(g.replace("/Date(","").replace(")/",""),10),I=(0,u.default)(I).format("YYYY-MM-DD HH:mm"),e.data.webUrl=b,e.setData({articleTitle:d,memberInfo:{authorId:k?parseInt(k):0,memberId:_?parseInt(_):0,avatar:h,nickname:c,publishtime:"".concat(l.default.handelViewCount(f),"浏览 / ").concat(I),viewCount:l.default.handelViewCount(f),viewCountNum:f,publishIpName:w},contentCards:o.map((function(e){return{img:p.ImageCommon.ConvartImage(e.img,"620x0_"),text:e.text}})),relatedSeriesIds:m,forwardInfo:{title:d,imageUrl:v||"-1",imageUrlResult:v||e.data.forwardInfo.imageUrlResult}}),t.next=19;break;case 15:t.prev=15,t.t0=t.catch(1),console.error(t.t0),e.setData({pageNetworkFailed:t.t0.returncode&&t.t0.returncode<0,pageNoData:!0});case 19:return t.prev=19,e.handleCityDataReturn(e.__apiResult),t.finish(19);case 22:case"end":return t.stop()}}),t,null,[[1,15,19,22]])})))()})),"handleCityDataReturn",(function(e){var t=this;e?this.setData({bottomDataShow:!0},(function(){t.getRelatedSeries(),t.handleLikeDataReturn(),t.handlecollectStatusReturn(),t.handleSharePosterInfo()})):console.error("没有数据，不再继续执行！")})),"getRelatedSeries",(function(){var e=this;return i(a().mark((function t(){var r,i,n,c,o,u,l,d,h;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data.relatedSeriesIds){t.next=4;break}return e.setData({relatedSeriesInfoLoad:!0}),t.abrupt("return");case 4:return i=r.split(",")[0],t.prev=5,t.next=8,s.default.getSeriesInfoById({data:{seriesid:i}});case 8:if(!(n=t.sent).returncode&&n.result){t.next=11;break}throw n;case 11:if(c=n.result,o=c.state,u=c.id,l=c.name,d=c.price,h=c.transparentphone,[20,30].includes(o)){t.next=14;break}throw n;case 14:getApp().AH_STAT.Event.stat("evt","show","autowx_index_picture_detail_price_pv"),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:v,seriesid:u}),e.setData({relatedSeriesInfo:{seriesId:u,seriesName:l,seriesPrice:d,seriesImage:p.ImageCommon.ConvartImage(h,"184x138_q100_c42_f41_")}}),t.next=21;break;case 19:t.prev=19,t.t0=t.catch(5);case 21:return t.prev=21,e.setData({relatedSeriesInfoLoad:!0}),t.finish(21);case 24:case"end":return t.stop()}}),t,null,[[5,19,21,24]])})))()})),t(t(t(e,"handleLikeDataReturn",(function(){var e=this;return i(a().mark((function t(){var r,i;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.objectid,1,t.next=4,(0,h.likeQueryDataByAPI)({bizId:r,bizType:1});case 4:i=t.sent,e.setData({likeData:i});case 6:case"end":return t.stop()}}),t)})))()})),"handlecollectStatusReturn",(function(){var e=this;return i(a().mark((function t(){var r,i;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.objectid,5,t.next=4,n.default.selectList({objid:r,typeid:5});case 4:i=t.sent,e.setData({collectStatus:i});case 6:case"end":return t.stop()}}),t)})))()})),"handleSharePosterInfo",(function(e){var t=this.data,a=t.forwardInfo,r=a.title,i=a.imageUrl,n=t.contentCards,s=t.memberInfo,c=s.avatar,o=s.nickname,u=s.viewCount,l=function(e){try{return e=(e=(e=(e=e.replace(/<\/?[^>]*>/g,"")).replace(/[ | ]*\n/g,"\n")).replace(/ /gi,"")).replace(/&nbsp;/gi,"")}catch(e){return""}}(n[0].text).substring(0,100);this.setData({sharePosterInfo:{title:r,img:i,description:l,author:o,viewcount:u,avatar:c||"https://x.autoimg.cn/space/images/head_120X120.gif",imgScale:!!i&&i.indexOf("/400x300_0_autohomecar__")>=0}})}))));
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/original-pics/index.js'});require("detailpackage/pages/original-pics/index.js");$gwx7_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_45 || [];
function gz$gwx7_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'forwardInfo']]],[[6],[[7],[3,'forwardInfo']],[3,'imageUrl']]],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([[6],[[7],[3,'memberInfo']],[3,'nickname']])
Z([[7],[3,'bizType']])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[2,'?:'],[[6],[[6],[[7],[3,'wxScopeData']],[3,'tags']],[1,0]],[[6],[[6],[[7],[3,'wxScopeData']],[3,'tags']],[1,0]],[1,'']])
Z([[6],[[7],[3,'memberInfo']],[3,'viewCountNum']])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'sharePosterInfo']]])
Z([3,'playClick'])
Z([3,'pauseClick'])
Z([3,'article'])
Z([3,'interactivePoster'])
Z([[7],[3,'sharePosterInfo']])
Z([[7],[3,'objectid']])
Z([3,'fullScreenLoad'])
Z([1,true])
Z([3,'transparent'])
Z(z[14])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'navSlotShow']],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([3,'article-nav-info'])
Z([3,'center'])
Z(z[12])
Z(z[2])
Z([[7],[3,'memberInfo']])
Z(z[14])
Z(z[14])
Z([[7],[3,'pageNetworkFailed']])
Z([3,'reloadClick'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageNetworkFailed']]],[[7],[3,'pageNoData']]])
Z([3,'视频已删除'])
Z(z[12])
Z([[10],[[7],[3,'wxScopeData']]])
Z([3,'article-page'])
Z(z[25])
Z([3,'video__box'])
Z([3,'article__videowrap'])
Z([[2,'||'],[[2,'!'],[[7],[3,'videoData']]],[[2,'!'],[[6],[[7],[3,'videoData']],[3,'isPlayed']]]])
Z(z[14])
Z([3,'videoAdClose'])
Z([3,'videoAdError'])
Z([3,'videoAdLoad'])
Z([3,'videoAdPlay'])
Z([3,'playEndClick'])
Z([3,'videoFullScreenChange'])
Z([3,'article__videoposter'])
Z([3,'videoObj'])
Z([[6],[[7],[3,'videoData']],[3,'cover']])
Z([[6],[[6],[[6],[[7],[3,'videoData']],[3,'copies']],[[2,'-'],[[6],[[6],[[7],[3,'videoData']],[3,'copies']],[3,'length']],[1,1]]],[3,'playurl']])
Z([3,'adunit-33eef8a19546337d'])
Z([[2,'&&'],[[7],[3,'videoFullScreen']],[[7],[3,'relatedSeriesId']]])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([[7],[3,'relatedSeriesId']])
Z([3,'tabs'])
Z([3,'selectTab'])
Z([a,[3,'tabs__text '],[[2,'?:'],[[2,'=='],[[7],[3,'currentTab']],[1,1]],[1,'select__tabs'],[1,'']]])
Z([1,1])
Z([[2,'=='],[[7],[3,'currentTab']],[1,1]])
Z(z[52])
Z([a,z[53][1],[[2,'?:'],[[2,'=='],[[7],[3,'currentTab']],[1,2]],[1,'select__tabs'],[1,'']],[3,' ']])
Z([1,2])
Z([3,'margin-left: 40rpx;'])
Z([[7],[3,'commentCount']])
Z([[2,'=='],[[7],[3,'currentTab']],[1,2]])
Z([[2,'!='],[[7],[3,'currentTab']],[1,1]])
Z(z[12])
Z(z[2])
Z([[7],[3,'jointParams']])
Z(z[22])
Z(z[14])
Z([1,false])
Z([[6],[[7],[3,'jointList']],[3,'length']])
Z(z[2])
Z([[7],[3,'jointList']])
Z(z[65])
Z([3,'showSubtitle'])
Z([3,'article__title__img__box'])
Z([[2,'!'],[[7],[3,'showTitle']]])
Z([[7],[3,'showTitle']])
Z(z[76])
Z([3,'likeClick'])
Z(z[12])
Z(z[2])
Z([[6],[[7],[3,'likeData']],[3,'count']])
Z([[6],[[7],[3,'likeData']],[3,'status']])
Z([3,'article__author__record'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'nav']]],[[2,'!'],[[7],[3,'noExt']]]])
Z([[6],[[7],[3,'memberInfo']],[3,'publishIpName']])
Z([[7],[3,'bottomDataShow']])
Z([3,'collectClick'])
Z(z[78])
Z([3,'shareClick'])
Z(z[12])
Z([3,'原创视频'])
Z([[7],[3,'collectStatus']])
Z(z[2])
Z(z[82])
Z(z[50])
Z([[7],[3,'relatedSeriesIds']])
Z(z[12])
Z(z[2])
Z(z[49])
Z([[6],[[7],[3,'cityInfo']],[3,'cityname']])
Z([3,'relevantSeries'])
Z([3,'detailInquiryInfo'])
Z(z[96])
Z(z[14])
Z(z[2])
Z(z[22])
Z(z[49])
Z([3,'102'])
Z(z[2])
Z(z[50])
Z(z[12])
Z(z[2])
Z(z[49])
Z([[7],[3,'orientSetting']])
Z([[6],[[7],[3,'cityInfo']],[3,'provinceid']])
Z(z[96])
Z([[7],[3,'articleTitle']])
Z([3,'activityOpenFloat'])
Z(z[68])
Z([[7],[3,'taskType']])
Z([3,'adunit-77feb39049e57796'])
Z([3,'sendCommentCount'])
Z([3,'toCommentPage'])
Z(z[2])
Z([3,'commentlist'])
Z(z[12])
Z([[7],[3,'showCommentList']])
Z([3,'carClick'])
Z(z[87])
Z([3,'commentClick'])
Z([3,'toCommentbar'])
Z(z[78])
Z(z[89])
Z(z[12])
Z(z[91])
Z(z[92])
Z(z[60])
Z(z[2])
Z([3,'interactiveFixed'])
Z(z[82])
Z(z[50])
Z([3,'topic-news'])
Z([3,'appInquiry'])
Z([[2,'&&'],[[7],[3,'relatedSeriesIds']],[[7],[3,'detailLookItem']]])
Z(z[12])
Z(z[2])
Z(z[49])
Z(z[100])
Z([3,'detailInquiry'])
Z([[7],[3,'detailLookItem']])
Z(z[101])
Z(z[96])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([1,5400])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_45=true;
var x=['./detailpackage/pages/original-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_45_1()
var xYU=_v()
_(r,xYU)
if(_oz(z,0,e,s,gg)){xYU.wxVkey=1
var o4U=_mz(z,'interactive-forward',['authorName',1,'bizType',1,'cover',2,'labelName',3,'viewCount',4],[],e,s,gg)
_(xYU,o4U)
}
var oZU=_v()
_(r,oZU)
if(_oz(z,6,e,s,gg)){oZU.wxVkey=1
var c5U=_mz(z,'interactive-poster',['bind:close',7,'bind:success',1,'bizType',2,'id',3,'sharedata',4],[],e,s,gg)
_(oZU,c5U)
}
var f1U=_v()
_(r,f1U)
if(_oz(z,12,e,s,gg)){f1U.wxVkey=1
var o6U=_n('app-full-screen')
_rz(z,o6U,'bind:load',13,e,s,gg)
_(f1U,o6U)
}
var l7U=_mz(z,'app-navigation',['back',14,'background',1,'home',2],[],e,s,gg)
var a8U=_v()
_(l7U,a8U)
if(_oz(z,17,e,s,gg)){a8U.wxVkey=1
var t9U=_mz(z,'view',['class',18,'slot',1],[],e,s,gg)
var e0U=_mz(z,'article-author',['bizId',20,'bizType',1,'memberInfo',2,'nav',3,'noExt',4],[],e,s,gg)
_(t9U,e0U)
_(a8U,t9U)
}
a8U.wxXCkey=1
a8U.wxXCkey=3
_(r,l7U)
var c2U=_v()
_(r,c2U)
if(_oz(z,25,e,s,gg)){c2U.wxVkey=1
var bAV=_n('app-network-failed')
_rz(z,bAV,'bind:reload',26,e,s,gg)
_(c2U,bAV)
}
var h3U=_v()
_(r,h3U)
if(_oz(z,27,e,s,gg)){h3U.wxVkey=1
var oBV=_n('page-nodata')
_rz(z,oBV,'text',28,e,s,gg)
_(h3U,oBV)
}
else if(_oz(z,29,e,s,gg)){h3U.wxVkey=2
var xCV=_n('wx-scope')
_rz(z,xCV,'wx:scope-data',30,e,s,gg)
var oDV=_mz(z,'view',['class',31,'hidden',1],[],e,s,gg)
var cFV=_n('view')
_rz(z,cFV,'class',33,e,s,gg)
var hGV=_n('view')
_rz(z,hGV,'class',34,e,s,gg)
var oHV=_v()
_(hGV,oHV)
if(_oz(z,35,e,s,gg)){oHV.wxVkey=1
}
else{oHV.wxVkey=2
var cIV=_mz(z,'video',['autoplay',36,'bindadclose',1,'bindaderror',2,'bindadload',3,'bindadplay',4,'bindended',5,'bindfullscreenchange',6,'class',7,'id',8,'poster',9,'src',10,'unitId',11],[],e,s,gg)
var oJV=_v()
_(cIV,oJV)
if(_oz(z,48,e,s,gg)){oJV.wxVkey=1
var lKV=_mz(z,'video-full-screen-inquiry',['cityId',49,'seriesId',1],[],e,s,gg)
_(oJV,lKV)
}
oJV.wxXCkey=1
oJV.wxXCkey=3
_(oHV,cIV)
}
oHV.wxXCkey=1
oHV.wxXCkey=3
_(cFV,hGV)
var aLV=_n('view')
_rz(z,aLV,'class',51,e,s,gg)
var tMV=_mz(z,'view',['bindtap',52,'class',1,'data-current',2],[],e,s,gg)
var eNV=_v()
_(tMV,eNV)
if(_oz(z,55,e,s,gg)){eNV.wxVkey=1
}
eNV.wxXCkey=1
_(aLV,tMV)
var bOV=_mz(z,'view',['bindtap',56,'class',1,'data-current',2,'style',3],[],e,s,gg)
var oPV=_v()
_(bOV,oPV)
if(_oz(z,60,e,s,gg)){oPV.wxVkey=1
}
var xQV=_v()
_(bOV,xQV)
if(_oz(z,61,e,s,gg)){xQV.wxVkey=1
}
oPV.wxXCkey=1
xQV.wxXCkey=1
_(aLV,bOV)
_(cFV,aLV)
_(oDV,cFV)
var oRV=_n('view')
_rz(z,oRV,'hidden',62,e,s,gg)
var oVV=_mz(z,'article-author',['bizId',63,'bizType',1,'jointParams',2,'memberInfo',3,'noExt',4,'showIp',5],[],e,s,gg)
_(oRV,oVV)
var fSV=_v()
_(oRV,fSV)
if(_oz(z,69,e,s,gg)){fSV.wxVkey=1
var cWV=_mz(z,'joint-creation',['bizType',70,'jointList',1,'jointParams',2],[],e,s,gg)
_(fSV,cWV)
}
var oXV=_mz(z,'view',['bindtap',73,'class',1],[],e,s,gg)
var lYV=_v()
_(oXV,lYV)
if(_oz(z,75,e,s,gg)){lYV.wxVkey=1
}
var aZV=_v()
_(oXV,aZV)
if(_oz(z,76,e,s,gg)){aZV.wxVkey=1
}
lYV.wxXCkey=1
aZV.wxXCkey=1
_(oRV,oXV)
var cTV=_v()
_(oRV,cTV)
if(_oz(z,77,e,s,gg)){cTV.wxVkey=1
}
var t1V=_mz(z,'article-like-row',['bind:like',78,'bizId',1,'bizType',2,'likeCount',3,'likeStatus',4],[],e,s,gg)
_(oRV,t1V)
var e2V=_n('view')
_rz(z,e2V,'class',83,e,s,gg)
var b3V=_v()
_(e2V,b3V)
if(_oz(z,84,e,s,gg)){b3V.wxVkey=1
}
var o4V=_v()
_(e2V,o4V)
if(_oz(z,85,e,s,gg)){o4V.wxVkey=1
}
b3V.wxXCkey=1
o4V.wxXCkey=1
_(oRV,e2V)
var hUV=_v()
_(oRV,hUV)
if(_oz(z,86,e,s,gg)){hUV.wxVkey=1
var o6V=_mz(z,'article-doc-option',['like',-1,'bind:collect',87,'bind:like',1,'bind:share',2,'bizId',3,'bizType',4,'collectStatus',5,'data-type',6,'likeStatus',7,'relatedSeriesId',8],[],e,s,gg)
_(hUV,o6V)
var x5V=_v()
_(hUV,x5V)
if(_oz(z,96,e,s,gg)){x5V.wxVkey=1
var f7V=_mz(z,'relevant-car',['bizId',97,'bizType',1,'cityid',2,'cityname',3,'id',4,'otherRelevantId',5,'seriesIds',6,'showPrivacyPopup',7],[],e,s,gg)
_(x5V,f7V)
}
var c8V=_mz(z,'previous-videos',['bizType',105,'memberInfo',1],[],e,s,gg)
_(hUV,c8V)
var h9V=_mz(z,'resources-banner',['cityId',107,'clientType',1],[],e,s,gg)
_(hUV,h9V)
var o0V=_mz(z,'article-guide-add',['biztype',109,'seriesid',1],[],e,s,gg)
_(hUV,o0V)
var cAW=_mz(z,'recommend-about',['bizId',111,'bizType',1,'cityid',2,'orientSetting',3,'provinceid',4,'seriesIds',5,'title',6],[],e,s,gg)
var oBW=_mz(z,'activity-open-float',['id',118,'isFixed',1,'taskType',2],[],e,s,gg)
_(cAW,oBW)
_(hUV,cAW)
var lCW=_n('ad-wx-banner')
_rz(z,lCW,'unitId',121,e,s,gg)
_(hUV,lCW)
x5V.wxXCkey=1
x5V.wxXCkey=3
}
fSV.wxXCkey=1
fSV.wxXCkey=3
cTV.wxXCkey=1
hUV.wxXCkey=1
hUV.wxXCkey=3
_(oDV,oRV)
var aDW=_mz(z,'comment-list',['bind:sendCommentCount',122,'bind:toCommentPage',1,'bizType',2,'id',3,'objectid',4,'showCommentList',5],[],e,s,gg)
_(oDV,aDW)
var tEW=_mz(z,'interactive-fixed',['bind:car',128,'bind:collect',1,'bind:comment',2,'bind:commentFix',3,'bind:like',4,'bind:share',5,'bizId',6,'bizType',7,'collectStatus',8,'commentCount',9,'dataType',10,'id',11,'likeStatus',12,'relatedSeriesId',13,'theme',14],[],e,s,gg)
_(oDV,tEW)
var eFW=_n('app-guide-addrule')
_(oDV,eFW)
var bGW=_n('app-inquiry')
_rz(z,bGW,'id',143,e,s,gg)
_(oDV,bGW)
var fEV=_v()
_(oDV,fEV)
if(_oz(z,144,e,s,gg)){fEV.wxVkey=1
var oHW=_mz(z,'detail-inquiry',['bizId',145,'bizType',1,'cityid',2,'cityname',3,'id',4,'itemInfo',5,'otherRelevantId',6,'seriesIds',7],[],e,s,gg)
_(fEV,oHW)
}
var xIW=_mz(z,'app-user-login',['bind:success',153,'id',1,'zIndex',2],[],e,s,gg)
_(oDV,xIW)
fEV.wxXCkey=1
fEV.wxXCkey=3
_(xCV,oDV)
_(h3U,xCV)
}
var oJW=_n('app-guide-addrule')
_(r,oJW)
var fKW=_n('app-privacy-setting')
_rz(z,fKW,'id',156,e,s,gg)
_(r,fKW)
var cLW=_mz(z,'app-privacy-policy',['id',157,'zIndex',1],[],e,s,gg)
_(r,cLW)
xYU.wxXCkey=1
xYU.wxXCkey=3
oZU.wxXCkey=1
oZU.wxXCkey=3
f1U.wxXCkey=1
f1U.wxXCkey=3
c2U.wxXCkey=1
c2U.wxXCkey=3
h3U.wxXCkey=1
h3U.wxXCkey=3
h3U.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/original-video/index.wxml'] = [$gwx7_XC_45, './detailpackage/pages/original-video/index.wxml'];else __wxAppCode__['detailpackage/pages/original-video/index.wxml'] = $gwx7_XC_45( './detailpackage/pages/original-video/index.wxml' );
	;__wxRoute = "detailpackage/pages/original-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/original-video/index.js";define("detailpackage/pages/original-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=v(require("../../../service/location.js")),n=v(require("../../../service/collect.js")),r=v(require("../../../requests/request.js")),o=v(require("../../../utils/debounce.js")),s=v(require("../../../service/user.js")),c=v(require("../../../utils/util.js")),u=v(require("../../../service/getSetting.js")),l=require("../../../utils/ImageCommon.js"),d=require("../../../service/handleVideoPlay.js"),h=require("../../../service/like.js"),p=require("../../../service/getWxCode.js"),f=v(require("../../behaviors/video-ad"));function v(e){return e&&e.__esModule?e:{default:e}}var m,g,b="",_=getApp().globalData.navigationBarHeight;Page({behaviors:[f.default],__loginBackFuncName:"",__apiResult:null,data:{showTitle:!1,currentTab:1,pageNetworkFailed:!1,pageNoData:!1,navSlotShow:!1,navSlotShowHeight:338,bizType:3,objectid:0,articleTitle:"",memberInfo:null,relatedSeriesId:0,relatedSeriesIds:"",relatedSeriesInfo:null,videoData:null,contentDesc:"",readEndRportData:"",sharePosterInfo:null,forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"},wxScopeData:null,cityInfo:null,bottomDataShow:!1,likeData:null,collectStatus:null,webUrl:"",navigationBarHeight:_,taskType:0,jointList:[],jointParams:{},orientSetting:!0,videoFullScreen:!1},onLoad:(g=a(e().mark((function a(i){var n,r,o,s,l=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this._isFirst=!0,!getApp().globalCurrentPageStatus()){e.next=4;break}return getApp().globalCutOutShareAction(this),e.abrupt("return");case 4:return i=c.default.handleParameters(i),n=i.objectid||i.id,this.data.objectid=parseInt(n),r=i.tasktype||0,e.next=10,(0,u.default)();case 10:o=e.sent,this.setData({objectid:parseInt(n),taskType:r,orientSetting:1==o},(function(){l.getVideoDetail()}));try{this.data.readEndRportData=i.overobj?JSON.parse(i.overobj):""}catch(e){}getApp().AH_STAT.Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_original_video_pv",t(t({},i),{},{objectid:n})),i.pageShowId=getApp().AH_STAT.Event.stat("evt","show",i.pageShowId,i),s=this,wx.createSelectorQuery().select(".video__box").boundingClientRect((function(e){e&&e.height&&s.setData({videoHeight:e.height},(function(){wx.getSystemInfo({success:function(e){s.setData({statusBarHeight:e.statusBarHeight})}})}))})).exec(),i.comment&&"comment"==i.comment&&this.setData({showCommentList:!0},(function(){l.setData({currentTab:2})}));case 19:case"end":return e.stop()}}),a,this)}))),function(e){return g.apply(this,arguments)}),onReady:function(){var e=this;setTimeout((function(){e.observeVideoShow()}),2e3)},onShow:(m=a(e().mark((function a(){var n,r,o,c,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.data,r=n.selcity,o=n.cityInfo,!r){e.next=7;break}if(r.id!==o.cityid){e.next=4;break}return e.abrupt("return");case 4:this.setData({cityInfo:t(t({},o),{},{cityid:r.id,cityname:r.name,provinceid:r.provinceid}),selcity:""}),e.next=12;break;case 7:if(this._isFirst){e.next=12;break}return e.next=10,i.default.getArea();case 10:c=e.sent,this.prevCityId!=c.cityid&&this.setData({cityInfo:c});case 12:this._isFirst=!1,getApp().AH_STAT.pvBegin("view/home/video/show"),(b=this.options.m?"view/share/originalvideo/moments":"view/article/video")&&getApp().AH_STAT.pvBegin(b),this.__loginBackFuncName&&(["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)&&(u=s.default.getUser())&&u.userid&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="");case 17:case"end":return e.stop()}}),a,this)}))),function(){return m.apply(this,arguments)}),onHide:function(){this.prevCityId=this.data.cityInfo?this.data.cityInfo.cityid:0,getApp().AH_STAT.pvEnd("view/home/video/show"),b&&getApp().AH_STAT.pvEnd(b)},onUnload:function(){getApp().AH_STAT.pvEnd("view/home/video/show"),b&&getApp().AH_STAT.pvEnd(b),this.__observerCard&&this.__observerCard.disconnect()},onReachBottom:function(){console.log("到底啦~");var e=this.selectComponent("#commentlist");e&&e.getCommentData&&e.getCommentData()},onShareAppMessage:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,i=c.default.setQueryParam({objectid:t,sendfrom:"wechat"}),n=getApp().globalIsPc()&&a.imageUrl&&"-1"!=a.imageUrl;return getApp().globalShareAction({title:a.title,imageUrl:n?a.imageUrl:a.imageUrlResult,path:"/detailpackage/pages/original-video/index".concat(i)})},onShareTimeline:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,i=c.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:a.title,imageUrl:getApp().globalIsPc()?a.imageUrl:a.imageUrlResult,query:i})},reloadClick:function(){var e=this;this.setData({pageNetworkFailed:!1,pageNoData:!1},(function(){e.onLoad(e.options)}))},loginSuccessClick:function(){this.__loginBackFuncName&&(["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="")},playClick:(0,o.default)((function(e){this._playClick()})),pauseClick:function(){this.videoContext.pause()},_playClick:function(){var t=this;return a(e().mark((function a(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.videoContext){e.next=3;break}return t.videoContext.play(),e.abrupt("return");case 3:return e.next=5,(0,d.handleVideoPlay)();case 5:e.sent?(t.setData({"videoData.isPlayed":!0}),t.videoContext=wx.createVideoContext("videoObj")):wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(e){e.confirm&&((0,d.setPlayStatus)(),t.setData({"videoData.isPlayed":!0}),t.videoContext=wx.createVideoContext("videoObj"))}});case 7:case"end":return e.stop()}}),a)})))()},playEndClick:function(){var e=this.data.readEndRportData;e&&(getApp().AH_STAT.Event.stat("evt","click","recm_end_play_click",e),this.data.readEndRportData="")},selectTab:function(e){var t=e.currentTarget.dataset.current;t!==this.data.currentTab&&(2===t?this.setData({showCommentList:!0}):this.setData({showCommentList:!1}),this.setData({currentTab:t}))},showSubtitle:function(){this.setData({showTitle:!this.data.showTitle})},toCommentPage:function(){var e=this;2!==this.data.currentTab&&this.setData({currentTab:2},(function(){e.setData({showCommentList:!0})}))},likeClick:(0,o.default)(function(){var t=a(e().mark((function t(a){var i,n,r,o,s,c,u=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.data,n=i.objectid,r=i.likeData,o=i.bizType,!r.status){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,h.likeAction)({bizId:n,bizType:o});case 5:if("toLogin"!==(s=e.sent)){e.next=9;break}return this.__loginBackFuncName="likeClick",e.abrupt("return");case 9:s&&this.selectComponent("#interactiveFixed").likeSuccess(),c=setTimeout((function(){clearTimeout(c),u.handleLikeDataReturn()}),300);case 11:case"end":return e.stop()}}),t,this)})));return function(e){return t.apply(this,arguments)}}(),300),collectClick:(0,o.default)(function(){var t=a(e().mark((function t(a){var i,r,o,s,c,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=this.data,r=i.webUrl,o=i.objectid,s=i.articleTitle,c=i.videoData.cover,e.next=3,n.default.put({imgurl:c,objtitle:s,objid:o,objurl:r,typeid:12,subtype:2});case 3:if("toLogin"!==(u=e.sent)){e.next=7;break}return this.__loginBackFuncName="collectClick",e.abrupt("return");case 7:if(this.setData({collectStatus:u}),!u){e.next=12;break}return this.selectComponent("#interactiveFixed").collectSuccess(),e.abrupt("return");case 12:case"end":return e.stop()}}),t,this)})));return function(e){return t.apply(this,arguments)}}(),300),shareClick:(0,o.default)(function(){var t=a(e().mark((function t(a){var i,n,r,o=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=this.data.bizType,n=6,[12,14].includes(i)&&(n=5),!this.data.sharePosterInfo||!this.data.sharePosterInfo.codeImg){e.next=7;break}return this.selectComponent("#interactivePoster").handlePoster(),e.abrupt("return");case 7:return e.next=9,(0,p.getWxCode)(n,this.data.objectid);case 9:r=e.sent,this.setData({"sharePosterInfo.codeImg":r},(function(){o.selectComponent("#interactivePoster").handlePoster()}));case 11:case"end":return e.stop()}}),t,this)})));return function(e){return t.apply(this,arguments)}}(),300),carClick:(0,o.default)(a(e().mark((function t(){var a,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data.detailLookItem,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:a.LINKID,seriesid:a.id,specid:a.specid}),i=this.selectComponent("#detailInquiry")){e.next=6;break}return console.error("未获取到看车组件实例"),e.abrupt("return");case 6:i.showClick(!0);case 7:case"end":return e.stop()}}),t,this)}))),300),getVideoDetail:function(){var t=this;return a(e().mark((function a(){var i,n,o,s,u,d,h,p,f,v,m,g,b,_,k,w,y,S,C,D,x,I,T,A,j,R,q,P,F;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.data,n=i.bizType,o=i.objectid,s=0,[12,14].includes(n)&&(s=4),e.prev=3,u={videotype:s,videoid:o},e.next=7,r.default.getVideoDetail({data:u});case 7:if(!(d=e.sent).returncode&&d.result){e.next=10;break}throw d;case 10:t.__apiResult=d.result,h=d.result,p=h.title,f=h.date,v=h.authorid,m=h.authorname,g=h.avatar,b=h.author,_=h.description,k=h.playcount,w=h.poster,y=h.outVideoList,S=h.pclink,C=h.pcurl,D=h.editprovincename,x=h.union_authors_list,I=d.result.relationseriesids,2237487===o&&(I=[5823]),2238403===o&&(I=[6030]),t.data.webUrl=S||C,T=(I||[]).join(","),A=(I||[])[0],j=g||!!b&&b.avatar||"https://x.autoimg.cn/space/images/head_120X120.gif",R=m||b.nickname,q=v||b.userid,P=_||"";try{P=(P=P.replace(/((&gt;){1,2}(.+?)(&lt;){1,2}|&lt;|&gt;|&quot;|&ldquo;|&rdquo;|&mdash;|\r|\n)/gi,"")).replace(/(&hellip;)/gi,"...")}catch(e){}F=l.ImageCommon.ConvartImage(w,"750x0_q100_c43_");try{wx.setNavigationBarTitle({title:"".concat(p)})}catch(e){console.error(e)}x&&x.length&&t.getFollowRelation(x,d.result),t.setData({articleTitle:p,relatedSeriesIds:T,relatedSeriesId:A,contentDesc:P,memberInfo:{memberId:q,avatar:j,nickname:R,publishtime:"".concat(c.default.handelViewCount(k),"次播放"),publishIpName:D,viewCount:c.default.handelViewCount(k),viewCountNum:k,releaseTime:f,id:d.result.id,poster:d.result.poster,title:d.result.title},videoData:{isPause:!1,cover:F,copies:y},forwardInfo:{title:"精彩视频："+p,imageUrl:F||"-1",imageUrlResult:F||t.data.forwardInfo.imageUrlResult}},(function(){t.playClick()})),e.next=33;break;case 29:e.prev=29,e.t0=e.catch(3),console.error(e.t0),t.setData({pageNetworkFailed:e.t0.returncode&&e.t0.returncode<0,pageNoData:!0});case 33:return e.prev=33,t.handleSEOData(t.__apiResult),t.handleCityDataReturn(t.__apiResult),e.finish(33);case 37:case"end":return e.stop()}}),a,null,[[3,29,33,37]])})))()},getFollowRelation:function(i,n){var o=this;return a(e().mark((function a(){var s,c,u,l,d,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=wx.getStorageSync("cachekey.userinfo"),c=i.map((function(e){return e.authorId})),e.prev=2,u={userIds:c.toString(),auth:s&&s.data?s.data.session:""},e.next=6,r.default.getUserInfos({data:u});case 6:if(!(l=e.sent).returncode&&l.result){e.next=9;break}throw l;case 9:d=l.result,i.forEach((function(e,a){d.forEach((function(n){e.authorId==n.userId&&(i[a]=t(t({},e),n))}))})),h={objectid:o.data.objectid||-1,author_id:n.author.userid||-1,user_id:s&&s.data?s.data.userid:-1,seriesid:n.seriesIds||n.seriesids||-1,sourceid:-1,coop_id:c.toString()||-1,pvid:-1},getApp().AH_STAT.Event.stat("evt","show","article_detail_cooperator_show",t({},h)),o.setData({jointList:i,jointParams:h}),e.next=19;break;case 16:e.prev=16,e.t0=e.catch(2),console.log(e.t0);case 19:case"end":return e.stop()}}),a,null,[[2,16]])})))()},handleSEOData:function(e){if(e){var t=e.id,a=e.title,i=e.description,n=e.poster,r=e.tag;try{var o={"@type":"general",uniq_id:"article_".concat(t),title:a,digest:i.substring(0,100),thumbs:[n],tags:r.split(",")};this.setData({wxScopeData:o})}catch(e){console.warn(e)}}},observeVideoShow:function(){this.__observerCard=wx.createIntersectionObserver(this),this.__observerCard.relativeToViewport({top:-80,bottom:-80}).observe(".previous__videos",(function(e){0!=e.intersectionRatio&&getApp().AH_STAT.Event.stat("evt","show","auto_mini_videodetail_history_show")}))},handleCityDataReturn:function(e){var t=this;e&&i.default.getArea().then((function(a){t.setData({cityInfo:JSON.parse(JSON.stringify(a)),bottomDataShow:!0},(function(){t.handleLikeDataReturn(),t.handlecollectStatusReturn(),t.handleSharePosterInfo(e)}))}))},handleLikeDataReturn:function(){var t=this;return a(e().mark((function a(){var i,n,r,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.data,n=i.bizType,r=i.objectid,e.next=3,(0,h.likeQueryDataByAPI)({bizId:r,bizType:n});case 3:o=e.sent,t.setData({likeData:o});case 5:case"end":return e.stop()}}),a)})))()},handlecollectStatusReturn:function(){var t=this;return a(e().mark((function a(){var i,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.data.objectid,e.next=3,n.default.selectList({objid:i,typeid:12});case 3:r=e.sent,t.setData({collectStatus:r});case 5:case"end":return e.stop()}}),a)})))()},handleSharePosterInfo:function(e){var t=e.title,a=e.description,i=e.playcount,n=this.data,r=n.memberInfo,o=r.avatar,s=r.nickname,u=n.videoData.cover;a=(a=(a=a.replace(/((&gt;){1,2}(.+?)(&lt;){1,2}|&lt;|&gt;|&quot;|&ldquo;|&rdquo;|&mdash;|\r|\n)/gi,"")).replace(/(&hellip;)/gi,"...")).substring(0,100);var d=l.ImageCommon.ConvartImage(u,"590x358_q100_c43_");this.setData({sharePosterInfo:{img:d,title:t,description:a,author:s,viewcount:c.default.handelViewCount(i),avatar:o||"https://x.autoimg.cn/space/images/head_120X120.gif",videoType:1}})},sendCommentCount:function(e){var t=e.detail;this.setData({commentCount:t})},toCommentbar:function(){this.setData({currentTab:2,showCommentList:!0})},commentClick:(0,o.default)((function(e){this.selectComponent("#commentlist").clickReply(e)}),300),loginSuccessSendReyly:function(){this.selectComponent("#commentlist").loginSuccSending()},videoFullScreenChange:function(e){var t=e.detail,a=t.fullScreen,i=t.direction;this.setData({videoFullScreen:a&&"horizontal"===i})}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/original-video/index.js'});require("detailpackage/pages/original-video/index.js");$gwx7_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_46 || [];
function gz$gwx7_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[6],[[7],[3,'memberInfo']],[3,'memberId']]],[[6],[[7],[3,'forwardInfo']],[3,'imageUrl']]])
Z([[6],[[7],[3,'memberInfo']],[3,'nickname']])
Z([3,'5'])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[6],[[7],[3,'memberInfo']],[3,'likeCount']])
Z([[6],[[7],[3,'memberInfo']],[3,'replyCount']])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([3,'bbs'])
Z([3,'interactivePoster'])
Z([[7],[3,'sharePosterInfo']])
Z([[7],[3,'objectid']])
Z([3,'fullScreenLoad'])
Z([3,'onScroll'])
Z([3,'onScrollBottom'])
Z([3,'scroll__view'])
Z([[7],[3,'intoView']])
Z([[2,'!'],[[7],[3,'pageDisableScrollY']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'navSlotShow']],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([3,'article-nav-info'])
Z([3,'center'])
Z(z[10])
Z(z[2])
Z([1,false])
Z([[7],[3,'memberInfo']])
Z([[7],[3,'pageNetworkFailed']])
Z([3,'reloadClick'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageNetworkFailed']]],[[7],[3,'pageNoData']]])
Z([3,'帖子已删除'])
Z(z[10])
Z([[10],[[7],[3,'wxScopeData']]])
Z([3,'article-page'])
Z(z[24])
Z([[7],[3,'isLightCont']])
Z([[7],[3,'lightImageUrls']])
Z(z[32])
Z([[7],[3,'lightTitle']])
Z(z[32])
Z(z[10])
Z(z[2])
Z([1,true])
Z(z[23])
Z(z[39])
Z(z[10])
Z(z[2])
Z(z[22])
Z(z[23])
Z([3,'likeClick'])
Z(z[10])
Z(z[2])
Z([[6],[[7],[3,'likeData']],[3,'count']])
Z([[6],[[7],[3,'likeData']],[3,'status']])
Z([[9],[[9],[[9],[[9],[[8],'wxParseData',[[6],[[7],[3,'article']],[3,'nodes']]],[[8],'videoInfo',[[7],[3,'videoInfo']]]],[[8],'videoFullScreen',[[7],[3,'videoFullScreen']]]],[[8],'relatedSeriesId',[[7],[3,'relatedSeriesId']]]],[[8],'cityInfo',[[7],[3,'cityInfo']]]])
Z([3,'wxParse'])
Z([[7],[3,'bottomDataShow']])
Z([3,'collectClick'])
Z(z[46])
Z([3,'shareClick'])
Z(z[10])
Z(z[2])
Z([[7],[3,'collectStatus']])
Z([[7],[3,'contentType']])
Z(z[50])
Z([[7],[3,'relatedSeriesId']])
Z([[7],[3,'relatedSeriesIds']])
Z(z[10])
Z([[7],[3,'bizType']])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([[6],[[7],[3,'cityInfo']],[3,'cityname']])
Z([3,'relevantSeries'])
Z([3,'detailInquiryInfo'])
Z(z[63])
Z(z[39])
Z(z[66])
Z([3,'102'])
Z(z[10])
Z(z[2])
Z(z[66])
Z([[7],[3,'orientSetting']])
Z([[6],[[7],[3,'cityInfo']],[3,'provinceid']])
Z([[7],[3,'articleTitle']])
Z([3,'activityOpenFloat'])
Z(z[22])
Z([[7],[3,'taskType']])
Z([3,'ad-banner'])
Z([[7],[3,'bbsid']])
Z([3,'sendCommentCount'])
Z(z[65])
Z(z[67])
Z(z[60])
Z([3,'commentlist'])
Z(z[10])
Z([3,'carClick'])
Z(z[54])
Z([3,'commentClick'])
Z([3,'toCommentbar'])
Z(z[46])
Z(z[56])
Z(z[10])
Z(z[2])
Z(z[59])
Z([[7],[3,'commentCount']])
Z(z[60])
Z([3,'interactiveFixed'])
Z(z[50])
Z(z[62])
Z([3,'topic-news'])
Z(z[53])
Z([3,'appInquiry'])
Z(z[63])
Z(z[10])
Z(z[65])
Z(z[66])
Z(z[67])
Z([3,'detailInquiry'])
Z([[7],[3,'detailLookItem']])
Z(z[68])
Z(z[39])
Z(z[63])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([1,5400])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_46=true;
var x=['./detailpackage/pages/post-detail/index.wxml','../../wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_46_1()
var oNW=e_[x[0]].i
_ai(oNW,x[1],e_,x[0],2,2)
var cOW=_v()
_(r,cOW)
if(_oz(z,0,e,s,gg)){cOW.wxVkey=1
var tSW=_mz(z,'interactive-forward',['authorName',1,'bizType',1,'cover',2,'likeCount',3,'viewCount',4],[],e,s,gg)
_(cOW,tSW)
}
var oPW=_v()
_(r,oPW)
if(_oz(z,6,e,s,gg)){oPW.wxVkey=1
var eTW=_mz(z,'interactive-poster',['bizType',7,'id',1,'sharedata',2],[],e,s,gg)
_(oPW,eTW)
}
var lQW=_v()
_(r,lQW)
if(_oz(z,10,e,s,gg)){lQW.wxVkey=1
var bUW=_n('app-full-screen')
_rz(z,bUW,'bind:load',11,e,s,gg)
_(lQW,bUW)
}
var oVW=_mz(z,'scroll-view',['bindscroll',12,'bindscrolltolower',1,'class',2,'scrollIntoView',3,'scrollY',4],[],e,s,gg)
var fYW=_mz(z,'app-navigation',['back',-1,'home',-1],[],e,s,gg)
var cZW=_v()
_(fYW,cZW)
if(_oz(z,17,e,s,gg)){cZW.wxVkey=1
var h1W=_mz(z,'view',['class',18,'slot',1],[],e,s,gg)
var o2W=_mz(z,'article-author',['nav',-1,'noExt',-1,'bizId',20,'bizType',1,'follow',2,'memberInfo',3],[],e,s,gg)
_(h1W,o2W)
_(cZW,h1W)
}
cZW.wxXCkey=1
cZW.wxXCkey=3
_(oVW,fYW)
var xWW=_v()
_(oVW,xWW)
if(_oz(z,24,e,s,gg)){xWW.wxVkey=1
var c3W=_n('app-network-failed')
_rz(z,c3W,'bind:reload',25,e,s,gg)
_(xWW,c3W)
}
var oXW=_v()
_(oVW,oXW)
if(_oz(z,26,e,s,gg)){oXW.wxVkey=1
var o4W=_n('page-nodata')
_rz(z,o4W,'text',27,e,s,gg)
_(oXW,o4W)
}
else if(_oz(z,28,e,s,gg)){oXW.wxVkey=2
var l5W=_n('wx-scope')
_rz(z,l5W,'wx:scope-data',29,e,s,gg)
var a6W=_mz(z,'view',['class',30,'hidden',1],[],e,s,gg)
var t7W=_v()
_(a6W,t7W)
if(_oz(z,32,e,s,gg)){t7W.wxVkey=1
var xAX=_n('club-banner')
_rz(z,xAX,'list',33,e,s,gg)
_(t7W,xAX)
}
var e8W=_v()
_(a6W,e8W)
if(_oz(z,34,e,s,gg)){e8W.wxVkey=1
var oBX=_v()
_(e8W,oBX)
if(_oz(z,35,e,s,gg)){oBX.wxVkey=1
}
oBX.wxXCkey=1
}
else{e8W.wxVkey=2
}
var b9W=_v()
_(a6W,b9W)
if(_oz(z,36,e,s,gg)){b9W.wxVkey=1
var fCX=_mz(z,'article-author',['bizId',37,'bizType',1,'isHorizon',2,'memberInfo',3,'showViews',4],[],e,s,gg)
_(b9W,fCX)
}
else{b9W.wxVkey=2
var cDX=_mz(z,'article-author',['bizId',42,'bizType',1,'follow',2,'memberInfo',3],[],e,s,gg)
_(b9W,cDX)
}
var hEX=_mz(z,'article-like-row',['bind:like',46,'bizId',1,'bizType',2,'likeCount',3,'likeStatus',4],[],e,s,gg)
_(a6W,hEX)
var oFX=_v()
_(a6W,oFX)
var cGX=_oz(z,52,e,s,gg)
var oHX=_gd(x[0],cGX,e_,d_)
if(oHX){
var lIX=_1z(z,51,e,s,gg) || {}
var cur_globalf=gg.f
oFX.wxXCkey=3
oHX(lIX,lIX,oFX,gg)
gg.f=cur_globalf
}
else _w(cGX,x[0],6,1942)
var o0W=_v()
_(a6W,o0W)
if(_oz(z,53,e,s,gg)){o0W.wxVkey=1
var tKX=_mz(z,'article-doc-option',['like',-1,'bind:collect',54,'bind:like',1,'bind:share',2,'bizId',3,'bizType',4,'collectStatus',5,'dataType',6,'likeStatus',7,'relatedSeriesId',8],[],e,s,gg)
_(o0W,tKX)
var aJX=_v()
_(o0W,aJX)
if(_oz(z,63,e,s,gg)){aJX.wxVkey=1
var eLX=_mz(z,'relevant-car',['bizId',64,'bizType',1,'cityid',2,'cityname',3,'id',4,'otherRelevantId',5,'seriesIds',6,'showPrivacyPopup',7],[],e,s,gg)
_(aJX,eLX)
}
var bMX=_mz(z,'resources-banner',['cityId',72,'clientType',1],[],e,s,gg)
_(o0W,bMX)
var oNX=_mz(z,'recommend-about',['setNextHide',-1,'bizId',74,'bizType',1,'cityid',2,'orientSetting',3,'provinceid',4,'title',5],[],e,s,gg)
var xOX=_mz(z,'activity-open-float',['id',80,'isFixed',1,'taskType',2],[],e,s,gg)
_(oNX,xOX)
_(o0W,oNX)
var oPX=_n('ad-wx-banner')
_rz(z,oPX,'id',83,e,s,gg)
_(o0W,oPX)
var fQX=_mz(z,'comment-list',['bbsid',84,'bind:sendCommentCount',1,'bizType',2,'cityname',3,'contentType',4,'id',5,'objectid',6],[],e,s,gg)
_(o0W,fQX)
var cRX=_mz(z,'interactive-fixed',['bind:car',91,'bind:collect',1,'bind:comment',2,'bind:commentFix',3,'bind:like',4,'bind:share',5,'bizId',6,'bizType',7,'collectStatus',8,'commentCount',9,'dataType',10,'id',11,'likeStatus',12,'relatedSeriesId',13,'theme',14],[],e,s,gg)
_(o0W,cRX)
aJX.wxXCkey=1
aJX.wxXCkey=3
}
t7W.wxXCkey=1
t7W.wxXCkey=3
e8W.wxXCkey=1
b9W.wxXCkey=1
b9W.wxXCkey=3
b9W.wxXCkey=3
o0W.wxXCkey=1
o0W.wxXCkey=3
_(l5W,a6W)
_(oXW,l5W)
}
xWW.wxXCkey=1
xWW.wxXCkey=3
oXW.wxXCkey=1
oXW.wxXCkey=3
oXW.wxXCkey=3
_(r,oVW)
var aRW=_v()
_(r,aRW)
if(_oz(z,106,e,s,gg)){aRW.wxVkey=1
var oTX=_n('app-guide-addrule')
_(aRW,oTX)
var cUX=_n('app-inquiry')
_rz(z,cUX,'id',107,e,s,gg)
_(aRW,cUX)
var hSX=_v()
_(aRW,hSX)
if(_oz(z,108,e,s,gg)){hSX.wxVkey=1
var oVX=_mz(z,'detail-inquiry',['bizId',109,'bizType',1,'cityid',2,'cityname',3,'id',4,'itemInfo',5,'otherRelevantId',6,'scrollPage',7,'seriesIds',8],[],e,s,gg)
_(hSX,oVX)
}
var lWX=_mz(z,'app-user-login',['bind:success',118,'id',1,'zIndex',2],[],e,s,gg)
_(aRW,lWX)
hSX.wxXCkey=1
hSX.wxXCkey=3
}
var aXX=_n('app-privacy-setting')
_rz(z,aXX,'id',121,e,s,gg)
_(r,aXX)
var tYX=_mz(z,'app-privacy-policy',['id',122,'zIndex',1],[],e,s,gg)
_(r,tYX)
cOW.wxXCkey=1
cOW.wxXCkey=3
oPW.wxXCkey=1
oPW.wxXCkey=3
lQW.wxXCkey=1
lQW.wxXCkey=3
aRW.wxXCkey=1
aRW.wxXCkey=3
oNW.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/post-detail/index.wxml'] = [$gwx7_XC_46, './detailpackage/pages/post-detail/index.wxml'];else __wxAppCode__['detailpackage/pages/post-detail/index.wxml'] = $gwx7_XC_46( './detailpackage/pages/post-detail/index.wxml' );
	;__wxRoute = "detailpackage/pages/post-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/post-detail/index.js";define("detailpackage/pages/post-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=_(require("../../../service/location.js")),i=_(require("../../../service/collect.js")),s=_(require("../../../requests/request.js")),c=_(require("../../../utils/debounce.js")),o=_(require("../../../service/user.js")),l=_(require("../../../utils/util.js")),u=_(require("../../../service/getSetting.js")),d=require("../../../utils/ImageCommon.js"),p=_(require("../../wxParse/html2json.js")),h=_(require("../../wxParse/wxParse.js")),f=require("../../wxParse/customTool.js"),b=require("../../../service/like.js"),g=require("../../../service/getWxCode.js"),m=_(require("../../wxParse/be-content-video")),v=require("../../../utils/emoticon-pack");function _(e){return e&&e.__esModule?e:{default:e}}var k,w,S="",x="",A=getApp().globalData.navigationBarHeight;Page({behaviors:[m.default],__loginBackFuncName:"",__apiResult:null,data:{pageNoData:!1,navSlotShow:!1,navSlotShowHeight:128,bizType:5,objectid:0,isVideoDetail:!1,articleTitle:"",memberInfo:null,relatedSeriesId:0,relatedSeriesIds:"",article:null,videoInfo:null,imageUrls:[],readEndRportData:"",forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"},wxScopeData:null,cityInfo:null,bottomDataShow:!1,likeData:null,collectStatus:null,webUrl:"",sharePosterInfo:null,intoView:"",navigationBarHeight:A,contentType:"",taskType:0,pageDisableScrollY:!1,orientSetting:!0,videoFullScreen:!1,isLightCont:!1,lightImageUrls:[],lightTitle:""},onLoad:(w=a(t().mark((function e(a){var n,i,s,c=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this._isFirst=!0,!getApp().globalCurrentPageStatus()){e.next=4;break}return getApp().globalCutOutShareAction(this),e.abrupt("return");case 4:return(a=l.default.handleParameters(a)).pvName&&(S=a.pvName),n=a.objectid||a.id,i=a.tasktype||0,this.data.objectid=parseInt(n),e.next=11,(0,u.default)();case 11:s=e.sent,this.setData({objectid:parseInt(n),taskType:i,orientSetting:1==s},(function(){c.getArticleDetail()}));try{this.data.readEndRportData=a.overobj?JSON.parse(a.overobj):""}catch(e){}getApp().AH_STAT.Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_post_pv",r(r({},a),{},{objectid:n})),a.pageShowId&&getApp().AH_STAT.Event.stat("evt","show",a.pageShowId,a),1036==getApp().globalData.scene&&getApp().AH_STAT.Event.stat("evt","show","share_clubdetail_app");case 18:case"end":return e.stop()}}),e,this)}))),function(e){return w.apply(this,arguments)}),onReady:function(){},onShow:(k=a(t().mark((function e(){var a,i,s,c,l;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data,i=a.selcity,s=a.cityInfo,!i){e.next=7;break}if(i.id!==s.cityid){e.next=4;break}return e.abrupt("return");case 4:this.setData({cityInfo:r(r({},s),{},{cityid:i.id,cityname:i.name,provinceid:i.provinceid}),selcity:""}),e.next=12;break;case 7:if(this._isFirst){e.next=12;break}return e.next=10,n.default.getArea();case 10:c=e.sent,this.prevCityId!=c.cityid&&this.setData({cityInfo:c});case 12:this._isFirst=!1,getApp().AH_STAT.pvBegin("view/club/detail/detail"),this.options.m&&(S="view/share/forum/moments"),S&&getApp().AH_STAT.pvBegin(S),this.__loginBackFuncName&&(["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)&&(l=o.default.getUser())&&l.userid&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="");case 17:case"end":return e.stop()}}),e,this)}))),function(){return k.apply(this,arguments)}),onHide:function(){this.prevCityId=this.data.cityInfo?this.data.cityInfo.cityid:0,getApp().AH_STAT.pvEnd("view/club/detail/detail"),getApp().AH_STAT.pvEnd(x),S&&getApp().AH_STAT.pvEnd(S)},onUnload:function(){getApp().AH_STAT.pvEnd("view/club/detail/detail"),getApp().AH_STAT.pvEnd(x),S&&getApp().AH_STAT.pvEnd(S),this.__observerCard&&this.__observerCard.disconnect(),this.__observerLinkA&&this.__observerLinkA.disconnect()},onShareAppMessage:function(){var e=this.data,t=e.objectid,r=e.forwardInfo,a=l.default.setQueryParam({objectid:t,sendfrom:"wechat"}),n=getApp().globalIsPc()&&r.imageUrl&&"-1"!=r.imageUrl;return getApp().globalShareAction({title:r.title?"精彩内容："+r.title:"",imageUrl:n?r.imageUrl:r.imageUrlResult,path:"/detailpackage/pages/post-detail/index".concat(a)})},onShareTimeline:function(){var e=this.data,t=e.objectid,r=e.forwardInfo,a=l.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:r.title?"精彩内容："+r.title:"",imageUrl:r.imageUrl&&-1!=r.imageUrl?r.imageUrl:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png",query:a})},onScroll:function(e){var t=this.data,r=t.navSlotShow,a=t.navSlotShowHeight,n=0;try{n=e.detail.scrollTop}catch(e){console.error(e)}n>a&&!r&&this.setData({navSlotShow:!0}),n<=a&&r&&this.setData({navSlotShow:!1})},reloadClick:function(){var e=this;this.setData({pageNetworkFailed:!1,pageNoData:!1},(function(){e.onLoad(e.options)}))},loginSuccessClick:function(){this.__loginBackFuncName&&(["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="")},likeClick:(0,c.default)(a(t().mark((function e(){var r,a,n,i;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,a=r.bizType,n=r.objectid,!(i=r.likeData).status){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,b.likeAction)({bizId:n,bizType:a});case 5:if("toLogin"!==e.sent){e.next=9;break}return this.__loginBackFuncName="likeClick",e.abrupt("return");case 9:this.setData({likeData:{status:!0,count:i.count+1}}),this.selectComponent("#interactiveFixed").likeSuccess();case 12:case"end":return e.stop()}}),e,this)}))),300),collectClick:(0,c.default)(a(t().mark((function e(){var r,a,n,s,c,o;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=this.data,a=r.webUrl,n=r.objectid,s=r.articleTitle,c=r.imageUrls,e.next=3,i.default.put({imgurl:c&&c.length?c[0]:"",objtitle:s,objid:n,objurl:a,typeid:1});case 3:if("toLogin"!==(o=e.sent)){e.next=7;break}return this.__loginBackFuncName="collectClick",e.abrupt("return");case 7:if(this.setData({collectStatus:o}),!o){e.next=12;break}return this.selectComponent("#interactiveFixed").collectSuccess(),e.abrupt("return");case 12:case"end":return e.stop()}}),e,this)}))),300),shareClick:(0,c.default)(a(t().mark((function e(){var r,a=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,g.getWxCode)(7,this.data.objectid);case 2:r=e.sent,this.setData({"sharePosterInfo.codeImg":r},(function(){a.selectComponent("#interactivePoster").handlePoster()}));case 4:case"end":return e.stop()}}),e,this)}))),300),getArticleDetail:function(){var e=this;return a(t().mark((function r(){var a,n,i,c,u,d,b,g,m,v,_,k,w,S,A,y,T,C,I,D,j,U,R,H,E,P,q,N,L,B,F,z,V;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.objectid,t.prev=1,t.next=4,s.default.getClubDetail({type:0,nocache:0,id:a});case 4:if(!(n=t.sent).returncode&&n.result){t.next=7;break}throw n;case 7:if(e.__apiResult=n.result,i=n.result,c=i.url,u=i.id,d=i.name,b=i.title,g=i.ispoll,m=i.memberId,v=i.headerImg,_=i.publishTime,k=i.pubprovincename,w=i.bbs,S=i.bbsid,A=i.replyCount,i.likeCount,y=i.tdelete,T=n.result.contentHtml,C=n.result.tispoll&&20==n.result.tispoll,S||u||T){t.next=14;break}throw e.__apiResult=null,n;case 14:if(!y||![20,21,22].includes(y)){t.next=19;break}if((I=o.default.getUser())&&I.userid&&parseInt(I.userid)===parseInt(m)){t.next=19;break}throw e.__apiResult=null,n;case 19:if(D=0,j="",U=[105228684],"c"!==w||U.includes(u)||(D=S,j="".concat(S)),x=80==g?"autowx_bbs_play_shipin_pv":"autowx_bbs_play_tiezi_pv",getApp().AH_STAT.pvBegin(x),e.data.webUrl=c,R="",H=[],!C){t.next=36;break}return t.next=31,e.getTrendCont(a);case 31:E=t.sent,H=E.imgUrls,R=(0,f.removeHtmlUnlawfulContent)(E.content,5),t.next=38;break;case 36:R=(0,f.removeHtmlUnlawfulContent)(T,5),R=e.handleEmoji(R);case 38:return t.next=40,(0,f.handleBbsLinkByKey)(R,"minibbsid");case 40:if(!(P=t.sent).bbsIds){t.next=46;break}return t.next=44,e.getTopicsList(P.bbsIds);case 44:(q=t.sent).length>0&&(R=(0,f.replaceBbsLink)(q,P));case 46:N=p.default.html2json(R,"article"),L=(0,f.handleHtml2jsonResult)(N,a,5),e.data.isVideoDetail=!L.imageUrls.length&&L.videoInfos.length>0,B=L.imageUrls,F=[],C&&(B=H.map((function(e){return e.url})),F=H);try{z=(0,f.removeHTMLTag)(R),e.data.articleDescription=z.substring(0,200)}catch(e){console.error(e)}V=C?n.result.subtitle||"":n.result.title,e.setData({bbsid:S,relatedSeriesId:D,relatedSeriesIds:j,articleTitle:n.result.title,lightTitle:V,memberInfo:{memberId:m,avatar:v,nickname:d,publishtime:_,publishIpName:k,replyCount:A,viewCount:n.result.views?l.default.handelViewCount(n.result.views):0},imageUrls:B,lightImageUrls:F,networkAwait:!1,forwardInfo:{title:b,imageUrl:B.length?B[0]:"",imageUrlResult:B.length?B[0]:e.data.forwardInfo.imageUrlResult},isLightCont:C}),h.default.wxParse("article","original",L,e,0,(function(){e.getContentVideos(L.videoInfos,B),e.addObserverReadEnd(),e.observeLinkA()})),t.next=62;break;case 58:t.prev=58,t.t0=t.catch(1),console.error(t.t0),e.setData({pageNetworkFailed:t.t0.returncode&&t.t0.returncode<0,pageNoData:!0});case 62:return t.prev=62,e.handleSEOData(e.__apiResult),e.handleCityDataReturn(e.__apiResult),t.finish(62);case 66:case"end":return t.stop()}}),r,null,[[1,58,62,66]])})))()},getContentVideos:function(){var r=arguments,n=this;return a(t().mark((function a(){var i,c,o,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=r.length>0&&void 0!==r[0]?r[0]:[],c=r.length>1&&void 0!==r[1]?r[1]:[],i.length){t.next=4;break}return t.abrupt("return");case 4:return console.log(i),t.prev=5,t.next=8,s.default.getVideoSrc({data:{vid:i.map((function(e){return e.videoid})).toString()}});case 8:if((o=t.sent).videoinfo.length){t.next=11;break}throw o;case 11:i.map((function(t){var r=t.index.split(".").map((function(e){return"nodes[".concat(e,"]")})).join("."),a="article.".concat(r,".poster"),i=o.videoinfo.filter((function(e){return e.vid===t.videoid}));if(i.length){var s=i[0].img;try{s=d.ImageCommon.ConvartImage(i[0].img,"686x386_c43_")}catch(e){}n.setData(e({},a,s))}})),c.length||("forwardInfo.imageUrl",l=o.videoinfo.map((function(e){return e.img})),n.setData(e({},"forwardInfo.imageUrl",l.length?l[0]:0))),t.next=18;break;case 15:t.prev=15,t.t0=t.catch(5),console.error(t.t0);case 18:case"end":return t.stop()}}),a,null,[[5,15]])})))()},addObserverReadEnd:function(){var e=this,t=this.data.readEndRportData;t&&(this.__observerCard=wx.createIntersectionObserver(),this.__observerCard.relativeToViewport({bottom:0}).observe("#articleEnd",(function(r){0!=r.intersectionRatio&&(getApp().AH_STAT.Event.stat("evt","click","recm_end_read_click",t),e.__observerCard.disconnect())})))},handleSEOData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;if(e){var t=e.id,r=e.title,a=this.data.imageUrls,n=a.filter((function(e,t){return t<3}));try{var i={"@type":"general",uniq_id:"article_".concat(t),title:r,digest:r,thumbs:n,tags:["论坛"]};this.setData({wxScopeData:i})}catch(e){console.warn(e)}}},handleCityDataReturn:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;t&&n.default.getArea().then((function(r){e.setData({cityInfo:JSON.parse(JSON.stringify(r)),bottomDataShow:!0},(function(){e.handlecollectStatusReturn(),e.handleLikeDataReturn(t),e.handleSharePosterInfo(t)}))}))},handleLikeDataReturn:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null,t=this.data,r=t.bizType,a=t.objectid,n=t.likeData,i=0;e?i=parseInt(e.likeCount||0):n&&(i=n.count);var s=(0,b.likeQueryStatus)({bizId:a,bizType:r});this.setData({likeData:{status:s,count:s?i+1:i}})},handlecollectStatusReturn:function(){var e=this;return a(t().mark((function r(){var a,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.objectid,t.next=3,i.default.selectList({objid:a,typeid:1});case 3:n=t.sent,e.setData({collectStatus:n});case 5:case"end":return t.stop()}}),r)})))()},handleSharePosterInfo:function(e){var r=this;return a(t().mark((function a(){var n,i,c,o,l,u,d,p,h,f,b,g,m,v;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,n=e.title,i=r.data,c=i.memberInfo,o=c.avatar,l=c.nickname,u=c.publishtime,d=i.forwardInfo.imageUrl,p=i.imageUrls,h=i.isVideoDetail,f=i.articleDescription,b=(b=f).replace(/[\r\n]/g,""),g=p.length>0&&p[0]?p:[],m=d||"-1",t.next=9,s.default.getNumberplate({_appid:"wxapp",bbsid:e.bbsid,fields:"bbsid,bbsname"});case 9:v=t.sent,r.setData({sharePosterInfo:{title:n,description:g.length>1?b:"",img:m,author:l,avatar:o||"https://x.autoimg.cn/space/images/head_120X120.gif",videoType:h?1:0,articleType:h?"":"bbs",replyCount:e.replyCount,likeCount:e.likeCount,viewcount:0,publishtime:u,bbsName:0==v.returncode&&v.result?v.result.bbsname:"",imageUrls:h?[]:g.filter((function(e,t){return t<3}))}}),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(0),console.error(t.t0);case 16:case"end":return t.stop()}}),a,null,[[0,13]])})))()},carClick:(0,c.default)(a(t().mark((function e(){var r,a;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data.detailLookItem,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:r.LINKID,seriesid:r.id,specid:r.specid}),a=this.selectComponent("#detailInquiry")){e.next=6;break}return console.error("未获取到看车组件实例"),e.abrupt("return");case 6:a.showClick(!0);case 7:case"end":return e.stop()}}),e,this)}))),300),onScrollBottom:function(e){console.log("到底啦~");var t=this.selectComponent("#commentlist");t&&t.getCommentData&&t.getCommentData()},sendCommentCount:function(e){var t=e.detail;this.setData({commentCount:t})},toCommentbar:function(){this.setData({intoView:"reply-anchor-point"})},commentClick:(0,c.default)((function(e){this.selectComponent("#commentlist").clickReply(e)}),300),loginSuccessSendReyly:function(){this.selectComponent("#commentlist").loginSuccSending()},contentFullScreenChange:function(e){var t=e.detail,r=t.fullScreen,a=t.direction;this.setData({videoFullScreen:r&&"horizontal"===a})},getTopicsList:function(e){return a(t().mark((function r(){return t().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return e=e.reduce((function(e,t){return e.includes(t)||e.push(t),e}),[]),r.abrupt("return",new Promise(function(){var r=a(t().mark((function r(a,n){var i,c,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i={data:{_appid:"wxapp",fields:"topicid,title",topicids:e.join(",")}},c=[],t.prev=2,t.next=5,s.default.getTopicByids(i);case 5:(o=t.sent)&&0===o.returncode&&o.result&&o.result.length>0&&(c=o.result),t.next=11;break;case 9:t.prev=9,t.t0=t.catch(2);case 11:a(c);case 12:case"end":return t.stop()}}),r,null,[[2,9]])})));return function(e,t){return r.apply(this,arguments)}}()));case 2:case"end":return r.stop()}}),r)})))()},wxParseTagATap:function(e){var t=e.currentTarget.dataset.src,r=t?t.match("detailpackage/pages/post-detail/index"):null;t&&r&&r.length>0&&(t.split("=")[1]&&getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_detailpage_link_click",{bbsid:this.data.objectid}));wx.navigateTo({url:t})},observeLinkA:function(){var e=this;this.__observerLinkA=wx.createIntersectionObserver(this,{thresholds:[0],observeAll:!0}),this.__observerLinkA.relativeToViewport({top:-100,bottom:-100}).observe(".wxParse-a,.wxParse-link-a",(function(t){var r=t.dataset.src;r&&0!=t.intersectionRatio&&(r.split("=")[1]&&getApp().AH_STAT.Event.stat("evt","show","auto_mini_bbs_detailpage_link_show",{bbsid:e.data.objectid}))}))},getTrendCont:function(e){var r=this;return a(t().mark((function n(){return t().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.abrupt("return",new Promise(function(){var n=a(t().mark((function a(n,i){var c,o,l,u,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return c={data:{_appid:"club",topicid:e}},t.prev=1,t.next=4,s.default.getClubCardTopic(c);case 4:o=t.sent,l=o.result.items[0].club_topiccards,u=l.filter((function(e){return 1==e.club_topiccards_ctype})).map((function(e){return{url:e.club_topiccards_url.startsWith("http://")?e.club_topiccards_url.replace(/^http:\/\//i,"https://"):e.club_topiccards_url,attr:e.club_topiccards_otherattributes}})),d="",l.filter((function(e){return 2==e.club_topiccards_ctype||6==e.club_topiccards_ctype})).map((function(e){return 6==e.club_topiccards_ctype&&(e.club_topiccards_des=e.club_topiccards_otherattributes?e.club_topiccards_otherattributes.title:""),e})).forEach((function(e){e.club_topiccards_des=e.club_topiccards_des.replace(/\r\n/g,"<br />"),e.club_topiccards_des=r.handleEmoji(e.club_topiccards_des),6==e.club_topiccards_ctype?d+='<h2 class="tz-paragraph-title">'.concat(e.club_topiccards_des,"</h2>"):d+='<div class="tz-paragraph">'.concat(e.club_topiccards_des,"</div>")})),n({imgUrls:u,content:d}),t.next=17;break;case 13:t.prev=13,t.t0=t.catch(1),console.log(111,t.t0),i("未获取到获取动态帖子");case 17:case"end":return t.stop()}}),a,null,[[1,13]])})));return function(e,t){return n.apply(this,arguments)}}()));case 1:case"end":return n.stop()}}),n)})))()},handleEmoji:function(e){return e.replace(/\[(.*?)\]/g,(function(e){var t=(0,v.processTextWithEmojis)(e),r=e;return 2==t[0].type&&(r='<img class="spic" src="'.concat(t[0].url,'" />')),r}))}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/post-detail/index.js'});require("detailpackage/pages/post-detail/index.js");$gwx7_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_47 || [];
function gz$gwx7_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'forwardInfo']]],[[6],[[7],[3,'forwardInfo']],[3,'imageUrl']]],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([[6],[[7],[3,'memberInfo']],[3,'nickname']])
Z([3,'1'])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[2,'?:'],[[6],[[7],[3,'showKeywords']],[1,0]],[[6],[[7],[3,'showKeywords']],[1,0]],[1,'']])
Z([[6],[[7],[3,'memberInfo']],[3,'viewCountNum']])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'sharePosterInfo']]])
Z([3,'article'])
Z([3,'interactivePoster'])
Z([[7],[3,'sharePosterInfo']])
Z([3,'onScroll'])
Z([3,'onScrollBottom'])
Z([3,'scroll__view'])
Z([[7],[3,'intoView']])
Z([1,true])
Z(z[14])
Z(z[14])
Z([[2,'&&'],[[7],[3,'memberInfo']],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([3,'article-nav-info'])
Z([3,'center'])
Z([[7],[3,'objectid']])
Z([1,1])
Z([[7],[3,'memberInfo']])
Z(z[14])
Z(z[14])
Z(z[14])
Z([[7],[3,'pageNetworkFailed']])
Z([3,'reloadClick'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageNetworkFailed']]],[[7],[3,'pageNoData']]])
Z([3,'文章已删除'])
Z(z[20])
Z([[10],[[7],[3,'wxScopeData']]])
Z([3,'article-page'])
Z(z[26])
Z([[7],[3,'articleImages']])
Z([[7],[3,'bottomDataShow']])
Z([[7],[3,'relatedSeriesIds']])
Z(z[20])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([[6],[[7],[3,'cityInfo']],[3,'cityname']])
Z([3,'relevantSeries'])
Z([3,'detailInquiryInfo'])
Z(z[36])
Z(z[14])
Z([[6],[[7],[3,'memberInfo']],[3,'publishtime']])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z(z[20])
Z([[7],[3,'bizType']])
Z(z[14])
Z([1,false])
Z([[6],[[7],[3,'likeData']],[3,'status']])
Z(z[38])
Z([3,'102'])
Z([3,'sendCommentCount'])
Z(z[48])
Z([3,'commentlist'])
Z(z[20])
Z([3,'carClick'])
Z([3,'collectClick'])
Z([3,'commentClick'])
Z([3,'toCommentbar'])
Z(z[45])
Z(z[46])
Z(z[20])
Z([3,'原创轻文'])
Z([[7],[3,'collectStatus']])
Z([[7],[3,'commentCount']])
Z([1,12])
Z([3,'interactiveFixed'])
Z(z[51])
Z([[7],[3,'relatedSeriesId']])
Z([3,'topic-news'])
Z(z[35])
Z([3,'appInquiry'])
Z([[2,'&&'],[[7],[3,'relatedSeriesIds']],[[7],[3,'detailLookItem']]])
Z(z[20])
Z(z[48])
Z(z[38])
Z(z[39])
Z([3,'detailInquiry'])
Z([[7],[3,'detailLookItem']])
Z(z[40])
Z(z[14])
Z(z[36])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([1,5400])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_47=true;
var x=['./detailpackage/pages/short-article/index.wxml','../../wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_47_1()
var b1X=e_[x[0]].i
_ai(b1X,x[1],e_,x[0],1,1)
var o2X=_v()
_(r,o2X)
if(_oz(z,0,e,s,gg)){o2X.wxVkey=1
var f5X=_mz(z,'interactive-forward',['authorName',1,'bizType',1,'cover',2,'labelName',3,'viewCount',4],[],e,s,gg)
_(o2X,f5X)
}
var x3X=_v()
_(r,x3X)
if(_oz(z,6,e,s,gg)){x3X.wxVkey=1
var c6X=_mz(z,'interactive-poster',['bizType',7,'id',1,'sharedata',2],[],e,s,gg)
_(x3X,c6X)
}
var h7X=_mz(z,'scroll-view',['bindscroll',10,'bindscrolltolower',1,'class',2,'scrollIntoView',3,'scrollY',4],[],e,s,gg)
var o0X=_mz(z,'app-navigation',['back',15,'home',1],[],e,s,gg)
var lAY=_v()
_(o0X,lAY)
if(_oz(z,17,e,s,gg)){lAY.wxVkey=1
var aBY=_mz(z,'view',['class',18,'slot',1],[],e,s,gg)
var tCY=_mz(z,'article-author',['bizId',20,'bizType',1,'memberInfo',2,'nav',3,'noExt',4,'shortStyle',5],[],e,s,gg)
_(aBY,tCY)
_(lAY,aBY)
}
lAY.wxXCkey=1
lAY.wxXCkey=3
_(h7X,o0X)
var o8X=_v()
_(h7X,o8X)
if(_oz(z,26,e,s,gg)){o8X.wxVkey=1
var eDY=_n('app-network-failed')
_rz(z,eDY,'bind:reload',27,e,s,gg)
_(o8X,eDY)
}
var c9X=_v()
_(h7X,c9X)
if(_oz(z,28,e,s,gg)){c9X.wxVkey=1
var bEY=_n('page-nodata')
_rz(z,bEY,'text',29,e,s,gg)
_(c9X,bEY)
}
else if(_oz(z,30,e,s,gg)){c9X.wxVkey=2
var oFY=_n('wx-scope')
_rz(z,oFY,'wx:scope-data',31,e,s,gg)
var xGY=_mz(z,'view',['class',32,'hidden',1],[],e,s,gg)
var fIY=_n('Banner')
_rz(z,fIY,'list',34,e,s,gg)
_(xGY,fIY)
var oHY=_v()
_(xGY,oHY)
if(_oz(z,35,e,s,gg)){oHY.wxVkey=1
var cJY=_v()
_(oHY,cJY)
if(_oz(z,36,e,s,gg)){cJY.wxVkey=1
var oLY=_mz(z,'relevant-car',['bizId',37,'cityid',1,'cityname',2,'id',3,'otherRelevantId',4,'seriesIds',5,'showPrivacyPopup',6],[],e,s,gg)
_(cJY,oLY)
}
var hKY=_v()
_(oHY,hKY)
if(_oz(z,44,e,s,gg)){hKY.wxVkey=1
}
var cMY=_mz(z,'article-doc-option',['like',-1,'bind:like',45,'bind:share',1,'bizId',2,'bizType',3,'flexEvenly',4,'isShowCollect',5,'likeStatus',6],[],e,s,gg)
_(oHY,cMY)
var oNY=_mz(z,'resources-banner',['cityId',52,'clientType',1],[],e,s,gg)
_(oHY,oNY)
var lOY=_n('ad-wx-banner')
_(oHY,lOY)
var aPY=_mz(z,'comment-list',['bind:sendCommentCount',54,'bizType',1,'id',2,'objectid',3],[],e,s,gg)
_(oHY,aPY)
var tQY=_mz(z,'interactive-fixed',['bind:car',58,'bind:collect',1,'bind:comment',2,'bind:commentFix',3,'bind:like',4,'bind:share',5,'bizId',6,'bizType',7,'collectStatus',8,'commentCount',9,'dataType',10,'id',11,'likeStatus',12,'relatedSeriesId',13,'theme',14],[],e,s,gg)
_(oHY,tQY)
cJY.wxXCkey=1
cJY.wxXCkey=3
hKY.wxXCkey=1
}
var eRY=_n('app-guide-addrule')
_(xGY,eRY)
oHY.wxXCkey=1
oHY.wxXCkey=3
_(oFY,xGY)
_(c9X,oFY)
}
o8X.wxXCkey=1
o8X.wxXCkey=3
c9X.wxXCkey=1
c9X.wxXCkey=3
c9X.wxXCkey=3
_(r,h7X)
var o4X=_v()
_(r,o4X)
if(_oz(z,73,e,s,gg)){o4X.wxVkey=1
var oTY=_n('app-guide-addrule')
_(o4X,oTY)
var xUY=_n('app-inquiry')
_rz(z,xUY,'id',74,e,s,gg)
_(o4X,xUY)
var bSY=_v()
_(o4X,bSY)
if(_oz(z,75,e,s,gg)){bSY.wxVkey=1
var oVY=_mz(z,'detail-inquiry',['bizId',76,'bizType',1,'cityid',2,'cityname',3,'id',4,'itemInfo',5,'otherRelevantId',6,'scrollPage',7,'seriesIds',8],[],e,s,gg)
_(bSY,oVY)
}
var fWY=_mz(z,'app-user-login',['bind:success',85,'id',1,'zIndex',2],[],e,s,gg)
_(o4X,fWY)
bSY.wxXCkey=1
bSY.wxXCkey=3
}
var cXY=_n('app-privacy-setting')
_rz(z,cXY,'id',88,e,s,gg)
_(r,cXY)
var hYY=_mz(z,'app-privacy-policy',['id',89,'zIndex',1],[],e,s,gg)
_(r,hYY)
o2X.wxXCkey=1
o2X.wxXCkey=3
x3X.wxXCkey=1
x3X.wxXCkey=3
o4X.wxXCkey=1
o4X.wxXCkey=3
b1X.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/short-article/index.wxml'] = [$gwx7_XC_47, './detailpackage/pages/short-article/index.wxml'];else __wxAppCode__['detailpackage/pages/short-article/index.wxml'] = $gwx7_XC_47( './detailpackage/pages/short-article/index.wxml' );
	;__wxRoute = "detailpackage/pages/short-article/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/short-article/index.js";define("detailpackage/pages/short-article/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=(g(require("../../utils/handleArticleParagraph.js")),g(require("../../../service/location.js"))),i=g(require("../../../service/collect.js")),n=g(require("../../../requests/request.js")),o=g(require("../../../utils/debounce.js")),s=g(require("../../../service/user.js")),c=g(require("../../../utils/util.js")),l=g(require("../../../service/getSetting.js")),u=g(require("../../../utils/dayjs.js")),d=require("../../../utils/ImageCommon.js"),p=require("../../../service/like.js"),h=require("../../../service/getWxCode.js");function g(e){return e&&e.__esModule?e:{default:e}}var m,f=getApp().globalData.navigationBarHeight;getApp().globalData.windowWidth;Page({__loginBackFuncName:"",data:{pageNetworkFailed:!1,pageNoData:!1,navSlotShow:!0,navSlotShowHeight:70,bizType:700112,objectid:0,articleText:"",articleCover:"",articleImages:[],memberInfo:null,readEndRportData:"",forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"},wxScopeData:null,bottomDataShow:!1,likeData:null,collectStatus:null,webUrl:"",sharePosterInfo:null,intoView:"",navigationBarHeight:f,orientSetting:!0,swiperHeight:"",searchAfter:"",relatedSeriesId:0,relatedSeriesIds:""},onLoad:(m=a(t().mark((function e(a){var r,i,n=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!getApp().globalCurrentPageStatus()){e.next=3;break}return getApp().globalCutOutShareAction(this),e.abrupt("return");case 3:return r=a.objectid||a.id,e.next=6,(0,l.default)();case 6:i=e.sent,this.setData({objectid:parseInt(r),orientSetting:1==i},(function(){n.getShortArticle(0)}));try{this.data.readEndRportData=a.overobj?JSON.parse(a.overobj):""}catch(e){}getApp().AH_STAT.Event.stat("evt","pv","auto_article_short_article_page_pv",a),a.pageShowId=getApp().AH_STAT.Event.stat("evt","show",a.pageShowId,a);case 11:case"end":return e.stop()}}),e,this)}))),function(e){return m.apply(this,arguments)}),onReady:function(){var e=this.data.readEndRportData;e&&getApp().AH_STAT.Event.stat("evt","click","recm_end_read_click",e)},onShow:function(){if(this.__loginBackFuncName){if(["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)){var e=s.default.getUser();e&&e.userid&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]())}this.__loginBackFuncName=""}},onHide:function(){;""},onUnload:function(){this.__observerCard&&this.__observerCard.disconnect()},onPullDownRefresh:function(){},onShareAppMessage:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,r=c.default.setQueryParam({objectid:t,sendfrom:"wechat"}),i=getApp().globalIsPc()&&a.imageUrl&&"-1"!=a.imageUrl;return getApp().globalShareAction({title:a.title,imageUrl:i?a.imageUrl:a.imageUrlResult,path:"/detailpackage/pages/short-article/index".concat(r)})},onShareTimeline:function(){var e=this.data,t=e.objectid,a=e.forwardInfo,r=c.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:a.title,imageUrl:getApp().globalIsPc()?a.imageUrl:a.imageUrlResult,query:r})},onScroll:function(e){var t=this.data,a=t.navSlotShow,r=t.navSlotShowHeight,i=0;try{i=e.detail.scrollTop}catch(e){}i>r&&!a&&this.setData({navSlotShow:!0}),i<=r&&a&&this.setData({navSlotShow:!1})},reloadClick:function(){var e=this;this.setData({pageNetworkFailed:!1,pageNoData:!1},(function(){e.onLoad(e.options)}))},loginSuccessClick:function(){this.__loginBackFuncName&&(["likeClick","collectClick","loginSuccessSendReyly"].includes(this.__loginBackFuncName)&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="")},detailImagePreview:(0,o.default)((function(e){var t=e.currentTarget.dataset.current,a=this.data.articleImages;wx.previewImage({current:d.ImageCommon.ConvartImage(t,"750x0_0_q100_"),urls:a.map((function(e){return d.ImageCommon.ConvartImage(e,"750x0_0_q100_")}))})})),likeClick:(0,o.default)(function(){var e=a(t().mark((function e(a){var r,i,n,o,s,c=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,i=r.bizType,n=r.objectid,!r.likeData.status){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,p.likeAction)({bizId:n,bizType:i});case 5:if("toLogin"!==(o=e.sent)){e.next=9;break}return this.__loginBackFuncName="likeClick",e.abrupt("return");case 9:o&&this.selectComponent("#interactiveFixed").likeSuccess(),s=setTimeout((function(){clearTimeout(s),c.handleLikeDataReturn()}),300);case 11:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),collectClick:(0,o.default)(function(){var r=a(t().mark((function a(r){var n,o,s,c,l,u,d,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return console.log(r),n=this.data,o=n.webUrl,s=n.objectid,c=n.articleTitle,l=n.articleCover,u=n.articleImages,d=u,l&&(d=[l].concat(e(d))),t.next=6,i.default.put({imgurl:d&&d.length?d[0]:"",objtitle:c,objid:s,objurl:o,typeid:5,subtype:14});case 6:if("toLogin"!==(p=t.sent)){t.next=10;break}return this.__loginBackFuncName="collectClick",t.abrupt("return");case 10:if(this.setData({collectStatus:p}),!p){t.next=15;break}return this.selectComponent("#interactiveFixed").collectSuccess(),t.abrupt("return");case 15:case"end":return t.stop()}}),a,this)})));return function(e){return r.apply(this,arguments)}}(),300),carClick:(0,o.default)(a(t().mark((function e(){var a,r;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data.detailLookItem,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:a.LINKID,seriesid:a.id,specid:a.specid}),r=this.selectComponent("#detailInquiry")){e.next=6;break}return console.error("未获取到看车组件实例"),e.abrupt("return");case 6:r.showClick(!0);case 7:case"end":return e.stop()}}),e,this)}))),300),shareClick:(0,o.default)(function(){var e=a(t().mark((function e(a){var r,i=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,h.getWxCode)(80,this.data.objectid);case 2:r=e.sent,this.setData({"sharePosterInfo.codeImg":r},(function(){i.selectComponent("#interactivePoster").handlePoster()}));case 4:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),getShortArticle:function(e){var r=this;return a(t().mark((function a(){var i,o,s,l,d,p,h,g,m,f,v,b,_,k,w,S,C,I,x,D,y,A,j,R,T,P,q,N,L;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(0===e&&(r.data.searchAfter="",r.data.articleList=[],r.data.pageEnd=!1),i=r.data,o=i.objectid,s=i.searchAfter,i.articleList,l=i.pageLoading,d=i.pageSize,p=i.pageEnd,!l&&!p){t.next=5;break}return console.log(l,p),t.abrupt("return");case 5:return r.setData({pageLoading:!0}),t.prev=6,h={data:{_appid:"app",biz_ids:o}},g={data:{_appid:"app",page_size:d,search_after:s}},t.next=11,n.default.getShortArticle(e?g:h);case 11:if(!(m=t.sent).returncode){t.next=14;break}throw m;case 14:f=m.result,v=f.search_after,b=f.items,_=b[0],k=_.biz_id,w=_.title,S=_.author_id,C=_.author_name,I=_.author_img,x=_.cms_tags,D=_.like_count,y=_.series_ids,A=_.pc_url,j=_.publish_time,R=_.cms_editor_id,T=_.ip_province_name,P=_.cms_passage_list,q=_.pv,N=_.img_url,L=y.toString(),r.setData({objectid:k,articleImages:(P||[]).filter((function(e){return e.PImage})).map((function(e){return e.PImage})),searchAfter:v,pageEnd:e&&1<d,networkAwait:!1,pageLoading:!1,memberInfo:{authorId:R,memberId:S,nickname:C,avatar:I||"https://x.autoimg.cn/news/miniprogram/touxiang2.png",publishtime:(0,u.default)(j).format("YYYY-MM-DD HH:mm"),publishIpName:T,viewcount:c.default.handelViewCount(q||0),viewCountNum:q||0},articleText:P[0].PText||"",articleTitle:w,relatedSeriesIds:L,relatedSeriesId:L?L.split(",")[0]:0,ConvartImage:I||"https://x.autoimg.cn/news/miniprogram/touxiang2.png",forwardInfo:{title:"汽车资讯："+w,imageUrl:N||"-1",imageUrlResult:N||r.data.forwardInfo.imageUrlResult},webUrl:A,tags:x,likeCount:D||"0",articleCover:N},(function(){r.handleCityDataReturn(m.result)})),t.next=24;break;case 20:t.prev=20,t.t0=t.catch(6),console.error(t.t0),0===e?r.setData({pageLoading:!1,pageNetworkFailed:t.t0.returncode&&t.t0.returncode<0,pageNoData:!0}):r.setData({pageLoading:!1,pageEnd:!0});case 24:case"end":return t.stop()}}),a,null,[[6,20]])})))()},observeParagraph:function(){var e=this;this.__observerParagrah=wx.createIntersectionObserver(),this.__observerParagrah.relativeToViewport({top:-100,bottom:-60}).observe(".article__textbox",(function(t){0!=t.intersectionRatio?e.articleParagraph.showClick(-1,t.time):e.articleParagraph.hideClick(-1,t.time)}))},addObserverReadEnd:function(){var e=this,t=this.data.readEndRportData;t&&(this.__observerCard=wx.createIntersectionObserver(),this.__observerCard.relativeToViewport({bottom:0}).observe("#articleEnd",(function(a){0!=a.intersectionRatio&&(getApp().ah_stat().Event.stat("evt","click","recm_end_read_click",t),e.__observerCard.disconnect())})))},handleSEOData:function(e){var t=e.album.tag,a=this.data,r=a.objectid,i=a.articleTitle,n=a.articleText,o=a.articleImages;try{var s={"@type":"general",uniq_id:"article_".concat(r),title:i.substring(0,100),digest:n.substring(0,100),thumbs:o,tags:t?t.split(","):[]};this.setData({wxScopeData:s})}catch(e){console.warn(e)}},handleCityDataReturn:function(e){var t=this;r.default.getArea().then((function(a){t.setData({cityInfo:JSON.parse(JSON.stringify(a)),bottomDataShow:!0},(function(){t.handleLikeDataReturn(e),t.handlecollectStatusReturn(),t.handleSharePosterInfo(e)}))}))},handleLikeDataReturn:function(){var e=this;return a(t().mark((function a(){var r,i,n,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,i=r.bizType,n=r.objectid,t.next=3,(0,p.likeQueryDataByAPI)({bizId:n,bizType:i});case 3:o=t.sent,e.setData({likeData:o});case 5:case"end":return t.stop()}}),a)})))()},handlecollectStatusReturn:function(){var e=this;return a(t().mark((function a(){var r,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.objectid,t.next=3,i.default.selectList({objid:r,typeid:5});case 3:n=t.sent,e.setData({collectStatus:n});case 5:case"end":return t.stop()}}),a)})))()},handleSharePosterInfo:function(e){var t=this.data,a=t.memberInfo,r=a.avatar,i=a.nickname,n=a.viewcount,o=t.articleTitle,s=t.articleText,c=t.articleCover,l=s.substring(0,100);this.setData({sharePosterInfo:{title:o,img:c,description:l,author:i,viewcount:n,avatar:r||"https://x.autoimg.cn/space/images/head_120X120.gif"}})},onScrollBottom:function(e){console.log("到底啦~");var t=this.selectComponent("#commentlist");t&&t.getCommentData&&t.getCommentData()},sendCommentCount:function(e){var t=e.detail;this.setData({commentCount:t})},toCommentbar:function(){this.setData({intoView:"reply-anchor-point"})},commentClick:(0,o.default)((function(e){this.selectComponent("#commentlist").clickReply(e)}),300),loginSuccessSendReyly:function(){this.selectComponent("#commentlist").loginSuccSending()}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/short-article/index.js'});require("detailpackage/pages/short-article/index.js");$gwx7_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_48 || [];
function gz$gwx7_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'animationMove']])
Z([3,'transitionend'])
Z([3,'cover-images'])
Z([3,'movingCover'])
Z([3,'cover-images__box'])
Z([[6],[[7],[3,'selectedImg']],[3,'imgSrc']])
Z([[6],[[7],[3,'selectedImg']],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_48=true;
var x=['./detailpackage/pages/switch/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_48_1()
var c1Y=_mz(z,'app-navigation',['back',0,'home',1],[],e,s,gg)
_(r,c1Y)
var o2Y=_mz(z,'view',['animation',2,'bindtransitionend',1,'class',2,'id',3],[],e,s,gg)
var l3Y=_n('view')
_rz(z,l3Y,'class',6,e,s,gg)
var a4Y=_v()
_(l3Y,a4Y)
if(_oz(z,7,e,s,gg)){a4Y.wxVkey=1
}
var t5Y=_v()
_(l3Y,t5Y)
if(_oz(z,8,e,s,gg)){t5Y.wxVkey=1
}
a4Y.wxXCkey=1
t5Y.wxXCkey=1
_(o2Y,l3Y)
_(r,o2Y)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/switch/index.wxml'] = [$gwx7_XC_48, './detailpackage/pages/switch/index.wxml'];else __wxAppCode__['detailpackage/pages/switch/index.wxml'] = $gwx7_XC_48( './detailpackage/pages/switch/index.wxml' );
	;__wxRoute = "detailpackage/pages/switch/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/switch/index.js";define("detailpackage/pages/switch/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../@babel/runtime/helpers/toConsumableArray"),a=(t=require("../../../utils/cache/cacheutil.js"))&&t.__esModule?t:{default:t},i=require("../../../pages/home/hepler/home.js");var s=[],n=[],r=[],o=[],h=wx.createAnimation({}),c=wx.createAnimation({}),d=wx.createAnimation({}),m=0;Page({data:{animationArray:[],animationMove:{},animationAdd:{},animationDel:{},imageArray:[],selectedImg:{},seatNumber:0,navigationBarHeight:getApp().globalData.navigationBarHeight,chemoNum:-1},onLoad:function(){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_mini_home_channel_edit_pv");var s=this;this.selected=-1;var n=wx.getSystemInfoSync();this.isAndroid=-1!=n.system.toLocaleLowerCase().indexOf("android"),this.showDel=!1,this.time=0,a.default.get(a.default.HOMETAB).then((function(t){var e=[];t&&t.list&&(t.list.map((function(t,a){"chemo"==t.value?(s.data.chemoNum=a,s.data.chemoData=t):e.push(t)})),s.setData({imageArray:e||[],seatNumber:e.length+1},(function(){s._addObservers(),s._getSeats()})))})).catch((function(t){var a=[];i.hometab.map((function(t,i){"chemo"==t.value?(s.data.chemoNum=i,s.data.chemoData=t):a=[].concat(e(a),[t])})),s.setData({imageArray:a||[],seatNumber:a.length+1},(function(){s._addObservers(),s._getSeats()}))})),setTimeout((function(){t.setData({listShow:!0})}),500)},onReady:function(){var t=this;wx.createIntersectionObserver().relativeTo("#movingCover").observe("#del",(function(e){0==e.intersectionRatio?t.delete=!1:t.delete=!0}))},clearTimer:function(){this.focusTimer&&(clearTimeout(this.focusTimer),this.focusTimer=0),this.step=0},transitionend:function(){var t=this;if(this.data.transitionendStatus=!0,setTimeout((function(){t.data.transitionendStatus=!1}),500),1==this.step)h.scale(1.2).opacity(1).step({duration:100}),this.setData({selectedImg:this.data.imageArray[this.selected]||{},animationMove:h.export()||"",animationArray:this.data.animationArray||[]},(function(){o[t.selected].opacity(0).step({duration:0,timingFunction:"step-end"}),t.data.animationArray[t.selected]=o[t.selected].export(),t.setData({animationArray:t.data.animationArray||[]},(function(){t.startMove=!0}))})),this.step=2;else if(3==this.step){var e=s[n[this.selected]];o[this.selected].opacity(1).translate(e[0],e[1]).step({duration:10,timingFunction:"step-end"}),this.data.animationArray[this.selected]=o[this.selected].export(),this.setData({animationArray:this.data.animationArray||[]},(function(){t.setData({selectedImg:{}})})),this.step=4}},start:function(t){if(!(++m>1||this.data.transitionendStatus)){this.data.startDisable=!0;try{if(this.time=t.timeStamp,this.disableTap)return void(this.startEvent=!1);this.disableTap=!0,this.startEvent=!0,this.delete=!1,this.selected=t.currentTarget.dataset.index,this.startX=t.changedTouches[0].pageX,this.startY=t.changedTouches[0].pageY;var e=s[n[this.selected]];this.selectedPos=e,this.step=1,h.translate(e[0],e[1]).opacity(.8).step({duration:10,timingFunction:"step-end"}),this.setData({animationMove:h.export()||""})}catch(t){}}},move:function(t){if(!(m>1)){if(this.isAndroid){var e=t.timeStamp;if(e-this.time<10)return;this.time=e}if(this.trigger=!0,this.startMove){this.showDel||(d.translateY(-50).step(),this.setData({animationDel:d.export()||""}),this.showDel=!0);var a=t.changedTouches[0].pageX,i=t.changedTouches[0].pageY,s=this.selectedPos[0]+a-this.startX,n=this.selectedPos[1]+i-this.startY;h.translate(s,n).step({timingFunction:"step-start"}),this.setData({animationMove:h.export()||""})}}},end:function(t){var e=this;m=0,setTimeout((function(){e.disableTap=!1,e.startEvent=!1}),500),this.clearTimer();try{this.startMove=!1,this.trigger=!1,this.showDel&&(d.translateY(0).step(),this.setData({animationDel:d.export()||""}),this.showDel=!1),this.step=3;var a=s[n[this.selected]];h.translate(a[0],a[1]).scale(1).opacity(0).step({duration:10}),this.setData({animationMove:h.export()||""},(function(){e.getResult()}))}catch(t){}},_moveImages:function(t,e,a){for(var i=this.data.imageArray.length,r=0;r<i;r++){var h=void 0,c=n[r];t?c>=e&&c<a&&(h=c+1,n[r]=h,o[r].translate(s[h][0],s[h][1]).step(),this.data.animationArray[r]=o[r].export()):c>e&&c<=a&&(h=c-1,n[r]=h,o[r].translate(s[h][0],s[h][1]).step(),this.data.animationArray[r]=o[r].export())}t?(n[this.selected]=e,o[this.selected].translate(s[e][0]+1,s[e][1]).step()):(n[this.selected]=a,o[this.selected].translate(s[a][0]+1,s[a][1]).step()),this.data.animationArray[this.selected]=o[this.selected].export(),this.setData({animationArray:this.data.animationArray||[]})},getResult:function(){for(var t=this.data.imageArray.length,e=[],s=0;s<t;s++){e[n[s]]=this.data.imageArray[s]}try{this.data.chemoNum>-1&&e.splice(this.data.chemoNum,0,this.data.chemoData)}catch(t){}a.default.put(a.default.HOMETAB,{v:i.hometabsVersion,list:e},-1);try{var r=getCurrentPages();r.length>1&&(r[r.length-2].data.hometapChanged=!0)}catch(t){}},_addObservers:function(){for(var t=this,e=this.data.imageArray.length,a=function(e){var a=wx.createIntersectionObserver();a.relativeTo("#movingCover").observe("#inner"+e,(function(a){if(-1!=t.selected&&a.intersectionRatio>0&&a.id!="inner"+n[t.selected]){var i=n[t.selected];e<i?t._moveImages(!0,e,i):e>i&&t._moveImages(!1,i,e)}})),r[e]=a,n[e]=e},i=0;i<e;i++)a(i)},_getSeats:function(){var t=this;wx.createSelectorQuery().selectAll(".seats").boundingClientRect((function(e){if(e&&e.length){var a=[e[0].left,e[0].top||0],i=e.length;s=[],o=[],t.data.animationArray=[];for(var n=0;n<i;n++){var r=[e[n].left-a[0],e[n].top-a[1]];if(s.push(r),n<i-1){var h=wx.createAnimation({timingFunction:"easy-out"});o[n]=h,h.translate(r[0],r[1]).step({duration:10,timingFunction:"step-end"}),t.data.animationArray[n]=h.export()}}c.translate(e[i-1].left-a[0],e[i-1].top-a[1]),9==t.data.imageArray.length?c.opacity(0).step({duration:100,timingFunction:"step-end"}):t.changeOpacity?(c.opacity(1).step({duration:100,timingFunction:"step-end"}),t.changeOpacity=!1):c.step({duration:100,timingFunction:"step-end"}),t.setData({animationArray:t.data.animationArray||[],animationAdd:c.export()||""})}})).exec()}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/switch/index.js'});require("detailpackage/pages/switch/index.js");$gwx7_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_49 || [];
function gz$gwx7_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'自驾游'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[7],[3,'articleError']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[2,'>'],[[6],[[7],[3,'sliderList']],[3,'length']],[1,0]])
Z([[7],[3,'switchShow']])
Z([[7],[3,'locationInfo']])
Z([[6],[[7],[3,'tagList']],[3,'length']])
Z([[2,'&&'],[[7],[3,'storyId']],[[7],[3,'seriesid']]])
Z([[7],[3,'storyId']])
Z([[7],[3,'seriesid']])
Z([[2,'>'],[[6],[[6],[[7],[3,'recommend']],[3,'list']],[3,'length']],[1,0]])
Z([3,'recommend-list'])
Z([[7],[3,'wxAdShow']])
Z([3,'346rpx'])
Z([3,'travel-card'])
Z([3,'710rpx'])
Z([[6],[[7],[3,'recommend']],[3,'isEnd']])
Z([3,'collectClick'])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z(z[13])
Z([3,'自驾游旅摄图文'])
Z([1,false])
Z([[7],[3,'isCollect']])
Z([[7],[3,'isLike']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'forwardInfo']],[[6],[[7],[3,'forwardInfo']],[3,'imageUrl']]],[[7],[3,'authorInfo']]],[[6],[[7],[3,'authorInfo']],[3,'userName']]])
Z([[6],[[7],[3,'authorInfo']],[3,'userName']])
Z([3,'25'])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[2,'?:'],[[6],[[7],[3,'tagList']],[1,0]],[[6],[[6],[[7],[3,'tagList']],[1,0]],[3,'topicName']],[1,'']])
Z([[6],[[7],[3,'authorInfo']],[3,'viewCountNum']])
Z([[7],[3,'shareData']])
Z([3,'article'])
Z([3,'interactivePoster'])
Z(z[36])
Z([3,'appInquiry'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_49=true;
var x=['./detailpackage/pages/travel-article/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_49_1()
var o0Y=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,o0Y)
var fAZ=_mz(z,'app-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,fAZ)
var b7Y=_v()
_(r,b7Y)
if(_oz(z,6,e,s,gg)){b7Y.wxVkey=1
}
else{b7Y.wxVkey=2
var cBZ=_n('view')
_rz(z,cBZ,'hidden',7,e,s,gg)
var hCZ=_v()
_(cBZ,hCZ)
if(_oz(z,8,e,s,gg)){hCZ.wxVkey=1
}
var oDZ=_v()
_(cBZ,oDZ)
if(_oz(z,9,e,s,gg)){oDZ.wxVkey=1
}
var cEZ=_v()
_(cBZ,cEZ)
if(_oz(z,10,e,s,gg)){cEZ.wxVkey=1
}
var oFZ=_v()
_(cBZ,oFZ)
if(_oz(z,11,e,s,gg)){oFZ.wxVkey=1
}
var lGZ=_v()
_(cBZ,lGZ)
if(_oz(z,12,e,s,gg)){lGZ.wxVkey=1
var tIZ=_mz(z,'recommend-series',['objid',13,'seriesid',1],[],e,s,gg)
_(lGZ,tIZ)
}
var aHZ=_v()
_(cBZ,aHZ)
if(_oz(z,15,e,s,gg)){aHZ.wxVkey=1
var eJZ=_n('view')
_rz(z,eJZ,'class',16,e,s,gg)
var bKZ=_v()
_(eJZ,bKZ)
if(_oz(z,17,e,s,gg)){bKZ.wxVkey=1
}
var oLZ=_mz(z,'water-flow',['columnWdith',18,'waterWidth',2],['wx-l-water-flow-item',1],e,s,gg)
_(eJZ,oLZ)
var xMZ=_n('list-loading')
_rz(z,xMZ,'isEnd',21,e,s,gg)
_(eJZ,xMZ)
bKZ.wxXCkey=1
_(aHZ,eJZ)
}
var oNZ=_mz(z,'interactive-fixed',['bind:collect',22,'bind:like',1,'bind:share',2,'bizId',3,'bizType',4,'collect',5,'collectStatus',6,'likeStatus',7],[],e,s,gg)
_(cBZ,oNZ)
hCZ.wxXCkey=1
oDZ.wxXCkey=1
cEZ.wxXCkey=1
oFZ.wxXCkey=1
lGZ.wxXCkey=1
lGZ.wxXCkey=3
aHZ.wxXCkey=1
aHZ.wxXCkey=3
_(b7Y,cBZ)
}
var fOZ=_n('activity-open-float')
_(r,fOZ)
var o8Y=_v()
_(r,o8Y)
if(_oz(z,30,e,s,gg)){o8Y.wxVkey=1
var cPZ=_mz(z,'interactive-forward',['authorName',31,'bizType',1,'cover',2,'labelName',3,'viewCount',4],[],e,s,gg)
_(o8Y,cPZ)
}
var x9Y=_v()
_(r,x9Y)
if(_oz(z,36,e,s,gg)){x9Y.wxVkey=1
var hQZ=_mz(z,'interactive-poster',['bizType',37,'id',1,'sharedata',2],[],e,s,gg)
_(x9Y,hQZ)
}
var oRZ=_n('app-inquiry')
_rz(z,oRZ,'id',40,e,s,gg)
_(r,oRZ)
var cSZ=_n('app-guide-addrule')
_(r,cSZ)
var oTZ=_n('app-privacy-setting')
_rz(z,oTZ,'id',41,e,s,gg)
_(r,oTZ)
b7Y.wxXCkey=1
b7Y.wxXCkey=3
o8Y.wxXCkey=1
o8Y.wxXCkey=3
x9Y.wxXCkey=1
x9Y.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/travel-article/index.wxml'] = [$gwx7_XC_49, './detailpackage/pages/travel-article/index.wxml'];else __wxAppCode__['detailpackage/pages/travel-article/index.wxml'] = $gwx7_XC_49( './detailpackage/pages/travel-article/index.wxml' );
	;__wxRoute = "detailpackage/pages/travel-article/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/travel-article/index.js";define("detailpackage/pages/travel-article/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../requests/request.js")),n=s(require("../../../utils/debounce.js")),o=s(require("../../../service/collect.js")),i=s(require("../../../service/user.js"));function s(e){return e&&e.__esModule?e:{default:e}}var c=getApp(),l=c.AH_STAT,u=c.globalData,d=u.openid,h=u.windowWidth,p={};function f(e,t,a){return parseInt((a||h)*t/e)}function g(e){var t=e.mediaList;return t&&t.length?t.map((function(e){return e.heightPx=f(e.width,e.height),e.styleText="height: ".concat(e.heightPx,"px"),e})):[]}function m(e){var t=e.user,a=e.viewCount,r=e.contentInfo,n=a>1e4?"".concat((a/1e4).toFixed(1),"万"):a,o=a>1e4?"".concat((a/1e4).toFixed(1),"w"):a;return{avatar:t.avatar,userName:t.userName,text:"".concat(n,"浏览/").concat(r.publishDateStr),vCountStr:o,viewCountNum:a}}function w(t){var a=t.carSeriesList,r=t.topicList;return a.forEach((function(e){e.styleName="orange",e.topicNameStr="#".concat(e.topicName,"#"),e.jumpUrl="/package/pages/topic/index?tid=".concat(e.topicId)})),r.forEach((function(e){e.styleName="blue",e.topicNameStr="#".concat(e.topicName,"#"),e.jumpUrl="/package/pages/topic/topic?tid=".concat(e.topicId)})),[].concat(e(r),e(a))}Page({data:{networkAwait:!0,networkFailed:!1,articleError:"",storyId:0,contentType:0,seriesid:3170,sliderList:[],sliderCurrent:0,sliderStyle:"",authorInfo:"",contentInfo:"",switchShow:!1,switchStatus:!1,locationInfo:"",tagList:"",shareInfo:"",recommend:{loading:!1,isEnd:!1,pageNum:1,pageSize:5,list:[]},isLike:!1,isCollect:!1,shareData:null,showPoster:!1,wxAdShow:!0,forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"}},onLoad:function(e){var t=this;getApp().globalCurrentPageStatus()?getApp().globalCutOutShareAction(this):(l.Event.stat("evt","pv","auto_mini_content_shoot_article_pv",e),this.getBaseData(e),o.default.selectList({sendFrom:"traveler",typeid:20,objid:e.storyId}).then((function(e){t.setData({isCollect:e})})))},onReload:(0,n.default)((function(){var e=this;this.setData({networkAwait:!1,networkFailed:!1,articleError:""},(function(){e.getBaseData(e.options)}))}),300),onReady:function(){},onShow:function(){var e=this;this.data.storyId&&o.default.selectList({sendFrom:"traveler",typeid:20,objid:this.data.storyId}).then((function(t){e.setData({isCollect:t})}))},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.getRecommendData()},onPageScroll:function(e){this.__scrollTop=e.scrollTop},onShareTimeline:function(){var e=this.data,t=e.storyId,a=e.shareInfo,r=a.title,n=(a.imageUrl,e.forwardInfo),o=getApp().globalIsPc()&&n.imageUrl&&"-1"!=n.imageUrl;return getApp().globalShareAction({title:r?"汽车资讯："+r:"",imageUrl:o?n.imageUrl:n.imageUrlResult,query:"storyId=".concat(t)})},onShareAppMessage:function(){var e=this.data,t=e.storyId,a=e.forwardInfo,r=getApp().globalIsPc()&&a.imageUrl&&"-1"!=a.imageUrl;return getApp().globalShareAction({title:a.title?"汽车资讯："+a.title:"",imageUrl:r?a.imageUrl:a.imageUrlResult,path:"/detailpackage/pages/travel-article/index?storyId=".concat(t)})},adLoadError:function(){this.setData({wxAdShow:!1})},isSwitchShow:function(){var e=this;wx.createSelectorQuery().select("#content-detail").boundingClientRect().exec((function(t){var a=t[0].height,r=parseInt(638*h/750);e.setData({switchShow:a>r})}))},sliderChange:function(e){var t=this.data.sliderList,a=e.detail.current;this.setData({sliderCurrent:a,sliderStyle:t[a].styleText},(function(){wx.pageScrollTo({scrollTop:0,duration:0})}))},switchChange:(0,n.default)((function(e){var t=this;this.setData({switchStatus:!this.data.switchStatus},(function(){t.data.switchStatus?t.__scrollTopOld=t.__scrollTop:wx.pageScrollTo({scrollTop:t.__scrollTopOld,duration:0})}))}),300),likeClick:(0,n.default)((function(){var e=i.default.getUser();if(e){var t=this.data,a=t.isLike,n=t.storyId;this.setData({isLike:!a},(function(){p[n]=!a,r.default.likeTravelPhoto({data:{trip_id:n,type:4,user_id:e.userid,session:e.session,source:"m",authorization:e.sessoin}}).then((function(e){}))}))}else wx.navigateTo({url:"/view/login/login"})}),300),collectClick:(0,n.default)((function(){var e=this;i.default.getUser()?this.data.isCollect||o.default.putTraveler({typeid:20,objectId:this.data.storyId}).then((function(t){e.setData({isCollect:t}),wx.showToast({title:t?"已收藏":"收藏失败",icon:t?"success":"none",duration:2e3})})):wx.navigateTo({url:"/view/login/login"})}),300),shareClick:(0,n.default)((function(){this.__shareFunc()}),300),__shareFunc:function(){var e=this;return a(t().mark((function a(){var n,o,i,s,c,l,u,d,h,p,f,g,m,w;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.showPoster){t.next=4;break}return e.selectComponent("#interactivePoster").handlePoster(),t.abrupt("return");case 4:return wx.showLoading({title:"海报生成中"}),n=e.data,o=n.storyId,i=n.authorInfo,s=i.avatar,c=i.userName,l=i.vCountStr,u=n.shareInfo,d=u.title,h=u.imageUrl,p=n.contentInfo,f=d.replace(/\s+/g,"").replace(/<\/?.+?>/g,"").replace(/[\r\n]/g,""),g=p.replace(/\s+/g,"").replace(/<\/?.+?>/g,"").replace(/[\r\n]/g,""),t.prev=8,t.next=11,r.default.GetWxQRcode({data:{type:77,objid:o,_imei:"1",_timestamp:(new Date).getTime()}});case 11:if(0!==(m=t.sent).returncode){t.next=17;break}w=m.result,e.setData({shareData:{title:f,description:g,avatar:s,author:c,viewcount:l,img:h,codeImg:w},showPoster:!0}),t.next=18;break;case 17:throw m;case 18:t.next=23;break;case 20:t.prev=20,t.t0=t.catch(8),wx.showToast({title:"海报生成失败，请稍后再试！",icon:"none"});case 23:return t.prev=23,wx.hideLoading(),t.finish(23);case 26:case"end":return t.stop()}}),a,null,[[8,20,23,26]])})))()},getBaseData:function(e){var n=this;return a(t().mark((function a(){var o,s,c,l,u,d,h,f,v,I,x,y,b;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=i.default.getUser(),t.prev=1,t.next=4,r.default.getTravelPhotoDetail({data:{userId:o&&o.userid?o.userid:0,storyId:e.storyId}});case 4:if(0!==(s=t.sent).returncode){t.next=14;break}if(c=s.result,l=c.isLike,u=c.storyId,d=c.contentInfo,h=c.contentInfo,f=h.seriesId,v=h.content,I=h.shareInfo,x=h.contentType,y=h.locationInfo,0!==x){t.next=10;break}return wx.redirectTo({url:"/detailpackage/pages/travel-video/index?storyId=".concat(u)}),t.abrupt("return");case 10:b=g(d),n.setData({isLike:l||p[u]||!1,storyId:u,shareInfo:I,sliderList:b,contentType:x,seriesid:f,sliderStyle:b.length>0?b[0].styleText:"",authorInfo:m(s.result),contentInfo:v,locationInfo:y.name,tagList:w(d),networkAwait:!1,forwardInfo:{title:I.title,imageUrl:I.imageUrl?I.imageUrl:"-1",imageUrlResult:I.imageUrl?I.imageUrl:n.data.forwardInfo.imageUrlResult}},(function(){n.getRecommendData(),setTimeout((function(){n.isSwitchShow()}),500)})),t.next=19;break;case 14:if(!([1,4,11,999].indexOf(s.returncode)>=0)){t.next=18;break}n.setData({networkAwait:!1,articleError:"内容已删除！"}),t.next=19;break;case 18:throw s;case 19:t.next=25;break;case 21:t.prev=21,t.t0=t.catch(1),console.error(t.t0),n.setData({networkAwait:!1,networkFailed:!0});case 25:case"end":return t.stop()}}),a,null,[[1,21]])})))()},getRecommendData:function(){var n=this;return a(t().mark((function a(){var o,s,c,l,u,h,p,g,v,I,x,y,b,k,S;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o=i.default.getUser(),s=n.data,c=s.storyId,l=s.contentType,u=s.recommend,h=u.loading,p=u.isEnd,g=u.pageNum,v=u.pageSize,I=u.list,!h&&!p){t.next=4;break}return t.abrupt("return");case 4:return n.setData({"recommend.loading":!0}),t.prev=5,t.next=8,r.default.getTravelPhotoRecommend({data:{deviceId:d,userId:o?o.userid:0,storyId:c,contentType:l,pageNum:g,pageSize:v}});case 8:if(!(x=t.sent).returncode&&x.result){t.next=11;break}throw x;case 11:y=x.result,b=y.currSize,k=y.list,S=(k||[]).map((function(e){var t=e.storyId,a=e.contentInfo,r=e.contentInfo,n=r.contentType,o=r.mediaList,i=r.locationInfo,s=r.shareInfo,c=f(o[0].width,o[0].height,346);return{storyId:t,contentType:n,title:s.title,authorInfo:m(e),locationInfo:i.name,coverImage:o[0].imgUrl,coverStyle:"height: ".concat(c,"rpx;"),tagList:w(a)}})),n.setData({"recommend.list":[].concat(e(I),e(S)),"recommend.pageNum":b<v?g:g+1,"recommend.isEnd":b<v,"recommend.loading":!1},(function(){wx.lin.renderWaterFlow(S,!1)})),t.next=20;break;case 16:t.prev=16,t.t0=t.catch(5),console.error(t.t0),n.setData({"recommend.loading":!1,"recommend.isEnd":!0});case 20:case"end":return t.stop()}}),a,null,[[5,16]])})))()}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/travel-article/index.js'});require("detailpackage/pages/travel-article/index.js");$gwx7_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_50 || [];
function gz$gwx7_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'forwardInfo']]],[[6],[[7],[3,'forwardInfo']],[3,'imageUrl']]],[[7],[3,'memberInfo']]])
Z([[6],[[7],[3,'memberInfo']],[3,'nickname']])
Z([[7],[3,'bizType']])
Z([[6],[[7],[3,'forwardInfo']],[3,'imageUrl']])
Z([[6],[[7],[3,'memberInfo']],[3,'viewCountNum']])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'sharePosterInfo']]])
Z([3,'article'])
Z([3,'interactivePoster'])
Z([[7],[3,'sharePosterInfo']])
Z([[7],[3,'objectid']])
Z([3,'fullScreenLoad'])
Z([1,true])
Z(z[11])
Z([[7],[3,'navTitle']])
Z([[7],[3,'pageNetworkFailed']])
Z([3,'reloadClick'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageNetworkFailed']]],[[7],[3,'pageNoData']]])
Z([3,'文章已删除'])
Z(z[9])
Z([[10],[[7],[3,'wxScopeData']]])
Z([3,'article-page'])
Z(z[14])
Z([[2,'||'],[[7],[3,'travelStartTime']],[[7],[3,'travelSpendPrice']]])
Z([3,'article__options'])
Z([[7],[3,'travelStartTime']])
Z([[7],[3,'travelSpendPrice']])
Z([[7],[3,'travelTagdictStr']])
Z(z[9])
Z(z[2])
Z([1,false])
Z([[7],[3,'memberInfo']])
Z([3,'article__contentbox'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'paragraphInfo']])
Z(z[32])
Z([[6],[[7],[3,'item']],[3,'journeyTitle']])
Z([3,'idx'])
Z([3,'ele'])
Z([[6],[[7],[3,'item']],[3,'journeyContent']])
Z(z[32])
Z([[2,'==='],[[6],[[7],[3,'ele']],[3,'type']],[1,'video']])
Z([[2,'==='],[[6],[[7],[3,'ele']],[3,'type']],[1,'img']])
Z([[6],[[7],[3,'ele']],[3,'content']])
Z([[2,'==='],[[6],[[7],[3,'ele']],[3,'type']],[1,'text']])
Z(z[32])
Z(z[33])
Z([[7],[3,'strategyParagraphEntityList']])
Z(z[32])
Z([[6],[[7],[3,'item']],[3,'title']])
Z(z[37])
Z(z[38])
Z([[6],[[7],[3,'item']],[3,'strategyDetailsContentList']])
Z(z[37])
Z([3,'i'])
Z([3,'e'])
Z(z[43])
Z(z[54])
Z([[2,'==='],[[6],[[7],[3,'e']],[3,'type']],[1,2]])
Z([[6],[[7],[3,'e']],[3,'content']])
Z([[2,'==='],[[6],[[7],[3,'e']],[3,'type']],[1,1]])
Z([[7],[3,'bottomDataShow']])
Z([3,'margin: 24rpx 0;'])
Z([[7],[3,'orientSetting']])
Z([3,'activityOpenFloat'])
Z(z[29])
Z([3,'9'])
Z([3,'collectClick'])
Z([3,'likeClick'])
Z([3,'shareClick'])
Z(z[9])
Z([[7],[3,'dataType']])
Z([[7],[3,'collectStatus']])
Z(z[2])
Z([3,'interactiveFixed'])
Z([[6],[[7],[3,'likeData']],[3,'status']])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_50=true;
var x=['./detailpackage/pages/travel-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_50_1()
var aVZ=_v()
_(r,aVZ)
if(_oz(z,0,e,s,gg)){aVZ.wxVkey=1
var x1Z=_mz(z,'interactive-forward',['authorName',1,'bizType',1,'cover',2,'viewCount',3],[],e,s,gg)
_(aVZ,x1Z)
}
var tWZ=_v()
_(r,tWZ)
if(_oz(z,5,e,s,gg)){tWZ.wxVkey=1
var o2Z=_mz(z,'interactive-poster',['bizType',6,'id',1,'sharedata',2],[],e,s,gg)
_(tWZ,o2Z)
}
var eXZ=_v()
_(r,eXZ)
if(_oz(z,9,e,s,gg)){eXZ.wxVkey=1
var f3Z=_n('app-full-screen')
_rz(z,f3Z,'bind:load',10,e,s,gg)
_(eXZ,f3Z)
}
var c4Z=_mz(z,'app-navigation',['back',11,'home',1,'title',2],[],e,s,gg)
_(r,c4Z)
var bYZ=_v()
_(r,bYZ)
if(_oz(z,14,e,s,gg)){bYZ.wxVkey=1
var h5Z=_n('app-network-failed')
_rz(z,h5Z,'bind:reload',15,e,s,gg)
_(bYZ,h5Z)
}
var oZZ=_v()
_(r,oZZ)
if(_oz(z,16,e,s,gg)){oZZ.wxVkey=1
var o6Z=_n('page-nodata')
_rz(z,o6Z,'text',17,e,s,gg)
_(oZZ,o6Z)
}
else if(_oz(z,18,e,s,gg)){oZZ.wxVkey=2
var c7Z=_n('wx-scope')
_rz(z,c7Z,'wx:scope-data',19,e,s,gg)
var o8Z=_mz(z,'view',['class',20,'hidden',1],[],e,s,gg)
var l9Z=_v()
_(o8Z,l9Z)
if(_oz(z,22,e,s,gg)){l9Z.wxVkey=1
var tA1=_n('view')
_rz(z,tA1,'class',23,e,s,gg)
var eB1=_v()
_(tA1,eB1)
if(_oz(z,24,e,s,gg)){eB1.wxVkey=1
}
var bC1=_v()
_(tA1,bC1)
if(_oz(z,25,e,s,gg)){bC1.wxVkey=1
}
var oD1=_v()
_(tA1,oD1)
if(_oz(z,26,e,s,gg)){oD1.wxVkey=1
}
eB1.wxXCkey=1
bC1.wxXCkey=1
oD1.wxXCkey=1
_(l9Z,tA1)
}
var xE1=_mz(z,'article-author',['bizId',27,'bizType',1,'follow',2,'memberInfo',3],[],e,s,gg)
_(o8Z,xE1)
var oF1=_n('view')
_rz(z,oF1,'class',31,e,s,gg)
var fG1=_v()
_(oF1,fG1)
var cH1=function(oJ1,hI1,cK1,gg){
var lM1=_v()
_(cK1,lM1)
if(_oz(z,36,oJ1,hI1,gg)){lM1.wxVkey=1
}
var aN1=_v()
_(cK1,aN1)
var tO1=function(bQ1,eP1,oR1,gg){
var oT1=_v()
_(oR1,oT1)
if(_oz(z,41,bQ1,eP1,gg)){oT1.wxVkey=1
}
var fU1=_v()
_(oR1,fU1)
if(_oz(z,42,bQ1,eP1,gg)){fU1.wxVkey=1
var hW1=_v()
_(fU1,hW1)
if(_oz(z,43,bQ1,eP1,gg)){hW1.wxVkey=1
}
hW1.wxXCkey=1
}
var cV1=_v()
_(oR1,cV1)
if(_oz(z,44,bQ1,eP1,gg)){cV1.wxVkey=1
}
oT1.wxXCkey=1
fU1.wxXCkey=1
cV1.wxXCkey=1
return oR1
}
aN1.wxXCkey=2
_2z(z,39,tO1,oJ1,hI1,gg,aN1,'ele','idx','index')
lM1.wxXCkey=1
return cK1
}
fG1.wxXCkey=2
_2z(z,34,cH1,e,s,gg,fG1,'item','index','index')
var oX1=_v()
_(oF1,oX1)
var cY1=function(l11,oZ1,a21,gg){
var e41=_v()
_(a21,e41)
if(_oz(z,49,l11,oZ1,gg)){e41.wxVkey=1
}
var b51=_v()
_(a21,b51)
var o61=function(o81,x71,f91,gg){
var hA2=_v()
_(f91,hA2)
var oB2=function(oD2,cC2,lE2,gg){
var tG2=_v()
_(lE2,tG2)
if(_oz(z,58,oD2,cC2,gg)){tG2.wxVkey=1
var bI2=_v()
_(tG2,bI2)
if(_oz(z,59,oD2,cC2,gg)){bI2.wxVkey=1
}
bI2.wxXCkey=1
}
var eH2=_v()
_(lE2,eH2)
if(_oz(z,60,oD2,cC2,gg)){eH2.wxVkey=1
}
tG2.wxXCkey=1
eH2.wxXCkey=1
return lE2
}
hA2.wxXCkey=2
_2z(z,56,oB2,o81,x71,gg,hA2,'e','i','i')
return f91
}
b51.wxXCkey=2
_2z(z,52,o61,l11,oZ1,gg,b51,'ele','idx','idx')
e41.wxXCkey=1
return a21
}
oX1.wxXCkey=2
_2z(z,47,cY1,e,s,gg,oX1,'item','index','index')
_(o8Z,oF1)
var a0Z=_v()
_(o8Z,a0Z)
if(_oz(z,61,e,s,gg)){a0Z.wxVkey=1
var oJ2=_n('view')
_rz(z,oJ2,'style',62,e,s,gg)
var xK2=_n('recommend-about')
_rz(z,xK2,'orientSetting',63,e,s,gg)
var oL2=_mz(z,'activity-open-float',['id',64,'isFixed',1,'taskType',2],[],e,s,gg)
_(xK2,oL2)
_(oJ2,xK2)
var fM2=_n('ad-wx-banner')
_(oJ2,fM2)
var cN2=_mz(z,'interactive-fixed',['bind:collect',67,'bind:like',1,'bind:share',2,'bizId',3,'bizType',4,'collectStatus',5,'dataType',6,'id',7,'likeStatus',8],[],e,s,gg)
_(oJ2,cN2)
var hO2=_n('app-guide-addrule')
_(oJ2,hO2)
var oP2=_mz(z,'app-user-login',['bind:success',76,'id',1],[],e,s,gg)
_(oJ2,oP2)
_(a0Z,oJ2)
}
l9Z.wxXCkey=1
a0Z.wxXCkey=1
a0Z.wxXCkey=3
_(c7Z,o8Z)
_(oZZ,c7Z)
}
var cQ2=_n('app-privacy-setting')
_rz(z,cQ2,'id',78,e,s,gg)
_(r,cQ2)
aVZ.wxXCkey=1
aVZ.wxXCkey=3
tWZ.wxXCkey=1
tWZ.wxXCkey=3
eXZ.wxXCkey=1
eXZ.wxXCkey=3
bYZ.wxXCkey=1
bYZ.wxXCkey=3
oZZ.wxXCkey=1
oZZ.wxXCkey=3
oZZ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/travel-detail/index.wxml'] = [$gwx7_XC_50, './detailpackage/pages/travel-detail/index.wxml'];else __wxAppCode__['detailpackage/pages/travel-detail/index.wxml'] = $gwx7_XC_50( './detailpackage/pages/travel-detail/index.wxml' );
	;__wxRoute = "detailpackage/pages/travel-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/travel-detail/index.js";define("detailpackage/pages/travel-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=g(require("../../../service/collect.js")),i=g(require("../../../requests/request.js")),o=g(require("../../../utils/debounce.js")),c=g(require("../../../utils/dayjs.js")),s=g(require("../../../service/user.js")),u=g(require("../../../utils/util.js")),l=g(require("../../../service/getSetting.js")),d=require("../../../service/handleVideoPlay.js"),p=require("../../wxParse/customTool.js"),h=require("../../../service/like.js"),f=require("../../../service/getWxCode.js");function g(e){return e&&e.__esModule?e:{default:e}}var v,m="";Page({__loginBackFuncName:"",__observerCard:"",data:{pageNetworkFailed:!1,pageNoData:!1,navTitle:"",bizType:0,dataType:"",objectid:0,articleCover:"",articleTitle:"",articleDescription:"",articleSubLefts:"",articleSubRights:"",travelStartTime:"",travelSpendPrice:"",travelTagdictStr:"",memberInfo:null,paragraphInfo:[],strategyParagraphEntityList:[],relatedSeriesId:0,relatedSeriesName:"",readEndRportData:"",forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"},bottomDataShow:!1,likeData:null,collectStatus:null,orientSetting:!0},onLoad:(v=r(a().mark((function e(t){var r,n,i,o=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!getApp().globalCurrentPageStatus()){e.next=3;break}return getApp().globalCutOutShareAction(this),e.abrupt("return");case 3:return(t=u.default.handleParameters(t)).objectid=t.objectid||t.id,r=t.objectid,n=parseInt(t.type),this.data.objectid=parseInt(r),e.next=10,(0,l.default)();case 10:i=e.sent,this.setData({navTitle:25===n?"游记":"攻略",dataType:25===n?"自驾游游记":"自驾游攻略",objectid:parseInt(r),bizType:n,orientSetting:1==i},(function(){o.getArticleDetail()}));try{this.data.readEndRportData=t.overobj?JSON.parse(t.overobj):""}catch(e){}getApp().AH_STAT.Page.init(),25===n&&getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_travel_youji_pv",t),212===n&&getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_travel_gonglue_pv",t),t.pageShowId=getApp().AH_STAT.Event.stat("evt","show",t.pageShowId,t);case 17:case"end":return e.stop()}}),e,this)}))),function(e){return v.apply(this,arguments)}),onReady:function(){},onShow:function(){if(this.__hideBack){var e=this.data,a=e.bizType,r=e.objectid;25===a&&getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_travel_youji_pv",t(t({},this.options),{},{objectid:r})),212===a&&getApp().AH_STAT.Event.stat("evt","pv","auto_mini_content_travel_gonglue_pv",t(t({},this.options),{},{objectid:r})),this.__hideBack=!1}if(this.__loginBackFuncName){if(["likeClick","collectClick"].includes(this.__loginBackFuncName)){var n=s.default.getUser();n&&n.userid&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]())}this.__loginBackFuncName=""}m||(m=25===parseInt(this.options.type)?"package2/pages/travel/index":"package2/pages/travel/strategy/index"),m&&getApp().AH_STAT.pvBegin(m)},onHide:function(){this.__hideBack=!0,m&&getApp().AH_STAT.pvEnd(m)},onUnload:function(){m&&getApp().AH_STAT.pvEnd(m),this.__observerCard&&this.__observerCard.disconnect()},onShareAppMessage:function(){var e=this.data,t=e.bizType,a=e.objectid,r=e.articleTitle,n=e.forwardInfo,i=u.default.setQueryParam({objectid:a,type:t,sendfrom:"wechat"}),o=getApp().globalIsPc()&&n.imageUrl&&"-1"!=n.imageUrl;return getApp().globalShareAction({title:r?"汽车资讯："+r:"",imageUrl:o?n.imageUrl:n.imageUrlResult,path:"/detailpackage/pages/travel-detail/index".concat(i)})},onShareTimeline:function(){var e=this.data,t=e.objectid,a=e.articleTitle,r=e.forwardInfo,n=u.default.setQueryParam({objectid:t,sendfrom:"timeline"}).replace("?","");return getApp().globalShareAction({title:a?"汽车资讯："+a:"",imageUrl:getApp().globalIsPc()?r.imageUrl:r.imageUrlResult,query:n})},onPageScroll:function(e){var t=this.data,a=t.navSlotShow,r=t.navSlotShowHeight,n=0;try{n=e.scrollTop}catch(e){}n>r&&!a&&this.setData({navSlotShow:!0}),n<=r&&a&&this.setData({navSlotShow:!1})},reloadClick:function(){var e=this;this.setData({pageNetworkFailed:!1,pageNoData:!1},(function(){e.onLoad(e.options)}))},loginSuccessClick:function(){this.__loginBackFuncName&&(["likeClick","collectClick"].includes(this.__loginBackFuncName)&&(this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this[this.__loginBackFuncName]()),this.__loginBackFuncName="")},detailImagePreview:(0,o.default)((function(e){var t=e.currentTarget.dataset.current,a=this.data,r=a.articleCover,n=a.paragraphInfo,i=a.strategyParagraphEntityList,o=[r];n.length&&n.map((function(e){e.journeyContent.map((function(e){"img"===e.type&&o.push(e.imgurl)}))})),i.length&&i.map((function(e){e.strategyDetailsContentList.map((function(e){e.content.map((function(e){2===e.type&&o.push(e.url)}))}))})),wx.previewImage({current:t,urls:o})})),playClick:(0,o.default)((function(e){this._playClick(e)})),_playClick:function(t){var n=this;return r(a().mark((function r(){var i,o,c,s,u;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=t.currentTarget.dataset,o=i.name,c=i.fidx,s=i.sidx,u="","paragraphInfo"===o&&(u="".concat(o,"[").concat(c,"].journeyContent[").concat(s,"].isPlayed")),a.next=5,(0,d.handleVideoPlay)();case 5:a.sent?(n.setData(e({},u,!0)),n.videoContext=wx.createVideoContext("videoObj")):wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(t){t.confirm&&((0,d.setPlayStatus)(),n.setData(e({},u,!0)),n.videoContext=wx.createVideoContext("videoObj"))}});case 7:case"end":return a.stop()}}),r)})))()},operationClick:(0,o.default)((function(t){var a=t.currentTarget.dataset,r=a.name,n=a.fidx,i=a.sidx,o=this.data.paragraphInfo,c=!1,s="";"paragraphInfo"===r&&(s="".concat(r,"[").concat(n,"].journeyContent[").concat(i,"].isPause"),c=o[n].journeyContent[i].isPause),c?this.videoContext.play():this.videoContext.pause(),this.setData(e({},s,!c))})),likeClick:(0,o.default)(function(){var e=r(a().mark((function e(t){var r,n,i,o;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,n=r.bizType,i=r.objectid,!(o=r.likeData).status){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,(0,h.likeAction)({bizId:i,bizType:n});case 5:if("toLogin"!==e.sent){e.next=9;break}return this.__loginBackFuncName="likeClick",e.abrupt("return");case 9:this.setData({likeData:{status:!0,count:o.count+1}}),this.selectComponent("#interactiveFixed").likeSuccess();case 12:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),collectClick:(0,o.default)(function(){var e=r(a().mark((function e(t){var r,i,o,c,s,u,l,d;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,r.webUrl,i=r.bizType,o=r.objectid,c=r.articleTitle,s=r.articleCover,u=r.articleCreateTime,l=0,212===i&&(l=4),"toLogin"!==d){e.next=6;break}return this.__loginBackFuncName="collectClick",e.abrupt("return");case 6:return e.next=8,n.default.putTraveler({typeid:l,title:c,coverUrl:s,objectId:o,createTime:u});case 8:if(d=e.sent,this.setData({collectStatus:d}),!d){e.next=14;break}return this.selectComponent("#interactiveFixed").collectSuccess(),e.abrupt("return");case 14:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),shareClick:(0,o.default)(function(){var e=r(a().mark((function e(t){var r,n,i,o=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=this.data.bizType,n=8,212===r&&(n=12),e.next=5,(0,f.getWxCode)(n,this.data.objectid);case 5:i=e.sent,this.setData({"sharePosterInfo.codeImg":i},(function(){o.selectComponent("#interactivePoster").handlePoster()}));case 7:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),300),getArticleDetail:function(){var e=this;return r(a().mark((function t(){var r,n,o,s,l,d,h,f,g,v,m,b,_,k,S,y,T,C,w,x,D,I,j,A,P,N,R,L,E,F,H,q,U,z,B,M,O,Y,V,Q,G,W,J,X,K,Z,$,ee,te;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,n=r.bizType,o=r.objectid,25!==n){t.next=21;break}return t.prev=2,t.next=5,i.default.GetTraveldetails({data:{detailsId:o}});case 5:if(!(s=t.sent).returncode&&s.result){t.next=8;break}throw s;case 8:l=s.result,d=l.PLCount,h=d.count,f=d.comment,g=d.zan,v=l.userFans,m=v.travelCountStr,b=v.fansCountStr,_=l.paragraphInfo,k=l.perCost,S=l.startTime,y=l.createTime,T=l.coverUrl,C=l.tagdict,w=l.title,x=l.userId,D=l.userPic,I=l.userName,j=[],A=0,P=_.map((function(e){return e.journeyContent=e.journeyContent.map((function(e){return j.push(e.content),e.content=e.content?(0,p.removeHtmlUnlawfulContent)(e.content):"","img"===e.type&&(e.heightPercent="".concat(e.height/e.width*100,"%")),"video"===e.type&&(A+=1,e.videoid=A,e.isPlayed=!1),e})),e})),N=j.toString(),R=(0,p.removeHTMLTag)(N),console.log(111,R),e.setData({articleTitle:w,articleCover:T,articleCreateTime:y,articleSubLefts:"".concat(h,"浏览 | ").concat(f,"评论 | ").concat(g,"赞"),articleSubRights:(0,c.default)(y).format("YYYY-MM-DD HH:mm"),travelStartTime:S?"出发日期：".concat(S):"",travelSpendPrice:k?"人均花费：".concat(k,"元"):"",travelTagdictStr:C&&C.length?"主题：".concat(C.filter((function(e,t){return t<3})).map((function(e){return e.text})).join(" ")):"",articleDescription:R.substring(0,100),originIntro:R.replace(/\&nbsp;/g,"").substring(0,100),memberInfo:{avatar:D,nickname:I,memberId:x,publishtime:"".concat(m,"游记 | ").concat(b,"粉丝"),viewCount:u.default.handelViewCount(h),viewCountNum:h},paragraphInfo:P,likeData:{status:!1,count:parseInt(g)},"forwardInfo.imageUrl":T||"-1",bottomDataShow:!0},(function(){e.handleCityDataReturn()})),t.next=21;break;case 17:t.prev=17,t.t0=t.catch(2),console.error(t.t0),e.setData({pageNetworkFailed:t.t0.returncode&&t.t0.returncode<0,pageNoData:!0});case 21:return t.abrupt("return");case 27:if(!(E=t.sent).returncode&&E.result){t.next=30;break}throw E;case 30:F=E.result,H=F.PLCount,q=H.viewNum,U=H.commentNum,z=H.likeNum,B=F.userFans,M=B.travelCountStr,O=B.fansCountStr,Y=void 0===O?0:O,V=F.strategyParagraphEntityList,Q=F.userModify,G=F.coverUrl,W=F.title,J=F.userId,X=F.userName,L=J,K=[],V[0].strategyDetailsContentList.forEach((function(e){e.content.forEach((function(e){K.push(e.content)}))})),Z=K.toString(),$=(0,p.removeHTMLTag)(Z),e.setData({articleTitle:W,articleCover:G,articleCreateTime:Q,articleSubLefts:"".concat(q,"浏览 | ").concat(U,"评论 | ").concat(z,"赞"),articleSubRights:(0,c.default)(Q).format("YYYY-MM-DD HH:mm"),articleDescription:$.substring(0,100),memberInfo:{avatar:"",nickname:X,memberId:J,viewCount:q,publishtime:"".concat(M,"游记 | ").concat(Y,"粉丝")},strategyParagraphEntityList:V,likeData:{status:!1,count:parseInt(z)},"forwardInfo.imageUrl":G||"-1",bottomDataShow:!0},(function(){e.addObserverReadEnd(),e.handleCityDataReturn()})),t.next=44;break;case 39:t.prev=39,t.t1=t.catch(24),console.error(t.t1),L=0,e.setData({pageNetworkFailed:t.t1.returncode&&t.t1.returncode<0,pageNoData:!0});case 44:if(t.prev=44,!L){t.next=60;break}return ee="",t.prev=47,t.next=50,i.default.getHeadImg({data:{userids:L}});case 50:if(!(te=t.sent).returncode&&te.result){t.next=53;break}throw te;case 53:ee=te.result&&te.result[0]?te.result[0].headImage.split("?")[0]:"",t.next=59;break;case 56:t.prev=56,t.t2=t.catch(47),console.error(t.t2);case 59:e.setData({"memberInfo.avatar":ee});case 60:return t.finish(44);case 61:case"end":return t.stop()}}),t,null,[[2,17],[24,39,44,61],[47,56]])})))()},addObserverReadEnd:function(){var e=this,t=this.data.readEndRportData;t&&(this.__observerCard=wx.createIntersectionObserver(),this.__observerCard.relativeToViewport({bottom:0}).observe("#articleEnd",(function(a){0!=a.intersectionRatio&&(getApp().AH_STAT.Event.stat("evt","click","recm_end_read_click",t),e.__observerCard.disconnect())})))},handleCityDataReturn:function(e){this.handleLikeDataReturn(),this.handlecollectStatusReturn(),this.handleSharePosterInfo()},handleLikeDataReturn:function(){var e=this.data,t=e.bizType,a=e.objectid,r=e.likeData.count,n=(0,h.likeQueryStatus)({bizId:a,bizType:t});this.setData({likeData:{status:n,count:n?r+1:r}})},handlecollectStatusReturn:function(){var e=this;return r(a().mark((function t(){var r,i,o,c,s;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,i=r.bizType,o=r.objectid,c=0,212===i&&(c=4),t.next=5,n.default.selectList({sendFrom:"traveler",objid:o,typeid:c});case 5:s=t.sent,e.setData({collectStatus:s});case 7:case"end":return t.stop()}}),t)})))()},handleSharePosterInfo:function(){var e=this.data,t=e.articleTitle,a=e.originIntro,r=e.memberInfo,n=r.avatar,i=r.nickname,o=r.viewCount,c=e.forwardInfo.imageUrl;this.setData({sharePosterInfo:{title:t,description:a,img:c,author:i,viewcount:o,avatar:n||"https://x.autoimg.cn/space/images/head_120X120.gif",imgScale:!!c&&c.indexOf("/400x300_0_autohomecar__")>=0}})}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/travel-detail/index.js'});require("detailpackage/pages/travel-detail/index.js");$gwx7_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_51 || [];
function gz$gwx7_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#000000'])
Z([3,'#ffffff'])
Z(z[0])
Z([3,'white'])
Z([3,'自驾游'])
Z(z[1])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'swiperChange'])
Z([3,'video-swiper'])
Z([[7],[3,'setSwiperCurrent']])
Z([3,'0'])
Z(z[0])
Z([[7],[3,'videoList']])
Z([3,'index'])
Z([3,'video-swiper-item'])
Z([3,'playEndClick'])
Z([3,'pauseVideo'])
Z([[7],[3,'index']])
Z([[7],[3,'isPause']])
Z([[6],[[7],[3,'item']],[3,'videoIdName']])
Z([[7],[3,'currentIndex']])
Z([[6],[[6],[[7],[3,'item']],[3,'videoInfo']],[3,'cover']])
Z([[6],[[6],[[7],[3,'item']],[3,'videoInfo']],[3,'videoUrl']])
Z([3,'videoEvent'])
Z([3,'info-box'])
Z([[7],[3,'item']])
Z([[2,'=='],[[7],[3,'currentIndex']],[[7],[3,'index']]])
Z([3,'guide-share'])
Z(z[0])
Z([3,'appInquiry'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_51=true;
var x=['./detailpackage/pages/travel-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_51_1()
var lS2=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,lS2)
var aT2=_mz(z,'app-loading',['background',6,'bind:reload',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,aT2)
var tU2=_mz(z,'swiper',['bindchange',10,'class',1,'current',2,'duration',3,'vertical',4],[],e,s,gg)
var eV2=_v()
_(tU2,eV2)
var bW2=function(xY2,oX2,oZ2,gg){
var c22=_n('swiper-item')
_rz(z,c22,'class',17,xY2,oX2,gg)
var h32=_mz(z,'video-wrap',['bind:ended',18,'bind:pause',1,'index',2,'isPause',3,'name',4,'playIndex',5,'poster',6,'src',7],[],xY2,oX2,gg)
_(c22,h32)
var o42=_mz(z,'view',['bindtap',26,'class',1],[],xY2,oX2,gg)
var c52=_mz(z,'travel-mask',['itemdata',28,'seriesShow',1],[],xY2,oX2,gg)
_(o42,c52)
_(c22,o42)
_(oZ2,c22)
return oZ2
}
eV2.wxXCkey=4
_2z(z,15,bW2,e,s,gg,eV2,'item','index','index')
_(r,tU2)
var o62=_mz(z,'app-guide-share',['id',30,'isFixed',1],[],e,s,gg)
_(r,o62)
var l72=_n('app-inquiry')
_rz(z,l72,'id',32,e,s,gg)
_(r,l72)
var a82=_n('app-guide-addrule')
_(r,a82)
var t92=_n('app-privacy-setting')
_rz(z,t92,'id',33,e,s,gg)
_(r,t92)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/travel-video/index.wxml'] = [$gwx7_XC_51, './detailpackage/pages/travel-video/index.wxml'];else __wxAppCode__['detailpackage/pages/travel-video/index.wxml'] = $gwx7_XC_51( './detailpackage/pages/travel-video/index.wxml' );
	;__wxRoute = "detailpackage/pages/travel-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/travel-video/index.js";define("detailpackage/pages/travel-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../requests/request.js")),n=s(require("../../../utils/debounce.js")),i=s(require("../../../service/collect.js")),o=s(require("../../../service/user.js"));function s(e){return e&&e.__esModule?e:{default:e}}var c=getApp(),u=c.AH_STAT,l=c.globalData,d=l.openid,p=l.windowWidth,g=l.windowHeight,h=l.navigationBarHeight;function f(e){var t=e.isLike,a=e.storyId,r=e.contentInfo,n=e.contentInfo,i=n.seriesId,o=n.shareInfo,s=n.likeCount,c=n.locationInfo;return{storyId:a,seriesId:i,shareInfo:o,storyIdStr:"video".concat(a),isLike:t||!1,likeCount:s||0,locationInfo:c.name||!1,contentInfo:r.content,authorInfo:m(e),tagTopic:y(r),videoInfo:v(r),seriesTopic:I(r),tagList:w(r),forwardInfo:{title:r.content,imageUrl:r.mediaList[0].imgUrl,imageUrlResult:r.mediaList[0].imgUrl}}}function v(e){var t,a,r,n,i=e.mediaList,o=1.1;try{o=i[0].width/i[0].height}catch(e){}return{coverImg:i[0].imgUrl,videoUrl:i[0].videoUrl,videoStyleStr:"height: ".concat((t=i[0],a=t.width,r=t.height,n=p,parseInt(n*r/a)),"px"),videoRatio:o}}function m(e){var t=e.user,a=e.viewCount,r=e.contentInfo,n=a>1e4?"".concat((a/1e4).toFixed(1),"万"):a,i=a>1e4?"".concat((a/1e4).toFixed(1),"w"):a;return{avatar:t.avatar,userName:t.userName,userNameStr:"@".concat(t.userName),text:"".concat(n,"浏览/").concat(r.publishDateStr),vCountStr:i}}function I(e){var t=e.carSeriesList;return!(!t||0===t.length)&&t[0].topicName}function y(e){var t=e.topicList;return!(!t||0===t.length)&&t[0].topicName}function w(e){var t=e.topicList;return(t=t.slice(0,3)).forEach((function(e){e.styleName="blue",e.topicNameStr="#".concat(e.topicName,"#"),e.jumpUrl="/package/pages/topic/topic?tid=".concat(e.topicId)})),t}Page({data:{networkAwait:!0,networkFailed:!1,containerStyle:"height: ".concat(g-h,"px;"),pageEnd:!1,pageNum:1,pageSize:5,videoList:[],setSwiperCurrent:0,currentIndex:0,isPause:!1},onLoad:function(e){var t=this;getApp().globalCurrentPageStatus()?getApp().globalCutOutShareAction(this):(u.Event.stat("evt","pv","auto_mini_content_shoot_littlevideo_pv",e),this.getBaseData(e),i.default.selectList({sendFrom:"traveler",typeid:20,objid:e.storyId}).then((function(e){t.setData({isCollect:e})})))},onReady:function(){},onShow:function(){var e=this;this.data.storyId&&i.default.selectList({sendFrom:"traveler",typeid:20,objid:this.data.storyId}).then((function(t){e.setData({isCollect:t})}))},onHide:function(){},onUnload:function(){},onPageScroll:function(e){this.__scrollTop=e.scrollTop},onShareTimeline:function(){var e=this.data,t=e.videoList,a=e.currentIndex,r=e.forwardInfo,n=t[a],i=n.storyId,o=n.shareInfo;return getApp().globalShareAction({title:o.title,imageUrl:r?getApp().globalIsPc()?r.imageUrl:r.imageUrlResult:o.imageUrl,query:"storyId=".concat(i)})},onShareAppMessage:function(){var e=this.data,t=e.videoList,a=e.currentIndex,r=e.forwardInfo,n=t[a],i=n.storyId,o=n.shareInfo;return getApp().globalShareAction({title:o.title,imageUrl:r?getApp().globalIsPc()?r.imageUrl:r.imageUrlResult:o.imageUrl,path:"/detailpackage/pages/travel-video/index?storyId=".concat(i)})},videoEvent:(0,n.default)((function(e){var t=this.data,a=t.playIndex,r=t.isPause;-1!==a&&(r?this.playVideo():this.pauseVideo())})),playVideo:(0,n.default)((function(){this.setData({isPause:!1})}),300),pauseVideo:(0,n.default)((function(e){this.setData({isPause:!0})}),300),swiperChange:function(e){var t=this,a=this.data.videoList,r=e.detail.current;this.setData({currentIndex:r,isPause:!1},(function(){a.length-1===r&&t.getRecommendData()}))},getBaseData:function(e){var n=this;return a(t().mark((function a(){var i,s,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=o.default.getUser(),t.prev=1,t.next=4,r.default.getTravelPhotoDetail({data:{userId:i&&i.userid?i.userid:0,storyId:e.storyId}});case 4:if(0!==(s=t.sent).returncode){t.next=11;break}c=f(s.result),wx.setNavigationBarTitle({title:"".concat(c.contentInfo,"|美女|汽车|汽车试驾|汽车评测|汽车报价|短视频|汽车之家")}),n.setData({storyId:e.storyId,videoList:[c],networkAwait:!1},(function(){n.getRecommendData()})),t.next=12;break;case 11:throw s;case 12:t.next=18;break;case 14:t.prev=14,t.t0=t.catch(1),console.log(t.t0),n.setData({networkAwait:!1,networkFailed:!0});case 18:case"end":return t.stop()}}),a,null,[[1,14]])})))()},getRecommendData:function(){var n=this;return a(t().mark((function a(){var i,s,c,u,l,p,g,h,v;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=o.default.getUser(),s=n.data,c=s.storyId,u=s.videoList,l=s.pageNum,p=s.pageSize,!s.pageEnd){t.next=4;break}return t.abrupt("return");case 4:return t.prev=4,t.next=7,r.default.getTravelPhotoRecommend({data:{deviceId:d,userId:i?i.userid:0,storyId:c,contentType:0,pageNum:l,pageSize:p}});case 7:if(!(g=t.sent).returncode&&g.result){t.next=10;break}throw g;case 10:h=g.result.list,v=(h||[]).map((function(e){return f(e)})),n.setData({videoList:[].concat(e(u),e(v)),pageNum:v.length<p?l:l+1,pageEnd:v.length<p}),t.next=19;break;case 15:t.prev=15,t.t0=t.catch(4),console.error(t.t0),n.setData({pageEnd:!0});case 19:case"end":return t.stop()}}),a,null,[[4,15]])})))()}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/travel-video/index.js'});require("detailpackage/pages/travel-video/index.js");$gwx7_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_52 || [];
function gz$gwx7_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_52=true;
var x=['./detailpackage/pages/usedCar/carDetail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_52_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/usedCar/carDetail/index.wxml'] = [$gwx7_XC_52, './detailpackage/pages/usedCar/carDetail/index.wxml'];else __wxAppCode__['detailpackage/pages/usedCar/carDetail/index.wxml'] = $gwx7_XC_52( './detailpackage/pages/usedCar/carDetail/index.wxml' );
	;__wxRoute = "detailpackage/pages/usedCar/carDetail/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/usedCar/carDetail/index.js";define("detailpackage/pages/usedCar/carDetail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=(e=require("../../../../utils/util.js"))&&e.__esModule?e:{default:e};Page({data:{},onLoad:function(e){wx.redirectTo({url:"/usedcar-package/pages/carinfo/index".concat(a.default.setQueryParam(e))})}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/usedCar/carDetail/index.js'});require("detailpackage/pages/usedCar/carDetail/index.js");$gwx7_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_53 || [];
function gz$gwx7_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'article__author article__flex-center article__flex-start'])
Z([[2,'!'],[[7],[3,'noHead']]])
Z([3,'toPageAuthor'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'nav']]],[[2,'!'],[[7],[3,'noExt']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'theme']],[1,'authors']],[[2,'!'],[[7],[3,'nav']]]],[[2,'!=='],[[6],[[7],[3,'memberInfo']],[3,'publishIpName']],[1,'未知']]],[[2,'!=='],[[6],[[7],[3,'memberInfo']],[3,'publishIpName']],[1,'地区未知']]],[[6],[[7],[3,'memberInfo']],[3,'publishIpName']]])
Z([[2,'&&'],[[7],[3,'follow']],[[7],[3,'followLoad']]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_53=true;
var x=['./detailpackage/pages/vgc/components/article-author/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_53_1()
var oB3=_n('view')
_rz(z,oB3,'class',0,e,s,gg)
var xC3=_v()
_(oB3,xC3)
if(_oz(z,1,e,s,gg)){xC3.wxVkey=1
}
var cF3=_n('view')
_rz(z,cF3,'bindtap',2,e,s,gg)
var hG3=_v()
_(cF3,hG3)
if(_oz(z,3,e,s,gg)){hG3.wxVkey=1
}
hG3.wxXCkey=1
_(oB3,cF3)
var oD3=_v()
_(oB3,oD3)
if(_oz(z,4,e,s,gg)){oD3.wxVkey=1
}
var fE3=_v()
_(oB3,fE3)
if(_oz(z,5,e,s,gg)){fE3.wxVkey=1
}
xC3.wxXCkey=1
oD3.wxXCkey=1
fE3.wxXCkey=1
_(r,oB3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/vgc/components/article-author/index.wxml'] = [$gwx7_XC_53, './detailpackage/pages/vgc/components/article-author/index.wxml'];else __wxAppCode__['detailpackage/pages/vgc/components/article-author/index.wxml'] = $gwx7_XC_53( './detailpackage/pages/vgc/components/article-author/index.wxml' );
	;__wxRoute = "detailpackage/pages/vgc/components/article-author/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/vgc/components/article-author/index.js";define("detailpackage/pages/vgc/components/article-author/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=i(require("../../../../../utils/cache/cacheutil.js")),n=i(require("../../../../../utils/debounce.js")),o=require("../../../../../service/follow.js");function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{nav:{type:Boolean,value:!1},theme:{type:String,value:""},noHead:{type:Boolean,value:!1},noExt:{type:Boolean,value:!1},follow:{type:Boolean,value:!0},hideGuide:{type:Boolean,value:!1},bizId:{type:Number,value:0},bizType:{type:Number,value:0},memberInfo:{type:Object,value:{authorId:0,memberId:0,avatar:"",nickname:"",publishtime:"",publishIpName:""},observer:function(e){e&&e.memberId&&this.data.follow&&this.handleAuthorFollowStatus(e.memberId)}}},data:{avatarDefault:"",followLoad:!1,followed:!1,toPageAuthors:!1,guideStep:0,animationData:null},pageLifetimes:{show:function(){var e=this.data,t=e.follow,a=e.memberInfo,n=e.toPageAuthors;t&&n&&a&&(console.log("刷新状态"),this.handleAuthorFollowStatus(a.memberId),this.data.toPageAuthors=!1)}},methods:{avatarError:function(){this.setData({avatarDefault:"https://x.autoimg.cn/news/miniprogram/touxiang2.png"})},toPageAuthor:(0,n.default)((function(){var e=this.data,t=e.theme,a=e.bizType,n=e.memberInfo,o=n.authorId,i=n.memberId,r=[];if(r.push("authors"===t),r.push(5===a),r.push(!i),r.push(1===a&&!o),!r.includes(!0)){var u=getCurrentPages();if("/detailpackage/pages/editor/index"!==u[u.length-1].route){var l=2;1!==a&&2!==a||(l=1),3===a&&(l=10),this.data.toPageAuthors=!0,wx.navigateTo({url:"/detailpackage/pages/editor/index?authorid=".concat(o||0,"&memberid=").concat(i,"&identitytype=").concat(l)})}}}),300),handleAuthorFollowStatus:function(a){var n=this;return t(e().mark((function t(){var i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a){e.next=2;break}return e.abrupt("return");case 2:return e.next=4,(0,o.followQueryStatus)(a);case 4:i=e.sent,n.dataset.followed=i,n.setData({followed:i,followLoad:!0}),n.guideFollowsAnimation(),n.guideOperationStepInit();case 9:case"end":return e.stop()}}),t)})))()},followClick:(0,n.default)((function(e){var t=this,a=this.data,n=a.bizId,o=a.bizType,i=a.memberInfo,r=i.authorId,u=i.memberId,l=i.identityType,s=e.currentTarget.dataset.type,c={bizId:n,bizType:o,authorId:r||0,memberId:u,identityType:l||0};if("follow"===s&&(getApp().AH_STAT.Event.stat("evt","click","auto_mini_follow_author_click",c),this.handleFollowClick(1)),"cancel"!==s);else{var d=getCurrentPages();"detailpackage/pages/editor/index"===d[d.length-1].route&&wx.showModal({title:"是否取消关注",success:function(e){e.confirm&&(getApp().AH_STAT.Event.stat("evt","click","auto_cancel_mini_cancel_author_click",c),t.handleFollowClick(2))}})}}),300),handleFollowClick:function(a){var n=this;return t(e().mark((function t(){var i,r,u,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=n.data,r=i.bizType,u=i.memberInfo.memberId,e.next=3,(0,o.followAction)(a,u,r);case 3:l=e.sent,n.setData({followed:l});case 5:case"end":return e.stop()}}),t)})))()},guideFollowsAnimation:function(){var a=this;return t(e().mark((function t(){var n,o,i,r,u,l,s,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=a.data,o=n.nav,i=n.follow,r=n.bizType,u=n.followed,l=n.hideGuide,(s=[]).push(o),s.push(!i),s.push(r<=0),s.push(l),s.push(u),!s.includes(!0)){e.next=9;break}return e.abrupt("return");case 9:(c=wx.createAnimation()).scale(1.05).step({duration:300,timingFunction:"linear"}),[1,2].map((function(e){[-5,0,5,0].map((function(e){c.rotateZ(e).step({duration:75,timingFunction:"linear"})}))})),c.scale(1).step({duration:300,timingFunction:"linear"}),a.setData({animationData:c.export()});case 14:case"end":return e.stop()}}),t)})))()},guideOperationStepInit:function(){var n=this;return t(e().mark((function t(){var o,i,r,u,l,s,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=n.data,i=o.nav,r=o.follow,u=o.bizType,l=o.hideGuide,s=o.followed,(c=[]).push(i),c.push(!r),c.push(u<=0),c.push(l),c.push(s),!c.includes(!0)){e.next=9;break}return e.abrupt("return");case 9:return e.prev=9,console.log(1),e.next=13,a.default.get(a.default.guideNewFunctionArticle);case 13:e.sent,n.guideFollowsAnimation(),e.next=22;break;case 17:e.prev=17,e.t0=e.catch(9),console.log(2),n.setData({guideStep:1}),a.default.put(a.default.guideNewFunctionArticle,1,-1);case 22:case"end":return e.stop()}}),t,null,[[9,17]])})))()},nextGuideClick:function(){this.setData({guideStep:2})},hideGuideClick:function(){this.setData({guideStep:0}),this.guideFollowsAnimation()}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/pages/vgc/components/article-author/index.js'});require("detailpackage/pages/vgc/components/article-author/index.js");$gwx7_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_54 || [];
function gz$gwx7_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideClick'])
Z([[7],[3,'show']])
Z([3,'99999'])
Z([[2,'!=='],[[7],[3,'codeTimeCount']],[1,60]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_54=true;
var x=['./detailpackage/pages/vgc/components/check-code/check-code.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_54_1()
var cI3=_mz(z,'pop-up',['bind:hide',0,'show',1,'zIndex',1],[],e,s,gg)
var oJ3=_v()
_(cI3,oJ3)
if(_oz(z,3,e,s,gg)){oJ3.wxVkey=1
}
oJ3.wxXCkey=1
_(r,cI3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/vgc/components/check-code/check-code.wxml'] = [$gwx7_XC_54, './detailpackage/pages/vgc/components/check-code/check-code.wxml'];else __wxAppCode__['detailpackage/pages/vgc/components/check-code/check-code.wxml'] = $gwx7_XC_54( './detailpackage/pages/vgc/components/check-code/check-code.wxml' );
	;__wxRoute = "detailpackage/pages/vgc/components/check-code/check-code";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/vgc/components/check-code/check-code.js";define("detailpackage/pages/vgc/components/check-code/check-code.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,n=require("../../../../../@babel/runtime/helpers/defineProperty"),i=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=c(require("../../../../../utils/debounce.js")),s=c(require("../../../../../utils/util")),a=c(require("../../../../../utils/throttle")),u=require("../../../../../utils/verify");function c(e){return e&&e.__esModule?e:{default:e}}Component({properties:{inputNum:{type:Number,value:6}},data:{_code:"",show:!1,compId:"",inputWidth:"58rpx",inputHeight:"74rpx",codeTimeCount:60,code_isFocus:!1},lifetimes:{attached:(t=o(i().mark((function e(){return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.initCode();case 1:case"end":return e.stop()}}),e,this)}))),function(){return t.apply(this,arguments)})},pageLifetimes:{show:function(){this.initCode()}},methods:{hideClick:(0,r.default)((function(){this.setData({show:!1,submitCode:""}),this.initCode()}),300),showClick:(0,r.default)((function(e,t){var n=this;this.setData({compId:t,submitPhone:e,codeTimeCount:60,submitCode:""},(function(){wx.showLoading(),n.initCode(),n.getCodeClick("onLoad")}))}),300),initCode:function(){var e=this.data.inputNum,t=Array.from({length:e},(function(e,t){return""}));this.setData({inputLength:t})},resetFocus:function(){var e=this;this.data.code_isFocus||this.setData({code_isFocus:!0},(function(){console.log("code_isFocus",e.data.code_isFocus)}))},setFocus:function(){var e=this;this.setData({code_isFocus:!1},(function(){console.log("code_isFocus",e.data.code_isFocus)}))},cinSubmitInfo:(0,a.default)((function(t){for(var r=this,s=t.currentTarget.dataset.value,a=t.detail.value,c=this.data,d=c.inputLength,h=c.submitPhone,l=a.trim(),f=l.split(""),p=0;p<6;p++)null!=f[p]?d[p]=f[p]:d[p]="";this.setData(n(n({},s,l),"inputLength",d),o(i().mark((function t(){return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(6!==l.length){t.next=21;break}if(r.data._code!==l){t.next=3;break}return t.abrupt("return");case 3:return r.data._code=l,wx.showLoading(),t.prev=5,t.next=8,(0,u.smsValidateCodeV2)(h,l);case 8:if(t.sent){t.next=13;break}return wx.hideLoading(),wx.showToast({icon:"none",title:"验证码不正确"}),t.abrupt("return");case 13:wx.hideLoading(),r.setData({show:!1,submitCode:""},(function(){e&&clearTimeout(e),e=setTimeout((function(){r.data._code=""}),200),r.initCode(),wx.hideKeyboard(),r.triggerEvent("code",r.data.compId)})),t.next=21;break;case 17:t.prev=17,t.t0=t.catch(5),wx.hideLoading(),console.error("获取验证码-error",t.t0);case 21:case"end":return t.stop()}}),t,null,[[5,17]])}))))}),200),getCodeClick:(0,r.default)(function(){var e=o(i().mark((function e(t){var n,o,r,a,c;return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.data,o=n.submitPhone,60===n.codeTimeCount){e.next=5;break}return console.log("已发送验证码，请稍等。。。"),wx.hideLoading(),e.abrupt("return");case 5:if(!(r=s.default.regExpPhone(o))){e.next=10;break}return wx.hideLoading(),wx.showToast({icon:"none",title:r}),e.abrupt("return");case 10:if("onLoad"!==t){e.next=35;break}return e.prev=11,e.next=14,new Promise((function(e){wx.getNetworkType({success:function(t){"none"===t.networkType&&e(!0),e(!1)},fail:function(){e(!1)}})}));case 14:if(a=e.sent,console.log("IsNetwork",a),!a){e.next=20;break}return wx.showToast({icon:"none",title:"当前无法访问网络"}),wx.hideLoading(),e.abrupt("return");case 20:return e.next=22,(0,u.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:o},!0);case 22:if(c=e.sent,setTimeout((function(){wx.hideLoading()}),2e3),!(c&&11===c.returncode||c&&13===c.returncode)){e.next=26;break}return e.abrupt("return");case 26:return wx.hideLoading(),this.setData({show:!0,code_isFocus:!0}),e.abrupt("return");case 31:e.prev=31,e.t0=e.catch(11),wx.hideLoading(),console.error(e.t0);case 35:(0,u.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:o},!0),this.setData({show:!0});case 37:case"end":return e.stop()}}),e,this,[[11,31]])})));return function(t){return e.apply(this,arguments)}}())}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/pages/vgc/components/check-code/check-code.js'});require("detailpackage/pages/vgc/components/check-code/check-code.js");$gwx7_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_55 || [];
function gz$gwx7_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'seriesId']]],[[7],[3,'seriesIds']]])
Z([3,'hideClick'])
Z(z[1])
Z([[7],[3,'show']])
Z([3,'inquiry__options'])
Z([3,'inquiry__option__phone'])
Z([[6],[[7],[3,'submitPhone']],[3,'length']])
Z([[2,'!'],[[7],[3,'isShowPhone']]])
Z([[7],[3,'noPhoneInitStatus']])
Z([3,'selectDealer'])
Z([3,'inquiry__tipbox'])
Z([[6],[[7],[3,'dealeridItems']],[3,'length']])
Z([3,'privacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_55=true;
var x=['./detailpackage/pages/vgc/components/detail-inquiry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_55_1()
var aL3=_v()
_(r,aL3)
if(_oz(z,0,e,s,gg)){aL3.wxVkey=1
var tM3=_mz(z,'pop-up',['bind:hide',1,'bind:move',1,'show',2],[],e,s,gg)
var eN3=_n('view')
_rz(z,eN3,'class',4,e,s,gg)
var bO3=_n('view')
_rz(z,bO3,'class',5,e,s,gg)
var oP3=_v()
_(bO3,oP3)
if(_oz(z,6,e,s,gg)){oP3.wxVkey=1
var oR3=_n('safe-icon')
_rz(z,oR3,'isEncryp',7,e,s,gg)
_(oP3,oR3)
}
var xQ3=_v()
_(bO3,xQ3)
if(_oz(z,8,e,s,gg)){xQ3.wxVkey=1
}
oP3.wxXCkey=1
oP3.wxXCkey=3
xQ3.wxXCkey=1
_(eN3,bO3)
var fS3=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var cT3=_v()
_(fS3,cT3)
if(_oz(z,11,e,s,gg)){cT3.wxVkey=1
}
cT3.wxXCkey=1
_(eN3,fS3)
_(tM3,eN3)
_(aL3,tM3)
}
var hU3=_mz(z,'privacy-policy',['id',12,'zIndex',1],[],e,s,gg)
_(r,hU3)
aL3.wxXCkey=1
aL3.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/vgc/components/detail-inquiry/index.wxml'] = [$gwx7_XC_55, './detailpackage/pages/vgc/components/detail-inquiry/index.wxml'];else __wxAppCode__['detailpackage/pages/vgc/components/detail-inquiry/index.wxml'] = $gwx7_XC_55( './detailpackage/pages/vgc/components/detail-inquiry/index.wxml' );
	;__wxRoute = "detailpackage/pages/vgc/components/detail-inquiry/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/vgc/components/detail-inquiry/index.js";define("detailpackage/pages/vgc/components/detail-inquiry/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../../@babel/runtime/helpers/typeof"),a=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=p(require("../../../../../utils/util.js")),s=p(require("../../../../../utils/cache/cacheutil.js")),r=p(require("../../../../../requests/request.js")),o=p(require("../../../../../utils/debounce.js")),c=p(require("../../../../../service/user.js")),u=p(require("../../../../../config.js")),d=require("../../../../../utils/verify"),l=p(require("../../../../../service/getWxPhone")),h=p(require("../../../../../utils/dayjs.js")),g=require("../../../../../service/getOrderCity");function p(e){return e&&e.__esModule?e:{default:e}}var f="4|118|1780|0|205750|304926",m=!1,v=!1,y=!1;function b(e){for(var t="",a=e.split(""),i=e.length,n=0;n<i;n++){var s=a[n];n>2&&n<7&&(s="*"),t+=s}return t}function k(e){wx.showToast({icon:"none",title:e})}function w(e){return getApp().globalData.imei+"||"+e+"||"+u.default.APPVERSION+"||02||6&extend="}Component({properties:{cityid:{type:Number,value:110100},cityname:{type:String,value:"北京"},bizId:{type:Number,value:0},bizType:{type:Number,value:1},seriesIds:{type:String,value:"",observer:function(e){var t=this,a=getCurrentPages();a[a.length-1].data.isDetailLookCar&&0==e&&!this.data.item?this.checkedIsShow():setTimeout((function(){0!=e||t.data.item||t.checkedIsShow()}),3e3)}},seriesInfo:{type:Object,value:null},item:{type:Object,value:null,observer:"checkedIsShow"},dealerType:{type:Number,value:1},taskId:{type:String,value:""}},data:{carPageUrl:[{key:"config",name:"参数配置",url:"/view/series/config?seriesid="},{key:"picture",name:"实拍图片",url:"/car-package/pages/pic/list/index?seriesid="},{key:"information",name:"精选资讯",url:"/car-package/pages/series/index?current=article&seriesid="},{key:"series",name:"车型列表",url:"/car-package/pages/series/index?seriesid="}],isCodeBoxShow:!1,isReadPolicyChecked:!1,isShowPhone:!1,submitName:"客户",submitPhone:"",hiddenPhone:"",submitCode:"",codeTimeCount:60,show:!1,dealeridItems:[]},lifetimes:{attached:function(){v=!1,y=!1;var e=getCurrentPages(),t=e[e.length-1];getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:t.data.staArgv?t.data.staArgv.eid:f,seriesid:this.data.seriesIds}),console.log("debug:attached",v)},detached:function(){v=!0,y=!1,console.log("debug:detached",v)}},pageLifetimes:{show:function(){var e=this,n=getCurrentPages(),s=n[n.length-1],r=s.data,o=r.selcity,c=r.selectDealerIds,u=r.selectDealerType,d=this.data.cityid;if(o){if(o.id===d)return void this.getOrderCityFn();this.setData({cityid:o.id,cityname:o.name},i(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s.data.selcity="",t.next=3,e.getDealers();case 3:case"end":return t.stop()}}),t)}))))}"detailInquiry"==u&&c&&"object"===t(c)&&c.length>0&&(this.setData({dealeridItems:c}),s.data.selectDealerIds=[])}},methods:{showClick:function(e){var t=this,n=this.data,s=(n.seriesIds,n.item);console.log("this.data.item",this.data.item),this.setData({show:!0},i(a().mark((function e(){var i,n;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(v=!0,y=!0,i=getCurrentPages(),n=i[i.length-1],!s||!s.seriesId){e.next=11;break}return console.log("getDefaultBaseData-----"),t.setData({linkid:n.data.staArgv?n.data.staArgv.eid:f}),e.next=9,t.getDefaultBaseData();case 9:return e.next=11,t.getSwitchDefaultStatus();case 11:case"end":return e.stop()}}),e)}))))},hideClick:function(e){this.setData({show:!1})},checkedIsShow:function(){var e=this,t=(0,h.default)((0,h.default)().format("YYYY-MM-DD")).unix(),a=wx.getStorageSync("detailInquiryPopTime");if(console.log("inquiryPopTime",a),!a||a.temptime!==t)try{var i=setTimeout((function(){console.log("debug:__isManualShow",v),console.log("debug:__isManual",y),v?clearTimeout(i):(y&&v||(console.log("-------1------"),e.showClick(),e.data.show&&setTimeout((function(){wx.setStorageSync("detailInquiryPopTime",{number:1,temptime:t})}),2e3)),e.autoHidePop())}),5e3);return}catch(e){console.error(e)}if(a.temptime===t&&a.number<3)try{var n=setTimeout((function(){console.log("debug:__isManualShow",v),console.log("debug:__isManual",y),v?clearTimeout(n):(y&&v||(console.log("-------2------"),e.showClick(),e.data.show&&setTimeout((function(){wx.setStorageSync("detailInquiryPopTime",{number:a.number+1,temptime:t})}),2e3)),e.autoHidePop())}),5e3)}catch(e){console.error(e)}},autoHidePop:function(){var e=this;setTimeout((function(){console.log("自动隐藏弹窗:autoHidePop"),console.log("autoHidePop:__isClick",m),m||e.hideClick()}),5e3)},sweetClick:function(){var e="".concat(n.default.setQueryParam({linkid:this.data.linkid,keyid:120})),t="https://quickapp-h5.autohome.com.cn/final-price".concat(e);wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(t))}),this.hideClick()},getDefaultBaseData:function(){var e=arguments,t=this;return i(a().mark((function n(){var r,o;return a().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return e.length>0&&void 0!==e[0]&&e[0],console.log("getDefaultBaseData"),n.prev=2,n.next=5,s.default.get(s.default.InquPhone);case 5:r=n.sent,console.log("InquPhone",r),t.data.submitPhone=r,t.setData({submitPhone:r,hiddenPhone:b(r),isShowPhone:!1,noPhoneInitStatus:!1}),n.next=25;break;case 11:return n.prev=11,n.t0=n.catch(2),n.prev=13,n.next=16,s.default.get(s.default.USERPHONE);case 16:o=n.sent,console.log("USERPHONE",o),t.data.submitPhone=o,t.setData({submitPhone:o,hiddenPhone:b(o),isShowPhone:!1,noPhoneInitStatus:!1}),n.next=25;break;case 22:n.prev=22,n.t1=n.catch(13),t.setData({isShowPhone:!0,noPhoneInitStatus:!0,submitPhone:""});case 25:t.data.cityid?t.setData({cityid:t.data.cityid,cityname:t.data.cityname},(function(){t.getOrderCityFn()})):Location.getArea().then(function(){var e=i(a().mark((function e(i){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.setData({cityid:i.cityid,cityname:i.cityname},(function(){t.getOrderCityFn()}));case 1:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}());case 26:case"end":return n.stop()}}),n,null,[[2,11],[13,22]])})))()},cinSubmitInfo:function(t){var a=this,i=t.currentTarget.dataset.value,n=t.detail.value;console.log("debug:输入框输入"),m=!0;var s=n.trim();this.setData(e({},i,s)),"submitPhone"===i&&((0,d.clearCountDown)(this),this.setData({hiddenPhone:b(n.trim())},(function(){11===s.length&&a.getOrderCityFn()})))},focusClick:function(e){var t=e.currentTarget.dataset.value;console.log("debug:输入框获取焦点"),m=!0,"submitPhone"!==t||this.data.isShowPhone||this.setData({isShowPhone:!0})},blurClick:function(e){var t=e.currentTarget.dataset.value,a=e.detail.value;"submitPhone"===t&&11===a.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1})},clearSubmitInfo:function(t){var a=t.currentTarget.dataset.value;console.log("debug:清空输入框"),m=!0,this.setData(e({},a,"")),"submitPhone"===a&&((0,d.clearCountDown)(this),this.setData({hiddenPhone:"",isShowPhone:!0}))},getSwitchDefaultStatus:function(){var e=this;return i(a().mark((function t(){var i,n,s;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isReadPolicyChecked){t.next=3;break}return console.log("默认已勾选了, 减少请求次数"),t.abrupt("return");case 3:return i=e.data.item,n=0,i&&i.seriesId&&(n=i.seriesId),t.prev=6,t.next=9,(0,d.getPrivacyConfig)(n||0);case 9:s=t.sent,e.setData({isReadPolicyChecked:s}),t.next=15;break;case 13:t.prev=13,t.t0=t.catch(6);case 15:case"end":return t.stop()}}),t,null,[[6,13]])})))()},selectCity:(0,o.default)((function(){m=!0,wx.navigateTo({url:"/view/city/index"})}),200),yinsiTap:(0,o.default)((function(){m=!0,console.log("debug:个人隐私"),wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://zt.autohome.com.cn/ics/static/license/clue-protect.html?cache_ttl=600"))})})),shengmingTap:(0,o.default)((function(){m=!0,console.log("debug:保护声明"),wx.navigateTo({url:"/view/series/inquiry/protection-statement"})})),checkSwitchTap:(0,o.default)((function(){m=!0,console.log("debug:切换是否同意"),this.setData({isReadPolicyChecked:!this.data.isReadPolicyChecked})})),isNeedCheckPhone:function(){var e=arguments,t=this;return i(a().mark((function i(){var n,s,r,o,u,l,h,g,p,f;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return n=e.length>0&&void 0!==e[0]&&e[0],s=t.data,r=s.item,o=r.seriesId,u=r.specId,l=s.cityid,h=s.submitName,g=s.submitPhone,p=!0,f=!0,a.prev=4,a.next=7,(0,d.smsIcsCode)({source:"smallapp",memberId:c.default.getUser()?c.default.getUser().userid:0,seriesList:"".concat(o),specList:"".concat(u),userName:h,phone:g,cid:l});case 7:f=a.sent,n&&!f&&t.submitClick({detail:{checkIcsEnd:!0}}),p=f,a.next=15;break;case 12:a.prev=12,a.t0=a.catch(4),console.error("校验",a.t0);case 15:return a.abrupt("return",p);case 16:case"end":return a.stop()}}),i,null,[[4,12]])})))()},onPage:function(e){var t=e.currentTarget.dataset.item;m=!0,console.log("debug:跳转页面"),getApp().AH_STAT.Event.stat("evt","click","series_page_enter_click",{key:t.key}),wx.navigateTo({url:t.url+this.data.item.seriesId})},getPhoneNumberClick:function(e){m=!0,console.log("debug:getPhoneNumberClick"),e.detail.iv&&this.getPhoneNumberAsync(e)},getPhoneNumberAsync:function(e){var t=this;return i(a().mark((function n(){var s;return a().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.prev=0,n.next=3,l.default.getMobileNumber({data:{iv:e.detail.iv,encryptedData:e.detail.encryptedData}});case 3:s=n.sent,t.setData({submitPhone:s,hiddenPhone:b(s),isShowPhone:!1,noPhoneInitStatus:!1},i(a().mark((function e(){var i;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getOrderCityFn();case 2:return e.next=4,t.isNeedCheckPhone();case 4:if(!e.sent){e.next=10;break}throw i=getCurrentPages(),i[i.length-1].selectComponent("#getCodeId").showClick(s,"detailInquiry"),"需要校验手机号";case 10:t.submitClick({detail:{checkIcsEnd:!0}});case 11:case"end":return e.stop()}}),e)})))),n.next=11;break;case 7:n.prev=7,n.t0=n.catch(0),console.error(n.t0),t.setData({isCodeBoxShow:!0,checkIcsEnd:!0});case 11:case"end":return n.stop()}}),n,null,[[0,7]])})))()},checkCode:(0,o.default)((function(e){try{this.submitClick({detail:{checkIcsEnd:!0}})}catch(e){console.error("验证码通过-error",e)}}),300),submitClick:(0,o.default)(function(){var t=i(a().mark((function t(i){var o,c,u,l,h,g,p,f,v,y,b,I,P,x,C,D,S,T,q,_=this;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o=i.detail.checkIcsEnd,c=this.data,c.isCodeBoxShow,u=c.isReadPolicyChecked,l=c.item,h=l.seriesId,g=l.specId,p=c.cityid,f=c.submitName,v=c.submitPhone,y=c.linkid,console.log("debug:提交"),m=!0,getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{seriesid:h,specid:g,linkid:y}),!(b=n.default.regExpPhone(v))){t.next=9;break}return k(b),t.abrupt("return");case 9:if(u){t.next=13;break}this.setData({show:!1});try{this.selectComponent("#privacyPolicy").showPopup((function(){_.setData({isReadPolicyChecked:!0,show:!0}),_.submitClick(i)}),(function(){_.setData({show:!0})}))}catch(e){this.setData({show:!0}),k("请勾选《汽车之家隐私政策-询价功能》")}return t.abrupt("return");case 13:if(o){t.next=32;break}return wx.showLoading({title:"加载中"}),t.next=17,this.isNeedCheckPhone();case 17:if(!t.sent){t.next=31;break}return t.prev=19,wx.hideLoading(),I=getCurrentPages(),I[I.length-1].selectComponent("#getCodeId").showClick(v,"detailInquiry"),t.abrupt("return");case 27:t.prev=27,t.t0=t.catch(19),console.log(t.t0),wx.hideLoading();case 31:wx.hideLoading();case 32:P=this.data.dealeridItems,s.default.put(s.default.InquName,f,-1),s.default.put(s.default.InquPhone,v,-1),x=getCurrentPages(),C=x[x.length-1],D=C.data.cityInfo?C.data.cityInfo.provinceid:0;try{D="number"==typeof D?D:Number(D)}catch(e){D=0}S=[{slcarseries:C.data.staArgv.seriesid?Number(C.data.staArgv.seriesid):0,slcarspec:this.data.item.specId,sldealer:P.join(","),slcity:p,slprovince:D,actionpageseriesid:"1",taskid:this.data.taskId+"",leadstype:2}],T=n.default.guid(),q=e(e(e({slname:f,slmobile:v,outerInfo:JSON.stringify({belongid:C.data.autoConf.belongId}),u:C.route,slchanid:C.data.autoConf.slchanid,site:C.data.staArgv.siteId,testid:C.data.staArgv.testId,taskid:this.data.taskId,sldealer:P.join(","),pageurlid:C.data.staArgv.pageId,eid:y,slcity:p,slcarseries:C.data.staArgv.seriesid,leadstype:"2",actionpageseriesid:"1",batch_leads:JSON.stringify(S),sms_check:"0",def1:"",def2:"",def3:"",def4:C.data.objectid+"",visitinfo:w(T),visitid:T,partition:JSON.stringify({plf:"8",col:"1211118, 1780",pvid:y,eid:y}),api_version:"1"},"actionpageseriesid","1"),"ab_page_status","-1"),"pvareaid",y),this.setData({show:!1}),r.default.vgcMonitorLands({data:q}).then((function(e){0==e.status?(wx.showToast({title:"询价成功",icon:"none",mask:!1}),_.setData({show:!1}),_.isNeedCheckPhone()):wx.showToast({title:"询价失败",icon:"none",mask:!1}),(0,d.clearCountDown)(_)}));case 44:case"end":return t.stop()}}),t,this,[[19,27]])})));return function(e){return t.apply(this,arguments)}}(),300),submitNewCarInquiryDealer:function(){var e=this;return i(a().mark((function t(){var i,n,s,o,c;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data,n=i.item.specId,s=i.dealeridItems,o={data:{specId:n,dealerIds:s.join(","),openId:getApp().globalData.swanid}},t.prev=2,t.next=5,r.default.newCarInquiryDealer(o);case 5:c=t.sent,console.log("经销商提交",c),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(2),console.log(t.t0);case 12:case"end":return t.stop()}}),t,null,[[2,9]])})))()},getOrderCityFn:function(){var e=this;return i(a().mark((function t(){var i,n,s,r,o;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data,n=i.submitPhone,s=i.cityid,r=i.dealeridItems,t.next=3,(0,g.onGetOrderCity)({submitPhone:n,cityid:s});case 3:if(o=t.sent){t.next=6;break}return t.abrupt("return");case 6:e.setData({cityid:o.cityid,cityname:o.cityname},(function(){s==o.cityid&&0!=r.length||e.getDealers()}));case 7:case"end":return t.stop()}}),t)})))()},getDealers:function(){var e=this;return i(a().mark((function t(){var i,n,s,o,c,u,d,l;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.data.dealeridItems=[],e.setData({dealeridItems:[]}),i=e.data,n=i.seriesIds,s=i.cityid,o=i.taskId,c=i.dealerType,t.prev=3,u={data:{appId:"smart_attention",seriesId:n,cityId:s,taskId:o,dz:c}},1==c&&(u.data.showSTD=1),t.next=8,r.default.dealerCustomizedList(u);case 8:if(!(0===(d=t.sent).returncode&&d.result&&d.result.length>0)){t.next=13;break}return l=d.result,e.setData({dealeridItems:l.filter((function(e,t){return t<3})).map((function(e){return e.dealerId}))},(function(){console.log("经销商",e.data.dealeridItems)})),t.abrupt("return");case 13:throw d;case 16:t.prev=16,t.t0=t.catch(3),console.log("获取经销商信息",t.t0),e.setData({dealeridItems:[]});case 20:case"end":return t.stop()}}),t,null,[[3,16]])})))()},selectDealer:(0,o.default)((function(){var e=this.data,t=e.seriesIds,a=e.cityid,i=e.taskId,s=e.dealerType,r=e.dealeridItems;if(r.length){var o=getCurrentPages();o[o.length-1].data.selectDealerType="detailInquiry",console.log("11212",this.data.cityid);var c=n.default.setQueryParam({seriesid:t,cityid:a,dealerIds:r.join(","),taskId:i,dz:s,vgc:1});wx.navigateTo({url:"/publicPackage/pages/selectDealer/index".concat(c)})}}),200)}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/pages/vgc/components/detail-inquiry/index.js'});require("detailpackage/pages/vgc/components/detail-inquiry/index.js");$gwx7_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_56 || [];
function gz$gwx7_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'seriesInfo']],[3,'seriesId']])
Z([3,'inquiry__options'])
Z([3,'inquiry__option__phone'])
Z([[6],[[7],[3,'submitPhone']],[3,'length']])
Z([[2,'!'],[[7],[3,'isShowPhone']]])
Z([[7],[3,'noPhoneInitStatus']])
Z([3,'selectDealer'])
Z([3,'inquiry__tipbox'])
Z([[6],[[7],[3,'dealeridItems']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_56=true;
var x=['./detailpackage/pages/vgc/components/relevant-series/relevant-series.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_56_1()
var cW3=_v()
_(r,cW3)
if(_oz(z,0,e,s,gg)){cW3.wxVkey=1
var oX3=_n('view')
_rz(z,oX3,'class',1,e,s,gg)
var lY3=_n('view')
_rz(z,lY3,'class',2,e,s,gg)
var aZ3=_v()
_(lY3,aZ3)
if(_oz(z,3,e,s,gg)){aZ3.wxVkey=1
var e23=_n('safe-icon')
_rz(z,e23,'isEncryp',4,e,s,gg)
_(aZ3,e23)
}
var t13=_v()
_(lY3,t13)
if(_oz(z,5,e,s,gg)){t13.wxVkey=1
}
aZ3.wxXCkey=1
aZ3.wxXCkey=3
t13.wxXCkey=1
_(oX3,lY3)
var b33=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var o43=_v()
_(b33,o43)
if(_oz(z,8,e,s,gg)){o43.wxVkey=1
}
o43.wxXCkey=1
_(oX3,b33)
_(cW3,oX3)
}
cW3.wxXCkey=1
cW3.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/vgc/components/relevant-series/relevant-series.wxml'] = [$gwx7_XC_56, './detailpackage/pages/vgc/components/relevant-series/relevant-series.wxml'];else __wxAppCode__['detailpackage/pages/vgc/components/relevant-series/relevant-series.wxml'] = $gwx7_XC_56( './detailpackage/pages/vgc/components/relevant-series/relevant-series.wxml' );
	;__wxRoute = "detailpackage/pages/vgc/components/relevant-series/relevant-series";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/vgc/components/relevant-series/relevant-series.js";define("detailpackage/pages/vgc/components/relevant-series/relevant-series.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/defineProperty");require("../../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../../@babel/runtime/helpers/typeof"),r=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=f(require("../../../../../utils/util.js")),i=f(require("../../../../../utils/cache/cacheutil.js")),s=f(require("../../../../../requests/request.js")),c=f(require("../../../../../utils/debounce.js")),u=f(require("../../../../../service/user.js")),o=require("../../../../../utils/verify"),d=f(require("../../../../../service/getWxPhone")),l=require("../../../../../service/getOrderCity"),h=f(require("../../../../../config.js"));function f(e){return e&&e.__esModule?e:{default:e}}var p,g="4|118|1780|0|205750|304926";function v(e){for(var t="",r=e.split(""),a=e.length,n=0;n<a;n++){var i=r[n];n>2&&n<7&&(i="*"),t+=i}return t}function m(e){return getApp().globalData.imei+"||"+e+"||"+h.default.APPVERSION+"||02||6&extend="}Component({properties:{cityid:{type:Number,value:110100},cityname:{type:String,value:"北京"},seriesIds:{type:String,value:""},dealerType:{type:Number,value:1},taskId:{type:String,value:""}},data:{carPageUrl:[{key:"config",name:"参数配置",url:"/view/series/config?seriesid="},{key:"picture",name:"实拍图片",url:"/car-package/pages/pic/list/index?seriesid="},{key:"information",name:"精选资讯",url:"/car-package/pages/series/index?current=article&seriesid="},{key:"series",name:"车型列表",url:"/car-package/pages/series/index?seriesid="}],isCodeBoxShow:!1,isReadPolicyChecked:!1,isShowPhone:!1,submitName:"客户",submitPhone:"",hiddenPhone:"",submitCode:"",codeTimeCount:60,dealeridItems:[],dealerIds:[]},lifetimes:{attached:(p=a(r().mark((function e(){var t,a;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.hannelIsShowSeries();case 2:t=getCurrentPages(),a=t[t.length-1],getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:a.data.staArgv?a.data.staArgv.eid:g,seriesid:this.data.seriesIds});case 5:case"end":return e.stop()}}),e,this)}))),function(){return p.apply(this,arguments)})},pageLifetimes:{show:function(){var e=this,n=getCurrentPages(),i=n[n.length-1],s=i.data,c=s.selcity,u=s.selectDealerIds,o=s.selectDealerType,d=this.data.cityid;if(c){if(c.id===d)return void this.getOrderCityFn();this.setData({cityid:c.id,cityname:c.name},a(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i.data.selcity="",t.next=3,e.getDealers();case 3:e.getSeriesInfo(e.data._seriesIds[0].seriesId);case 4:case"end":return t.stop()}}),t)}))))}"relevant"==o&&u&&"object"===t(u)&&u.length>0&&(this.setData({dealeridItems:u}),i.data.selectDealerIds=[])}},methods:{hannelIsShowSeries:function(){var e=this,t=this.data.seriesIds;if("number"==typeof t&&(t=t.toString()),t){var r=t.split(",").slice(0,3).map((function(e){return{seriesId:e,isInquiry:!0}}));this.setData({_seriesIds:r},(function(){e.getSeriesInfo(r[0].seriesId)}))}},getSeriesInfo:function(e){var t=this;return a(r().mark((function a(){var n,i,c;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,r.next=3,s.default.getAttentionBySeries({data:{seriesId:e}});case 3:if(!(n=r.sent).returncode&&n.result){r.next=6;break}throw n;case 6:if(i={},c=n.result,i.specId=c.id,i.seriesId=c.seriesid,i.seriesName=c.seriesname,!([20,30].includes(c.state)||10===c.state&&0!==c.maxprice&&0!==c.minprice)){r.next=14;break}return t.getSeriesData(i),r.abrupt("return");case 14:throw"".concat(c.seriesname,"是停售或者预售不展示");case 17:r.prev=17,r.t0=r.catch(0),console.error("获取热门车型",r.t0),t.setData({seriesInfo:{}},(function(){t.inquiryCarShow()}));case 21:case"end":return r.stop()}}),a,null,[[0,17]])})))()},getSeriesData:function(e){var t=this;return a(r().mark((function n(){var i,c,u;return r().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return i=t.data.cityid,n.prev=1,n.next=4,s.default.getSeriesInfoById({data:{seriesid:e.seriesId,cityid:i}});case 4:if(!(c=n.sent).returncode){n.next=7;break}throw c;case 7:u=c.result,e.seriesImgUrl=u.transparentphone,e.seriesPrice=u.price,t.setData({seriesInfo:e},a(r().mark((function e(){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getSwitchDefaultStatus();case 2:return e.next=4,t.getDefaultBaseData();case 4:t.inquiryCarShow();case 5:case"end":return e.stop()}}),e)})))),n.next=17;break;case 13:n.prev=13,n.t0=n.catch(1),console.error("获取车系信息",n.t0),t.setData({seriesInfo:{}},(function(){t.inquiryCarShow()}));case 17:case"end":return n.stop()}}),n,null,[[1,13]])})))()},getDefaultBaseData:function(){var e=arguments,t=this;return a(r().mark((function n(){var s,c;return r().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return e.length>0&&void 0!==e[0]&&e[0],n.prev=1,n.next=4,i.default.get(i.default.InquPhone);case 4:s=n.sent,t.setData({submitPhone:s,hiddenPhone:v(s),isShowPhone:!1,noPhoneInitStatus:!1}),n.next=22;break;case 8:return n.prev=8,n.t0=n.catch(1),n.prev=10,n.next=13,i.default.get(i.default.USERPHONE);case 13:c=n.sent,t.setData({submitPhone:c,checkIcsEnd:!0,hiddenPhone:v(c),isShowPhone:!1,noPhoneInitStatus:!1}),n.next=22;break;case 17:n.prev=17,n.t1=n.catch(10),d.default.init(),t.setData({isShowPhone:!0,noPhoneInitStatus:!0}),getApp().AH_STAT.Event.stat("evt","show","auto_login_enter_window_show",{source:3});case 22:if(t.data.cityid){n.next=26;break}Location.getArea().then(function(){var e=a(r().mark((function e(a){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.setData({cityid:a.cityid,cityname:a.cityname}),e.next=3,t.getOrderCityFn();case 3:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}()),n.next=29;break;case 26:return t.setData({cityid:t.data.cityid,cityname:t.data.cityname}),n.next=29,t.getOrderCityFn();case 29:case"end":return n.stop()}}),n,null,[[1,8],[10,17]])})))()},inquiryCarShow:function(){var e=this.data.seriesInfo,t=getCurrentPages(),r=t[t.length-1];e?r.setData({detailLookItem:e,isDetailLookCar:!0},(function(){})):r.setData({detailLookItem:{},isDetailLookCar:!0},(function(){}))},saveRelevantSeries:function(e){var t=this;return a(r().mark((function a(){var n,i;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=t.data._seriesIds,(i=JSON.parse(JSON.stringify(n)).map((function(t){return t.seriesId==e&&(t.isInquiry=!1),t}))).sort((function(e,t){return t.isInquiry-e.isInquiry})),JSON.stringify(i)!==JSON.stringify(t.data._seriesIds)){r.next=7;break}return r.next=6,t.getDefaultBaseData();case 6:return r.abrupt("return");case 7:t.setData({_seriesIds:i},(function(){t.getSeriesInfo(i[0].seriesId)}));case 8:case"end":return r.stop()}}),a)})))()},cinSubmitInfo:function(t){var r=this,a=t.currentTarget.dataset.value,n=t.detail.value,i=n.trim();this.setData(e({},a,i)),"submitPhone"===a&&((0,o.clearCountDown)(this),this.setData({hiddenPhone:v(n.trim())},(function(){11===i.length&&r.getOrderCityFn()})))},focusClick:function(e){"submitPhone"!==e.currentTarget.dataset.value||this.data.isShowPhone||this.setData({isShowPhone:!0})},blurClick:function(e){var t=e.currentTarget.dataset.value,r=e.detail.value;"submitPhone"===t&&11===r.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1})},clearSubmitInfo:function(t){var r=t.currentTarget.dataset.value;this.setData(e({},r,"")),"submitPhone"===r&&((0,o.clearCountDown)(this),this.setData({hiddenPhone:"",isShowPhone:!0}))},getSwitchDefaultStatus:function(){var e=this;return a(r().mark((function t(){var a,n,i;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isReadPolicyChecked){t.next=3;break}return console.log("默认已勾选了, 减少请求次数"),t.abrupt("return");case 3:return a=e.data.seriesInfo,n=0,a&&a.seriesId&&(n=a.seriesId),t.prev=6,t.next=9,(0,o.getPrivacyConfig)(n);case 9:i=t.sent,e.setData({isReadPolicyChecked:i}),t.next=15;break;case 13:t.prev=13,t.t0=t.catch(6);case 15:case"end":return t.stop()}}),t,null,[[6,13]])})))()},selectCity:(0,c.default)((function(){wx.navigateTo({url:"/view/city/index"})}),200),yinsiTap:(0,c.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://zt.autohome.com.cn/ics/static/license/clue-protect.html?cache_ttl=600"))})})),shengmingTap:(0,c.default)((function(){wx.navigateTo({url:"/view/series/inquiry/protection-statement"})})),checkSwitchTap:(0,c.default)((function(){this.setData({isReadPolicyChecked:!this.data.isReadPolicyChecked})})),isNeedCheckPhone:function(){var e=arguments,t=this;return a(r().mark((function a(){var n,i,s,c,d,l,h,f,p,g;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=e.length>0&&void 0!==e[0]&&e[0],i=t.data,s=i.seriesInfo,c=s.seriesId,d=s.specId,l=i.cityid,h=i.submitName,f=i.submitPhone,p=!0,g=!0,r.prev=4,r.next=7,(0,o.smsIcsCode)({source:"smallapp",memberId:u.default.getUser()?u.default.getUser().userid:0,seriesList:"".concat(c),specList:"".concat(d),userName:h,phone:f,cid:l});case 7:g=r.sent,n&&!g&&t.submitClick({detail:{checkIcsEnd:!0}}),p=g,r.next=15;break;case 12:r.prev=12,r.t0=r.catch(4),console.error("校验",r.t0);case 15:return r.abrupt("return",p);case 16:case"end":return r.stop()}}),a,null,[[4,12]])})))()},onPage:function(e){var t=e.currentTarget.dataset.item;getApp().AH_STAT.Event.stat("evt","click","series_page_enter_click",{key:t.key}),wx.navigateTo({url:t.url+this.data.seriesInfo.seriesId})},getPhoneNumberClick:function(e){e.detail.iv&&this.getPhoneNumberAsync(e)},getPhoneNumberAsync:function(e){var t=this;return a(r().mark((function i(){var s;return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.prev=0,i.next=3,d.default.getMobileNumber({data:{iv:e.detail.iv,encryptedData:e.detail.encryptedData}});case 3:s=i.sent,t.setData({submitPhone:s,hiddenPhone:n.default.hideMiddle(s),isShowPhone:!1,noPhoneInitStatus:!1},a(r().mark((function e(){var a;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getOrderCityFn();case 2:return e.next=4,t.isNeedCheckPhone();case 4:if(!e.sent){e.next=10;break}throw a=getCurrentPages(),a[a.length-1].selectComponent("#getCodeId").showClick(s,"relevantSeriesId"),"需要校验手机号";case 10:t.submitClick({detail:{checkIcsEnd:!0}});case 11:case"end":return e.stop()}}),e)})))),i.next=10;break;case 7:i.prev=7,i.t0=i.catch(0),console.error(i.t0);case 10:case"end":return i.stop()}}),i,null,[[0,7]])})))()},checkCode:(0,c.default)((function(e){try{this.submitClick({detail:{checkIcsEnd:!0}})}catch(e){console.error(e)}}),300),submitClick:(0,c.default)(function(){var t=a(r().mark((function t(a){var c,u,d,l,h,f,p,v,I,y,k,w,b,x,P,C,S,D,A,T=this;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(c=a.detail.checkIcsEnd,u=this.data,d=u.isReadPolicyChecked,l=u.seriesInfo,h=l.seriesId,f=l.specId,p=u.cityid,v=u.submitName,I=u.submitPhone,y=getCurrentPages(),k=y[y.length-1],getApp().AH_STAT.Event.stat("evt","click","auto_link_send_click",{seriesid:h,specid:f,linkid:k.data.staArgv?k.data.staArgv.eid:g}),!(w=n.default.regExpPhone(I))){t.next=9;break}return r=w,wx.showToast({icon:"none",title:r}),t.abrupt("return");case 9:if(d){t.next=12;break}return getApp().privacyPopup((function(){T.setData({isReadPolicyChecked:!0}),T.submitClick(a)})),t.abrupt("return");case 12:if(c){t.next=31;break}return wx.showLoading({title:"加载中"}),t.next=16,this.isNeedCheckPhone();case 16:if(!t.sent){t.next=30;break}return t.prev=18,wx.hideLoading(),b=getCurrentPages(),b[b.length-1].selectComponent("#getCodeId").showClick(I,"relevantSeriesId"),t.abrupt("return");case 26:t.prev=26,t.t0=t.catch(18),console.log(t.t0),wx.hideLoading();case 30:wx.hideLoading();case 31:x=this.data.dealeridItems,i.default.put(i.default.InquName,v,-1),i.default.put(i.default.InquPhone,I,-1),P=k.data.cityInfo?k.data.cityInfo.provinceid:0;try{P="number"==typeof P?P:Number(P)}catch(e){P=0}C=[{slcarseries:k.data.staArgv.seriesid?Number(k.data.staArgv.seriesid):0,slcarspec:this.data.seriesInfo.specId,sldealer:x.join(","),slcity:p,slprovince:P,actionpageseriesid:"1",taskid:this.data.taskId+"",leadstype:2}],S=n.default.guid(),D=k.data.staArgv?k.data.staArgv.eid:g,A=e(e(e({slname:v,slmobile:I,outerInfo:JSON.stringify({belongid:k.data.autoConf.belongId}),u:k.route,slchanid:k.data.autoConf.slchanid,site:k.data.staArgv.siteId,testid:k.data.staArgv.testId,taskid:this.data.taskId,sldealer:x.join(","),pageurlid:k.data.staArgv.pageId,eid:D,slcity:p,slcarseries:k.data.staArgv.seriesid,leadstype:"2",actionpageseriesid:"1",batch_leads:JSON.stringify(C),sms_check:"0",def1:"",def2:"",def3:"",def4:k.data.objectid+"",visitinfo:m(S),visitid:S,partition:JSON.stringify({plf:"8",col:"1211118, 1780",pvid:D,eid:D}),api_version:"1"},"actionpageseriesid","1"),"ab_page_status","-1"),"pvareaid",D),s.default.vgcMonitorLands({data:A}).then((function(e){0==e.status?wx.showToast({title:"询价成功",icon:"none",mask:!1}):wx.showToast({title:"询价失败",icon:"none",mask:!1}),(0,o.clearCountDown)(T)}));case 41:case"end":return t.stop()}var r}),t,this,[[18,26]])})));return function(e){return t.apply(this,arguments)}}(),300),getDealers:function(){var e=this;return a(r().mark((function t(){var a,n,i,c,u,o,d,l,h;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.data.dealeridItems=[],e.setData({dealeridItems:[]}),a=e.data,n=a.seriesInfo,i=n.seriesId,n.specId,c=a.cityid,u=a.taskId,o=a.dealerType,t.prev=3,d={data:{appId:"smart_attention",seriesId:i,cityId:c,taskId:u,dz:o}},1==o&&(d.data.showSTD=1),t.next=8,s.default.dealerCustomizedList(d);case 8:if(!(0===(l=t.sent).returncode&&l.result&&l.result.length>0)){t.next=13;break}return h=l.result,e.setData({dealeridItems:h.filter((function(e,t){return t<3})).map((function(e){return e.deliverId?e.dealerId+"_"+e.deliverId:e.dealerId}))}),t.abrupt("return");case 13:throw l;case 16:t.prev=16,t.t0=t.catch(3),console.log("获取经销商信息",t.t0),e.setData({dealeridItems:[]});case 20:case"end":return t.stop()}}),t,null,[[3,16]])})))()},getOrderCityFn:function(){var e=this;return a(r().mark((function t(){var a,n,i,s,c;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,n=a.submitPhone,i=a.cityid,s=a.dealeridItems,t.next=3,(0,l.onGetOrderCity)({submitPhone:n,cityid:i});case 3:if(c=t.sent){t.next=6;break}return t.abrupt("return");case 6:e.setData({cityid:c.cityid,cityname:c.cityname},(function(){i==c.cityid&&0!=s.length||e.getDealers()}));case 7:case"end":return t.stop()}}),t)})))()},selectDealer:(0,c.default)((function(){var e=this.data,t=e.seriesInfo.seriesId,r=e.cityid,a=e.taskId,i=e.dealerType,s=e.dealeridItems;if(s.length){var c=getCurrentPages();c[c.length-1].data.selectDealerType="relevant";var u=n.default.setQueryParam({seriesid:t,cityid:r,dealerIds:s.join(","),taskId:a,dz:i,vgc:1,spliceDeliverId:1});wx.navigateTo({url:"/publicPackage/pages/selectDealer/index".concat(u)})}}),200)}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/pages/vgc/components/relevant-series/relevant-series.js'});require("detailpackage/pages/vgc/components/relevant-series/relevant-series.js");$gwx7_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_57 || [];
function gz$gwx7_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'questionmark'])
Z([[7],[3,'isEncryp']])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_57=true;
var x=['./detailpackage/pages/vgc/components/safe-icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_57_1()
var o63=_n('view')
_rz(z,o63,'class',0,e,s,gg)
var f73=_v()
_(o63,f73)
if(_oz(z,1,e,s,gg)){f73.wxVkey=1
}
var c83=_v()
_(o63,c83)
if(_oz(z,2,e,s,gg)){c83.wxVkey=1
}
f73.wxXCkey=1
c83.wxXCkey=1
_(r,o63)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/vgc/components/safe-icon/index.wxml'] = [$gwx7_XC_57, './detailpackage/pages/vgc/components/safe-icon/index.wxml'];else __wxAppCode__['detailpackage/pages/vgc/components/safe-icon/index.wxml'] = $gwx7_XC_57( './detailpackage/pages/vgc/components/safe-icon/index.wxml' );
	;__wxRoute = "detailpackage/pages/vgc/components/safe-icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/vgc/components/safe-icon/index.js";define("detailpackage/pages/vgc/components/safe-icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isEncryp:{type:Boolean,value:!1},tipTxt:{type:String,value:"手机号已加密处理"}},data:{show:!1},methods:{handleTipClick:function(){this.setData({show:!this.data.show})}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/pages/vgc/components/safe-icon/index.js'});require("detailpackage/pages/vgc/components/safe-icon/index.js");$gwx7_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_58 || [];
function gz$gwx7_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-view'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'navSlotShow']],[[7],[3,'memberInfo']]],[[6],[[7],[3,'memberInfo']],[3,'memberId']]])
Z([3,'article-nav-info'])
Z([3,'center'])
Z([[7],[3,'objectid']])
Z([[7],[3,'bizType']])
Z([1,false])
Z([[7],[3,'memberInfo']])
Z([3,'article-scroll-view'])
Z([3,'reloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'pageNoData']])
Z([3,'文章已被删除'])
Z([3,'article-page'])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z([[7],[3,'contentCards']])
Z([3,'index'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'hasCarInfo']],[[7],[3,'seriesInfo']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'hasConf']],[[7],[3,'autoConf']]],[[6],[[7],[3,'autoConf']],[3,'configContent']]])
Z([3,'auto-conf'])
Z([[2,'!'],[[7],[3,'isOpenCont']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'autoConf']],[3,'sourceConfCont']],[3,'length']],[1,92]])
Z([[2,'&&'],[[7],[3,'bottomDataShow']],[[7],[3,'autoConf']]])
Z([[6],[[7],[3,'cityInfo']],[3,'cityid']])
Z([[6],[[7],[3,'cityInfo']],[3,'cityname']])
Z([[6],[[7],[3,'autoConf']],[3,'dealerType']])
Z([3,'relevantSeriesId'])
Z([[7],[3,'relatedSeriesIds']])
Z([[6],[[7],[3,'autoConf']],[3,'leadsTaskId']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'networkAwait']]],[[2,'!'],[[7],[3,'networkFailed']]]],[[2,'!'],[[7],[3,'pageNoData']]]],[[2,'!'],[[7],[3,'sourceFlag']]]])
Z([3,'appInquiry'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'detailLookItem']],[[7],[3,'autoConf']]],[[2,'==='],[[7],[3,'relatedSeriesId']],[1,0]]])
Z(z[30])
Z(z[31])
Z(z[32])
Z([3,'detailInquiry'])
Z([[7],[3,'detailLookItem']])
Z(z[34])
Z(z[35])
Z([3,'appLogin'])
Z([3,'onCheckCode'])
Z([3,'getCodeId'])
Z([3,'privacySetting'])
Z([3,'appPrivacyPolicy'])
Z([3,'7000'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_58=true;
var x=['./detailpackage/pages/vgc/detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_58_1()
var o03=_n('view')
_rz(z,o03,'class',0,e,s,gg)
var oB4=_mz(z,'app-navigation',['back',-1,'home',-1],[],e,s,gg)
var lC4=_v()
_(oB4,lC4)
if(_oz(z,1,e,s,gg)){lC4.wxVkey=1
var aD4=_mz(z,'view',['class',2,'slot',1],[],e,s,gg)
var tE4=_mz(z,'article-author',['nav',-1,'noExt',-1,'bizId',4,'bizType',1,'follow',2,'memberInfo',3],[],e,s,gg)
_(aD4,tE4)
_(lC4,aD4)
}
lC4.wxXCkey=1
lC4.wxXCkey=3
_(o03,oB4)
var eF4=_n('view')
_rz(z,eF4,'class',8,e,s,gg)
var bG4=_mz(z,'page-loading',['bind:reload',9,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(eF4,bG4)
var oH4=_n('view')
_rz(z,oH4,'hidden',12,e,s,gg)
var xI4=_v()
_(oH4,xI4)
if(_oz(z,13,e,s,gg)){xI4.wxVkey=1
var oJ4=_n('page-nodata')
_rz(z,oJ4,'text',14,e,s,gg)
_(xI4,oJ4)
}
else{xI4.wxVkey=2
var fK4=_n('view')
_rz(z,fK4,'class',15,e,s,gg)
var hM4=_mz(z,'article-author',['bizId',16,'bizType',1,'follow',2,'memberInfo',3],[],e,s,gg)
_(fK4,hM4)
var oN4=_v()
_(fK4,oN4)
var cO4=function(lQ4,oP4,aR4,gg){
var eT4=_v()
_(aR4,eT4)
if(_oz(z,22,lQ4,oP4,gg)){eT4.wxVkey=1
var oV4=_v()
_(eT4,oV4)
if(_oz(z,23,lQ4,oP4,gg)){oV4.wxVkey=1
}
oV4.wxXCkey=1
}
var bU4=_v()
_(aR4,bU4)
if(_oz(z,24,lQ4,oP4,gg)){bU4.wxVkey=1
var xW4=_v()
_(bU4,xW4)
if(_oz(z,25,lQ4,oP4,gg)){xW4.wxVkey=1
var oX4=_n('view')
_rz(z,oX4,'class',26,lQ4,oP4,gg)
var fY4=_v()
_(oX4,fY4)
if(_oz(z,27,lQ4,oP4,gg)){fY4.wxVkey=1
var cZ4=_v()
_(fY4,cZ4)
if(_oz(z,28,lQ4,oP4,gg)){cZ4.wxVkey=1
}
cZ4.wxXCkey=1
}
else{fY4.wxVkey=2
}
fY4.wxXCkey=1
_(xW4,oX4)
}
xW4.wxXCkey=1
}
eT4.wxXCkey=1
bU4.wxXCkey=1
return aR4
}
oN4.wxXCkey=2
_2z(z,20,cO4,e,s,gg,oN4,'item','index','index')
var cL4=_v()
_(fK4,cL4)
if(_oz(z,29,e,s,gg)){cL4.wxVkey=1
var o24=_mz(z,'relevant-series',['cityid',30,'cityname',1,'dealerType',2,'id',3,'seriesIds',4,'taskId',5],[],e,s,gg)
_(cL4,o24)
var h14=_v()
_(cL4,h14)
if(_oz(z,36,e,s,gg)){h14.wxVkey=1
}
h14.wxXCkey=1
}
cL4.wxXCkey=1
cL4.wxXCkey=3
_(xI4,fK4)
}
xI4.wxXCkey=1
xI4.wxXCkey=3
xI4.wxXCkey=3
_(eF4,oH4)
_(o03,eF4)
var c34=_n('app-inquiry')
_rz(z,c34,'id',37,e,s,gg)
_(o03,c34)
var cA4=_v()
_(o03,cA4)
if(_oz(z,38,e,s,gg)){cA4.wxVkey=1
var o44=_mz(z,'detail-inquiry',['cityid',39,'cityname',1,'dealerType',2,'id',3,'item',4,'seriesIds',5,'taskId',6],[],e,s,gg)
_(cA4,o44)
}
var l54=_n('app-user-login')
_rz(z,l54,'id',46,e,s,gg)
_(o03,l54)
var a64=_mz(z,'check-code',['bind:code',47,'id',1],[],e,s,gg)
_(o03,a64)
cA4.wxXCkey=1
cA4.wxXCkey=3
_(r,o03)
var t74=_n('app-privacy-setting')
_rz(z,t74,'id',49,e,s,gg)
_(r,t74)
var e84=_mz(z,'app-privacy-policy',['id',50,'zIndex',1],[],e,s,gg)
_(r,e84)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/vgc/detail/index.wxml'] = [$gwx7_XC_58, './detailpackage/pages/vgc/detail/index.wxml'];else __wxAppCode__['detailpackage/pages/vgc/detail/index.wxml'] = $gwx7_XC_58( './detailpackage/pages/vgc/detail/index.wxml' );
	;__wxRoute = "detailpackage/pages/vgc/detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/vgc/detail/index.js";define("detailpackage/pages/vgc/detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/typeof"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=d(require("../../../../service/location.js")),n=d(require("../../../../requests/request.js")),s=d(require("../../../../utils/debounce.js")),o=d(require("../../../../utils/dayjs")),c=d(require("../../../../utils/util")),l=require("../../../wxParse/customTool.js");function d(e){return e&&e.__esModule?e:{default:e}}var u,p=["https://z.autoimg.cn/miniprogram_service/wxapp/articles/vgc/1669974350958.png","https://z.autoimg.cn/miniprogram_service/wxapp/articles/vgc/1669974367467.png","https://z.autoimg.cn/miniprogram_service/wxapp/articles/vgc/1669974377060.png","https://z.autoimg.cn/miniprogram_service/wxapp/articles/vgc/1669974386443.png","https://z.autoimg.cn/miniprogram_service/wxapp/articles/vgc/1669974395401.png","https://z.autoimg.cn/miniprogram_service/wxapp/articles/vgc/1669974403940.png"];Page({data:{networkAwait:!0,networkFailed:!1,pageNoData:!1,navSlotShow:!1,navSlotShowHeight:128,bizType:5,objectid:0,articleTitle:"",memberInfo:null,contentCards:[],imageUrls:[],readEndRportData:"",cityInfo:null,bottomDataShow:!1,isAnchor:!1,textValue:"",isDetailLookCar:!0,staArgv:{},allHeadImgs:[],peopleNums:Math.floor(1e3*(Math.random()+2)),seriesInfo:null,autoConf:null,isOpenCont:!1,seriesId:"",forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"}},onLoad:function(e){var t=this;this._isFirst=!0;var a=e.id||e.articleId;this.setData({objectid:parseInt(a),seriesId:e.seriesId||e.seriesid,options:e},(function(){t.getArticleDetail(),t.getSeriesPrice(),t.vgcDetailConfig()}));var r=Math.floor(5*Math.random()),i=p[r];p.splice(r,1);var n=Math.floor(4*Math.random()),s=p[n],o={siteId:e.siteId||6,pageId:e.pageId||"20000024",articleId:e.id||e.articleId,testId:"vgc_xcx_20230430",seriesid:e.seriesid||e.seriesId,eid:e.eid||"4|118|1780|0|205750|304926",cururl:encodeURIComponent(this.route+"".concat(c.default.setQueryParam(this.options)))};this.setData({allHeadImgs:[i,s],staArgv:o}),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_wc_vgc_page_pv",this.data.staArgv)},onReady:function(){},onShow:(u=r(t().mark((function e(){var r,n,s,o;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=this.data,n=r.selcity,s=r.cityInfo,!n){e.next=7;break}if(n.id!==s.cityid){e.next=4;break}return e.abrupt("return");case 4:this.setData({cityInfo:a(a({},s),{},{cityid:n.id,cityname:n.name,provinceid:n.provinceid}),selcity:""}),e.next=12;break;case 7:if(!this._isFirst){e.next=12;break}return e.next=10,i.default.getArea();case 10:o=e.sent,this.prevCityId!=o.cityid&&this.setData({cityInfo:o});case 12:this._isFirst=!1;case 13:case"end":return e.stop()}}),e,this)}))),function(){return u.apply(this,arguments)}),onHide:function(){this.prevCityId=this.data.cityInfo?this.data.cityInfo.cityid:0},onUnload:function(){this.__observerCard&&this.__observerCard.disconnect()},onShareAppMessage:function(){var e=this.data,t=e.forwardInfo,r=e.options,i=c.default.setQueryParam(a(a({},r),{},{sendfrom:"wechat"})),n=getApp().globalIsPc()&&t.imageUrl&&"-1"!=t.imageUrl;return getApp().globalShareAction({title:t.title,imageUrl:n?t.imageUrl:t.imageUrlResult,path:"/detailpackage/pages/vgc/detail/index"+i})},onShareTimeline:function(){var e=this.data,t=e.forwardInfo,r=e.options,i=c.default.setQueryParam(a(a({},r),{},{sendfrom:"timeline"})).replace("?","");return getApp().globalShareAction({title:t.title,imageUrl:getApp().globalIsPc()?t.imageUrl:t.imageUrlResult,query:i})},onScroll:function(e){var t=e.detail.scrollTop,a=this.data,r=a.navSlotShow,i=a.navSlotShowHeight;t>i&&!r&&this.setData({navSlotShow:!0}),t<=i&&r&&this.setData({navSlotShow:!1})},detailImagePreview:(0,s.default)((function(e){var t=e.currentTarget.dataset.current,a=this.data.imageUrls;wx.previewImage({current:t,urls:a})})),getArticleDetail:function(){var a=this;return r(t().mark((function i(){var s,c,d,u,p,g,f;return t().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return s=a.data.objectid,i.prev=1,i.next=4,n.default.vgcGetDetail({id:s});case 4:if(0==(c=i.sent).returncode&&c.result){i.next=7;break}throw c;case 7:d=c.result,u=!0,p=!0,d.content="object"==e(d.content)?d.content:JSON.parse(d.content),g=(d.content||[]).map((function(e){return 2==e.type&&u&&(u=!1,e.hasCarInfo=!0),1==e.type&&p&&(p=!1,e.hasConf=!0),e.value&&(e.value=e.value.replace(/###.*?###/gi,""),e.value=e.value.replace(/&nbsp;/gi," "),e.value=e.value.replace(/nbsp;/gi," "),e.value=e.value.replace(/<.*?>/g,""),e.value=(0,l.uncodeUtf16)(e.value)),e})),f=(g||[]).filter((function(e){return 2===e.type})).map((function(e){return e.imgUrl})),a.setData({articleTitle:d.title,memberInfo:{memberId:d.authorId,avatar:d.imgUrl,nickname:d.authorName,publishtime:(0,o.default)(d.publishTime).format("YYYY-MM-DD HH:mm"),publishIpName:"北京"},contentCards:g,imageUrls:f,networkAwait:!1,forwardInfo:{title:"汽车资讯："+d.title,imageUrl:f.length>0?f[0]:"-1",imageUrlResult:f.length>0?f[0]:a.data.forwardInfo.imageUrlResult}},r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a.addObserverReadEnd(),a.handleCityDataReturn(c.result);case 2:case"end":return e.stop()}}),e)})))),i.next=19;break;case 16:i.prev=16,i.t0=i.catch(1),a.setData({networkAwait:!1,pageNoData:!0});case 19:case"end":return i.stop()}}),i,null,[[1,16]])})))()},getSeriesPrice:function(){var e=this;return r(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n.default.vgcSeriesBaseInfoBySeriesList({data:{_appid:"car",serieslist:e.data.seriesId}}).then((function(t){if(0==t.returncode&&t.result&&t.result.list&&t.result.list.length>0){var a={name:t.result.list[0].name},r=(parseInt(t.result.list[0].maxprice)/1e4).toFixed(2),i=(parseInt(t.result.list[0].minprice)/1e4).toFixed(2);a.price=i==r?r:i+"-"+r,e.setData({seriesInfo:a})}}));case 1:case"end":return t.stop()}}),a)})))()},vgcDetailConfig:function(){var e=this;return r(t().mark((function a(){var r,i,s,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,r={data:{seriesId:e.data.seriesId}},t.next=4,n.default.vgcNeedDealer(r);case 4:0===(i=t.sent).status&&i.data&&(92,s=(s=i.data.configContent?i.data.configContent.substring(0,92):"").replace(/\n$/g,"").replace(/n$/g,"").replace(/\$/g,"").replace(/\n/g,"<br/>").replace(/\s/g,"&nbsp;"),i.data.configContent=i.data.configContent.replace(/\n/g,"<br/>").replace(/\s/g,"&nbsp;"),o={taskId:i.data.taskId,leadsTaskId:i.data.leadsTaskId,dealerType:i.data.dealerType,configContent:s,sourceConfCont:i.data.configContent,belongId:i.data.belongId,slchanid:i.data.leadsChannelId},i.data.seriesId&&e.setData({relatedSeriesIds:i.data.seriesId}),e.setData({autoConf:o})),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),console.log(t.t0);case 11:case"end":return t.stop()}}),a,null,[[0,8]])})))()},onCheckCode:(0,s.default)((function(e){if(e.detail)try{this.selectComponent("#".concat(e.detail)).checkCode()}catch(e){console.error(e)}}),300),addObserverReadEnd:function(){var e=this,t=this.data.readEndRportData;t&&(this.__observerCard=wx.createIntersectionObserver(),this.__observerCard.relativeToViewport({bottom:0}).observe("#articleEnd",(function(a){0!=a.intersectionRatio&&(getApp().AH_STAT.Event.stat("evt","click","recm_end_read_click",t),e.__observerCard.disconnect())})))},handleSEOData:function(e){var t=e.id,a=e.title,r=this.data.imageUrls.filter((function(e,t){return t<3}));try{var i={"@type":"general",uniq_id:"article_".concat(t),title:a,digest:a,thumbs:r,tags:["论坛"]};wx.setNavigationBarTitle({title:a}),wx.setPageInfo&&wx.setPageInfo({title:a,keywords:i.tags,decription:i.digest,image:i.thumbs})}catch(e){console.warn(e)}},handleCityDataReturn:function(e){var t=this;i.default.getArea().then((function(e){t.setData({cityInfo:JSON.parse(JSON.stringify(e)),bottomDataShow:!0})}))},goInquiry:function(){this.selectComponent("#detailInquiry").showClick()},readMore:function(){this.setData({isOpenCont:!this.data.isOpenCont}),getApp().AH_STAT.Event.stat("evt","click","auto_mini_vgc_zn_more_click",this.data.staArgv)},viewRank:function(){wx.navigateTo({url:"/package2/pages/carRanking/index?page=scienceSort"}),getApp().AH_STAT.Event.stat("evt","click","auto_mini_vgc_kjb_click",this.data.staArgv)}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/vgc/detail/index.js'});require("detailpackage/pages/vgc/detail/index.js");$gwx7_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_59 || [];
function gz$gwx7_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#000000'])
Z([3,'#ffffff'])
Z(z[0])
Z([3,'white'])
Z([[7],[3,'title']])
Z([[7],[3,'list']])
Z([3,'index'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'activeIndex']],[[7],[3,'index']]],[[7],[3,'sharePosterInfo']]])
Z([3,'shareCloseClick'])
Z([3,'shareSuccessClick'])
Z([a,[3,'interactivePoster__'],[[7],[3,'index']]])
Z([[7],[3,'sharePosterInfo']])
Z([3,'1'])
Z([[7],[3,'seriesid']])
Z([[7],[3,'seriesname']])
Z([[2,'!'],[[7],[3,'listEmpty']]])
Z(z[6])
Z([3,'videoitemBox'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'activeIndex']],[[7],[3,'index']]],[[7],[3,'playConfirm']]])
Z([[7],[3,'isShowCover']])
Z([3,'touchEnd'])
Z([3,'touchStart'])
Z([3,'controls'])
Z([3,'addZan'])
Z([3,'right-t1'])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'islike']]])
Z([[6],[[7],[3,'item']],[3,'islike']])
Z([[6],[[7],[3,'item']],[3,'topictitle']])
Z([[7],[3,'isPause']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'activeIndex']],[[7],[3,'index']]],[[7],[3,'seriesInfo']]])
Z([[7],[3,'listEmpty']])
Z([3,'appInquiry'])
Z([3,'loginSuccessClick'])
Z([3,'appLogin'])
Z([1,5400])
Z([1,30])
Z([3,'clickReply'])
Z([3,'renewLike'])
Z([3,'sendCommentCount'])
Z([1,0])
Z([3,'comment-pop'])
Z([[6],[[6],[[7],[3,'list']],[[7],[3,'activeIndex']]],[3,'videoid']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_59=true;
var x=['./detailpackage/pages/xiaoshipin/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_59_1()
var oB5=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'title',4],[],e,s,gg)
_(r,oB5)
var fC5=_v()
_(r,fC5)
var cD5=function(oF5,hE5,cG5,gg){
var lI5=_v()
_(cG5,lI5)
if(_oz(z,8,oF5,hE5,gg)){lI5.wxVkey=1
var aJ5=_mz(z,'interactive-poster',['bind:close',9,'bind:success',1,'id',2,'sharedata',3],[],oF5,hE5,gg)
_(lI5,aJ5)
}
lI5.wxXCkey=1
lI5.wxXCkey=3
return cG5
}
fC5.wxXCkey=4
_2z(z,6,cD5,e,s,gg,fC5,'item','index','index')
var tK5=_mz(z,'switchtap',['menucurrent',13,'seriesid',1,'seriesname',2],[],e,s,gg)
_(r,tK5)
var o04=_v()
_(r,o04)
if(_oz(z,16,e,s,gg)){o04.wxVkey=1
var eL5=_v()
_(o04,eL5)
var bM5=function(xO5,oN5,oP5,gg){
var cR5=_n('view')
_rz(z,cR5,'class',18,xO5,oN5,gg)
var hS5=_v()
_(cR5,hS5)
if(_oz(z,19,xO5,oN5,gg)){hS5.wxVkey=1
}
var oT5=_v()
_(cR5,oT5)
if(_oz(z,20,xO5,oN5,gg)){oT5.wxVkey=1
var cU5=_mz(z,'view',['bindtouchend',21,'bindtouchstart',1,'class',2],[],xO5,oN5,gg)
var tY5=_mz(z,'view',['catchtap',24,'class',1],[],xO5,oN5,gg)
var eZ5=_v()
_(tY5,eZ5)
if(_oz(z,26,xO5,oN5,gg)){eZ5.wxVkey=1
}
var b15=_v()
_(tY5,b15)
if(_oz(z,27,xO5,oN5,gg)){b15.wxVkey=1
}
eZ5.wxXCkey=1
b15.wxXCkey=1
_(cU5,tY5)
var oV5=_v()
_(cU5,oV5)
if(_oz(z,28,xO5,oN5,gg)){oV5.wxVkey=1
}
var lW5=_v()
_(cU5,lW5)
if(_oz(z,29,xO5,oN5,gg)){lW5.wxVkey=1
}
var aX5=_v()
_(cU5,aX5)
if(_oz(z,30,xO5,oN5,gg)){aX5.wxVkey=1
}
oV5.wxXCkey=1
lW5.wxXCkey=1
aX5.wxXCkey=1
_(oT5,cU5)
}
hS5.wxXCkey=1
oT5.wxXCkey=1
_(oP5,cR5)
return oP5
}
eL5.wxXCkey=2
_2z(z,17,bM5,e,s,gg,eL5,'item','index','')
}
var xA5=_v()
_(r,xA5)
if(_oz(z,31,e,s,gg)){xA5.wxVkey=1
}
var o25=_n('app-inquiry')
_rz(z,o25,'id',32,e,s,gg)
_(r,o25)
var x35=_n('app-guide-addrule')
_(r,x35)
var o45=_mz(z,'app-user-login',['bind:success',33,'id',1,'zIndex',2],[],e,s,gg)
_(r,o45)
var f55=_mz(z,'comment-list-pop',['appid',36,'bind:clickReply',1,'bind:renewLike',2,'bind:sendCommentCount',3,'bizType',4,'id',5,'objectid',6],[],e,s,gg)
_(r,f55)
var c65=_n('app-privacy-setting')
_rz(z,c65,'id',43,e,s,gg)
_(r,c65)
o04.wxXCkey=1
xA5.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/xiaoshipin/index.wxml'] = [$gwx7_XC_59, './detailpackage/pages/xiaoshipin/index.wxml'];else __wxAppCode__['detailpackage/pages/xiaoshipin/index.wxml'] = $gwx7_XC_59( './detailpackage/pages/xiaoshipin/index.wxml' );
	;__wxRoute = "detailpackage/pages/xiaoshipin/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/pages/xiaoshipin/index.js";define("detailpackage/pages/xiaoshipin/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t,e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=(t=require("../../../utils/debounce.js"))&&t.__esModule?t:{default:t},s=require("../../../service/getWxCode.js");var n,o,r,l,c=require("../../../requests/request"),d=require("../../../service/user.js"),u=require("../../../utils/util.js"),h="xs_wxapp_9999999999_WXQCZJXCXXSPXQYXDJ_0000_J3m5BWcN",p=0,g=0,m=!1,v=!1;function f(t,e){if(!t.data.loadingReplyList){var i=t.data.order;t.setData({loadingReplyList:!0});void 0===e&&(e=1);var a=0;1==e?a=function(t){return t&&t.length>0?t[t.length-1].replyId:0}(t.data.commentList):-1==e&&(a=function(t){return t&&t.length>0?t[0].replyId:0}(t.data.commentList),i=0==i?1:0),t.setData({loadingPageEnd:!1}),c.replyCommentsShowmore({data:{objId:t.data.list[t.data.activeIndex].videoid,next:a,order:i,appid:30}}).then((function(i){i&&0==i.returncode&&i.result&&i.result.length>0?(i.result.map((function(t){t.replyContent_encoded=encodeURIComponent(t.replyContent)})),10==i.result.length?t.setData({loadingReplyList:!0,loadingPageEnd:!1}):t.setData({loadingReplyList:!1,loadingPageEnd:!0}),t.setData({replyLoading:!1}),function(t,e,i){console.log("bindReplyList"),e&&0!=e.length||(e=[]);var a=t.data.replyLikeList;e.forEach((function(t){var e=void 0!==t.likeCount?t.likeCount:t.replyUpCount;a[t.replyId]={count:e,like:!1}})),t.setData({replyLikeList:a});var s=[];if(1==i)s=t.data.commentList.concat(e);else if(-1==i)e.reverse(),s=e.concat(t.data.commentList);else{if(0!=i)return;s=e}console.log(456),t.setData({commentList:s,loadingReplyList:!1})}(t,i.result,e)):(0==a&&t.setData({commentList:[]}),t.setData({loadingPageEnd:!0}),setTimeout((function(){t.setData({loadingReplyList:!1})}),1e3))}))}}Page({data:{activeIndex:0,isPause:!1,list:[],commentList:[],replyLikeList:{},replyLayerShow:!1,isplay:!0,isShowCover:!0,playConfirm:!1,navigationBarHeight:getApp().globalData.navigationBarHeight,seriesCardTranslateY:200,showPoster:!1,sharedata:null,commentCount:0},onLoad:function(t){for(var e in getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_series_littlevideo_pv",t),this.data.series_id=t.seriesid,console.log(t),this.setData({title:t.seriesname||"小视频",seriesid:t.seriesid,seriesname:t.seriesname}),"/"+this.__route__+"?",t)"".concat(e,"=").concat(t[e],"&");p=0,g=0,m=!1,v=!1,this.getData(),this.getNetworkType()},onShow:function(){this.setData({navigationHidden:!1,navigationBarHeight:getApp().globalData.navigationBarHeight});try{getApp().ah_stat().pvBegin("autowx_selection_brand_series_quickvideo_pv")}catch(t){console.log(t)}if(this.__loginBackFuncName){if(["loginSuccessSendReyly"].includes(this.__loginBackFuncName)){var t=d.getUser();t&&t.userid&&this[this.__loginBackFuncName]()}this.__loginBackFuncName=""}},onHide:function(){try{var t={seriesid:this.data.seriesid};getApp().ah_stat().pvEnd("autowx_selection_brand_series_quickvideo_pv",t)}catch(t){console.log(t)}},onUnload:function(){try{var t={seriesid:this.data.seriesid};getApp().ah_stat().pvEnd("autowx_selection_brand_series_quickvideo_pv",t)}catch(t){console.log(t)}clearTimeout(r),clearTimeout(l)},onShareAppMessage:function(t){this.setData({navigationHidden:!0,navigationBarHeight:0});var e=this.data,i=e.activeIndex,a=e.list;return getApp().globalShareAction({title:a[i].videotitle,imageUrl:a[i].videoimg,path:"/detailpackage/pages/xiaoshipin/index?id=".concat(this.data.series_id)})},onShareTimeline:function(){var t=this.options,e=this.data,i=e.list,a=e.activeIndex,s=u.setQueryParam(t).replace("?","");return{imageUrl:i[a].videoimg,title:"汽车之家-人人都是创作者，记录有趣好玩的车生活",query:s}},shareTap:(0,a.default)(i(e().mark((function t(){var i,a,n,o,r,l=this;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=this.data,a=i.activeIndex,n=i.list,o=n[a],t.next=4,(0,s.getWxCode)(11,o.videoid);case 4:r=t.sent,this.setData({sharePosterInfo:{title:o.videotitle,avatar:o.author.portrait||"https://x.autoimg.cn/news/miniprogram/touxiang2.png",author:o.author.nickname,viewcount:u.handelViewCount(o.playcount||0),img:o.videoimg34,codeImg:r}},(function(){l.selectComponent("#interactivePoster__".concat(a)).handlePoster("refresh")}));case 6:case"end":return t.stop()}}),t,this)}))),300),shareCloseClick:function(){this.setData({sharePosterInfo:null})},seriesCardBtnTap:function(){var t=this.data,e=t.list,i=t.activeIndex;if(0!=e.length)try{var a=e[i].seriesIds.split(",")[0];getApp().inquiry({linkid:h,seriesid:a}),getApp().ah_stat().Event.stat("evt","click","autowx_index_xvideo_detail_askprice_click"),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:h,seriesid:a})}catch(t){console.error(t)}},getSeriesInfo:function(){var t=this,e=this.data,i=e.list,a=e.activeIndex,s=e.pageFrom;if(0!=i.length&&"explain"!=s)try{var n=i[a].seriesIds;if(!n)return;if(!n.split(",")[0])return;var o={data:{seriesid:n.split(",")[0]}};c.getSeriesInfoById(o).then((function(e){if(0==e.returncode){var i=e.result;i&&(20==i.state||30==i.state||10==i.state&&"暂无报价"!=i.price)&&(getApp().ah_stat().Event.stat("evt","show","autowx_index_xvideo_detail_price_pv"),t.setData({seriesInfo:i},(function(){t.setData({seriesCardTranslateY:0}),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:h,seriesid:i.id}),l=setTimeout((function(){t.setData({seriesCardTranslateY:200})}),1e4)})))}}))}catch(t){console.error(t)}},getNetworkType:function(){var t=this;try{var e=wx.getStorageSync("SmallVideoCheckWifi");e&&1!==e?t.setData({playConfirm:!0}):wx.getNetworkType({success:function(e){var i=e.networkType;"wifi"!==i&&"none"!==i?wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(e){wx.setStorage({key:"SmallVideoCheckWifi",data:e.confirm?2:1}),e.confirm?t.setData({playConfirm:!0}):t.setData({playConfirm:!1})}}):t.setData({playConfirm:!0})},fail:function(){t.setData({playConfirm:!0})}})}catch(e){t.setData({playConfirm:!0})}},touchStart:function(t){var e=t.changedTouches[0].pageY;p=e},stopPageScroll:function(){},touchEnd:function(t){var e=this,i=t.changedTouches[0].pageY,a=this.data.activeIndex;this.data.isplay||(clearTimeout(o),clearTimeout(n)),p-i>60&&this.data.list.length!=a+1?(a+=1,this.setData({isPause:!1,isplay:!1,isShowCover:!1},(function(){e.setData({seriesInfo:null,seriesCardTranslateY:200,activeIndex:a}),clearTimeout(r),clearTimeout(l),r=setTimeout((function(){e.getSeriesInfo()}),2e3)})),o=setTimeout((function(){e.setData({isplay:!0})}),500),n=setTimeout((function(){e.setData({isShowCover:!0}),e.data.isPause=!0,e.bindZanting()}),700),this.data.list.length-a<5&&this.getData()):p-i<-60&&0!=a&&(a-=1,this.setData({isPause:!1,isplay:!1,isShowCover:!1},(function(){e.setData({seriesInfo:null,seriesCardTranslateY:200,activeIndex:a}),clearTimeout(r),clearTimeout(l),r=setTimeout((function(){e.getSeriesInfo()}),2e3)})),o=setTimeout((function(){e.setData({isplay:!0})}),500),n=setTimeout((function(){e.setData({isShowCover:!0}),e.data.isPause=!0,e.bindZanting()}),700))},getData:function(){var t=this;if(!m&&!v){v=!0;var e=d.getWxUser();c.GetSmallVideoListByseries({data:{imei:e&&e.openid?e.openid:0,series_id:this.data.series_id,startindex:g,pagesize:30,sort:1}}).then((function(e){console.log(e.result),v=!1;var i=(e.result.videolist||[]).map((function(t){return t.objectFit=t.width>t.height?"contain":"cover",t}));i&&0!=i.length||(m=!0),i=i||[],i=t.data.list.concat(i),0==g&&0==i.length?t.setData({listEmpty:!0}):t.setData({listEmpty:!1}),g=i.length,console.log("videolist",i),t.setData({list:i}),r=setTimeout((function(){t.getSeriesInfo()}),2e3)})).catch((function(t){u.error(t)}))}},noWifiPlay:function(t){this.getNetworkType()},bindZanting:function(t){if(this.data.playConfirm){var e;e=t?t.currentTarget.dataset.index:this.data.activeIndex;var i=wx.createVideoContext("video"+e);this.data.isPause?(i.play(),this.setData({isPause:!1})):(i.pause(),this.setData({isPause:!0}))}else this.getNetworkType()},isLogin:function(){var t=d.getUser();return!(!t||2==t.userstate)||(d.authorizelogin(),!1)},replyTap:function(t){var e=this;this.isLogin()&&this.setData({replyId:0,replyContent:"",replierName:"",rPlaceholder:"说点什么吧...",layerShow:!0,replyShow:!0},(function(){e.setData({replyFocus:!0})}))},replyItemTap:function(t){var e=this;if(this.isLogin()){var i=t.currentTarget.dataset,a=i.replycontent,s=i.replyid,n=i.rmembername;this.setData({replyId:s,replyContent:a,replierName:n,rPlaceholder:"回复 ".concat(n),replyShow:!0,layerShow:!0},(function(){e.setData({replyFocus:!0})}))}},closereply:function(){this.closeLayer(),this.setData({replyShow:!1})},closeLayer:function(){this.data.isPause=!0,this.bindZanting(),this.setData({layerShow:!1})},reloadreply:function(t){if(t&&t.detail&&t.detail.result){var e=t.detail.result,i=e.RUserHeaderImage;-1==i.indexOf("http://")&&-1==i.indexOf("https://")&&(i="http:"+i);var a={refReplierName:e.Quote?e.Quote.RMemberName:"",refReplyContent:e.Quote?e.Quote.RContent:"",refReplyTime:e.Quote?e.Quote.replydate:"",replierAvatar:i,replierId:e.RMemberId,replierName:e.RMemberName,replyContent:e.RContent,replyContent_encoded:e.RContent,replyId:e.ReplyId,replyTime:e.replydate,replyUpCount:e.RUp};this.data.commentList.unshift(a),this.data.replyLikeList[e.ReplyId]={count:e.RUp,like:!1},console.log(this.data.commentList),this.data.list[this.data.activeIndex].commentcount=this.data.list[this.data.activeIndex].commentcount+1,this.setData({commentList:this.data.commentList,likeList:this.data.replyLikeList,list:this.data.list})}else this.data.commentList=[],f(this,0),this.data.list[this.data.activeIndex].commentcount=this.data.list[this.data.activeIndex].commentcount+1,this.setData({list:this.data.list})},closeBackAPP:function(){this.setData({showGoToApp:!1})},addZan:function(t){d.getUser()?(console.log(this.data.list[this.data.activeIndex].videoid,t.currentTarget.dataset.replyid),function(t,e,i,a){var s=d.getUser(),n=d.getWxUser();if(i)c.SmallVideoAddUpcomment({data:{replyId:i,userId:s.userid,appid:30}}).then((function(e){if(0==e.returncode){var a=t.data.replyLikeList,s=a[i];s.like=!0,s.count=s.count+1,t.setData({replyLikeList:a})}else wx.showToast({title:e.message,icon:"none",duration:1e3})}));else{var o={imei:n&&n.openid?n.openid:0,pcpopclub:s&&s.session?s.session:0,video_id:e,type:1==t.data.list[t.data.activeIndex].islike?2:1,netmode:"wifi"};c.SmallVideoAddcollection({data:o}).then((function(e){0==e.returncode&&(1==t.data.list[t.data.activeIndex].islike?(t.data.list[t.data.activeIndex].islike=0,t.data.list[t.data.activeIndex].likecount=t.data.list[t.data.activeIndex].likecount-1):(t.data.list[t.data.activeIndex].islike=1,t.data.list[t.data.activeIndex].likecount=t.data.list[t.data.activeIndex].likecount+1),t.setData({list:t.data.list}))}))}}(this,this.data.list[this.data.activeIndex].videoid,t.currentTarget.dataset.replyid||0)):d.authorizelogin()},reachBottom:function(){console.log("reachBottomVideo"),f(this)},replyShowTap:function(t){this.setData({replyLayerShow:!0}),this.data.commentList=[],f(this,0)},replyLayerClose:function(t){this.data.isPause=!0,this.bindZanting(),this.setData({replyLayerShow:!1})},loginSuccessClick:function(){if(this.__loginBackFuncName){if(["loginSuccessSendReyly"].includes(this.__loginBackFuncName)){var t=d.getUser();t&&t.userid&&this[this.__loginBackFuncName]()}this.__loginBackFuncName=""}},clickComment:function(t){this.selectComponent("#comment-pop").showPopup()},sendCommentCount:function(t){var e=t.detail;this.setData({commentCount:e})},loginSuccessSendReyly:function(){this.selectComponent("#comment-pop").loginSuccSending()}});
},{isPage:true,isComponent:true,currentFile:'detailpackage/pages/xiaoshipin/index.js'});require("detailpackage/pages/xiaoshipin/index.js");
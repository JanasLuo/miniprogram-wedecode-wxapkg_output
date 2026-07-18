var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/add-cart/add-cart',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/collectBtn/collectBtn',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/comment-swiper/comment-swiper',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/empty/empty',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/first-guide/first-guide',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/floating/floating',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/go-buy/go-buy',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/main-video/main-video',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/price-chart/price-chart',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/price/price',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/share-btn/share-btn',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/shop-btn/shop-btn',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/shop/shop',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/sku-layer/sku-added-service/sku-added-service',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/sku-layer/sku-layer',{"component":true,"usingComponents":{"sku-added-service":"./sku-added-service/sku-added-service"}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/swiper-image/swiper-image',{"component":true,"usingComponents":{"floating":"../../components/floating/floating"}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/title/title',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/components/video-list/video-list',{"component":true,"usingComponents":{"price-chart":"../price-chart/price-chart","title":"../title/title","main-video":"../../components/main-video/main-video","shop":"../../components/shop/shop","comment-swiper":"../../components/comment-swiper/comment-swiper","swiper-image":"../../components/swiper-image/swiper-image","shop-btn":"../shop-btn/shop-btn","share-btn":"../share-btn/share-btn","price":"../price/price","collectBtn":"../collectBtn/collectBtn","add-cart":"../add-cart/add-cart","go-buy":"../go-buy/go-buy","sku-layer":"../sku-layer/sku-layer"}});__wxCodeSpace__.addComponentStaticConfig('pages/mini_video/mini_video',{"navigationBarTitleText":"京东购物","navigationStyle":"custom","navigationBarTextStyle":"white","usingComponents":{"video-list":"./components/video-list/video-list","loading":"../mini/components/loading/loading","nav-bar":"../../components/nav-bar/nav-bar","empty":"./components/empty/empty","first-guide":"./components/first-guide/first-guide","instant-reward-flot-icon":"../marketing/instantReward/components/flotIcon/index","privacy-popup":"../../components/privacyPopup/privacyPopup"},"componentPlaceholder":{"loading":"view","instant-reward-flot-icon":"view"},"disableScroll":true,"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addTemplateDependencies("pages/mini_video/components/sku-layer/sku-layer",["common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/mini_video/mini_video",["common/toast/toast","pages/mini_video/common/toast-coupon/toast-coupon"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64 || [];
function gz$gwx64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_1)return __WXML_GLOBAL__.ops_cached.$gwx64_1
__WXML_GLOBAL__.ops_cached.$gwx64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toast-coupon'])
Z([[7],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_1);return __WXML_GLOBAL__.ops_cached.$gwx64_1
}
__WXML_GLOBAL__.ops_set.$gwx64=z;
__WXML_GLOBAL__.ops_init.$gwx64=true;
var nv_require=function(){var nnm={"p_./pages/mini_video/common/js/wxs/action-type.wxs":np_0,"p_./pages/mini_video/common/js/wxs/is-bad-price.wxs":np_1,"p_./pages/mini_video/common/js/wxs/is-checked.wxs":np_2,"p_./pages/mini_video/common/js/wxs/set-btn-info.wxs":np_3,"p_./pages/mini_video/common/js/wxs/set-btn-width.wxs":np_4,"p_./pages/mini_video/common/js/wxs/set-image-style.wxs":np_5,"p_./pages/mini_video/common/js/wxs/set-price-mark.wxs":np_6,"p_./pages/mini_video/common/js/wxs/set-price.wxs":np_7,"p_./pages/mini_video/common/js/wxs/slice-arr.wxs":np_8,"p_./pages/mini_video/common/wxs/is-bad-price.wxs":np_9,"p_./pages/mini_video/common/wxs/set-image-style.wxs":np_10,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/mini_video/common/js/wxs/action-type.wxs'] = nv_require("p_./pages/mini_video/common/js/wxs/action-type.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_action){var nv_map = ({"nv_addcart":"onAddToCart","nv_go_detail":"onGoDetail","nv_ecard":"onAddToCart","nv_buy":"onGotoBuy","nv_yuyue_buy_a":"onGotoBuy","nv_yuyue_buy_b":"onGotoBuy","nv_jx_buy":"onGotoBuy","nv_jx_tuan":"onStartTuan","nv_qptest_tuan":"onStartTuan","nv_newer_single":"onStartTuan","nv_jx_yinliu":"onHandleKlDownload","nv_wtuan_invite":"onWtuanInvite","nv_wtuan_join":"onJoinTuan","nv_virtual_tuan":"onJoinTuan","nv_friend_tuan":"onJoinTuan","nv_yuyue":"onSubscribe","nv_yuyue_addr":"onSubscribeAddr","nv_dingjin":"onBook","nv_yushou_qk":"onBook","nv_goto_jdhealth":"onGotoJdhealth","nv_loc_choose":"onChooseShop","nv_subscribe_car":"onSubscribeCar","nv_look_like":"onLookLike","nv_arrival":"onArrivalNotice","nv_plus":"onPlusZxGouOpenPlus","nv_photo_chongyin":"onGotoChongyin","nv_customize":"onGotoCustom","nv_regularbuy":"onRegularBuy","nv_live_miaosha":"onLiveSeckill",});return(nv_map[((nt_0=(nv_action),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])});return nv_module.nv_exports;}

f_['./pages/mini_video/common/js/wxs/is-bad-price.wxs'] = nv_require("p_./pages/mini_video/common/js/wxs/is-bad-price.wxs");
function np_1(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_price){if (typeof nv_price == 'string'){nv_price = nv_price.nv_replace(nv_getRegExp('^¥'),'')};var nv_fPrice = nv_parseFloat(nv_price);if (nv_isNaN(nv_fPrice) || nv_fPrice < 0)return(true);;return(false)});return nv_module.nv_exports;}

f_['./pages/mini_video/common/js/wxs/is-checked.wxs'] = nv_require("p_./pages/mini_video/common/js/wxs/is-checked.wxs");
function np_2(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_list,nv_id){return(nv_list.nv_indexOf(nv_id) > -1)});return nv_module.nv_exports;}

f_['./pages/mini_video/common/js/wxs/set-btn-info.wxs'] = nv_require("p_./pages/mini_video/common/js/wxs/set-btn-info.wxs");
function np_3(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_info){var nv_result = ({nv_text:'',nv_price:nv_info || '',});if (nv_info && nv_info.nv_indexOf('¥') > 0){var nv_arr = nv_info.nv_split('¥');nv_result.nv_text = nv_arr[(0)];nv_result.nv_price = '¥' + nv_arr[(1)]};return(nv_result)});return nv_module.nv_exports;}

f_['./pages/mini_video/common/js/wxs/set-btn-width.wxs'] = nv_require("p_./pages/mini_video/common/js/wxs/set-btn-width.wxs");
function np_4(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_buttonInfo){if (nv_buttonInfo && nv_buttonInfo.nv_main && nv_buttonInfo.nv_main.nv_show && nv_buttonInfo.nv_main.nv_action == 'jx_buy')return('flex_big');;return('')});return nv_module.nv_exports;}

f_['./pages/mini_video/common/js/wxs/set-image-style.wxs'] = nv_require("p_./pages/mini_video/common/js/wxs/set-image-style.wxs");
function np_5(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_imgUrl,nv_opt){nv_opt = nv_opt || ({});var nv_usePx = nv_opt.nv_usePx;var nv_widthFixed = nv_opt.nv_width;var nv_heightFixed = nv_opt.nv_height;var nv_width = '';var nv_height = '';var nv_style = '';var nv_jfsImgExp = nv_getRegExp('jfs/');var nv_itemImgExp = nv_getRegExp('com/n\x5cd{1,2}/');var nv_jfsImg = nv_jfsImgExp.nv_test(nv_imgUrl);var nv_itemImg = nv_itemImgExp.nv_test(nv_imgUrl);var nv_imgSizeExp = '';var nv_regArr = [];if (nv_jfsImg){nv_imgSizeExp = nv_getRegExp('/s(\x5cd{1,3})x(\x5cd{1,3})_jfs/');nv_regArr = nv_imgSizeExp.nv_exec(nv_imgUrl) || []} else if (nv_itemImg){nv_imgSizeExp = nv_getRegExp('com/n\x5cd{1,2}/s(\x5cd{1,3})x(\x5cd{1,3})');nv_regArr = nv_imgSizeExp.nv_exec(nv_imgUrl) || []};if (nv_regArr.nv_length > 2){nv_width = nv_regArr[(1)] || '';nv_height = nv_regArr[(2)] || '';if (nv_widthFixed && nv_heightFixed){nv_width = nv_widthFixed;nv_height = nv_heightFixed} else if (nv_widthFixed){nv_height = nv_widthFixed / nv_width * nv_height;nv_width = nv_widthFixed} else if (nv_heightFixed){nv_width = nv_heightFixed / nv_height * nv_width;nv_height = nv_heightFixed};if (nv_width && nv_height){var nv_unit = 'rpx';if (nv_usePx){nv_unit = 'px';nv_width = nv_width * 1 / 2;nv_height = nv_height * 1 / 2};nv_width += nv_unit;nv_height += nv_unit;nv_style = 'width:' + nv_width + ';height:' + nv_height + ';'}};return(nv_style)});return nv_module.nv_exports;}

f_['./pages/mini_video/common/js/wxs/set-price-mark.wxs'] = nv_require("p_./pages/mini_video/common/js/wxs/set-price-mark.wxs");
function np_6(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_priceStr){var nv_markExp = nv_getRegExp('^¥((\x5cd|\x5c.)+)');var nv_mark = '';var nv_price = nv_priceStr;if (nv_markExp.nv_test(nv_priceStr)){nv_mark = '¥';var nv_regArr = nv_markExp.nv_exec(nv_priceStr) || [];nv_price = nv_regArr[(1)]};return(({nv_mark:nv_mark,nv_price:nv_price,}))});return nv_module.nv_exports;}

f_['./pages/mini_video/common/js/wxs/set-price.wxs'] = nv_require("p_./pages/mini_video/common/js/wxs/set-price.wxs");
function np_7(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_price,nv_decimalPlaces){var nv_fPrice = nv_parseFloat(nv_price);if (nv_isNaN(nv_fPrice)){return(({nv_whole:nv_price,nv_int:nv_price,nv_decimal:'',}))};if (typeof nv_decimalPlaces == 'undefined'){nv_decimalPlaces = 2};var nv_sPrice = nv_fPrice.nv_toFixed(nv_decimalPlaces);var nv_aPrice = nv_sPrice.nv_split('.');return(({nv_whole:nv_sPrice,nv_int:nv_aPrice[(0)],nv_decimal:nv_aPrice[(1)] || '',nv_float:nv_fPrice,}))});return nv_module.nv_exports;}

f_['./pages/mini_video/common/js/wxs/slice-arr.wxs'] = nv_require("p_./pages/mini_video/common/js/wxs/slice-arr.wxs");
function np_8(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_arr,nv_start,nv_end){return(nv_arr.nv_slice(nv_start,nv_end))});return nv_module.nv_exports;}

f_['./pages/mini_video/common/wxs/is-bad-price.wxs'] = nv_require("p_./pages/mini_video/common/wxs/is-bad-price.wxs");
function np_9(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_price){if (typeof nv_price == 'string'){nv_price = nv_price.nv_replace(nv_getRegExp('^¥'),'')};var nv_fPrice = nv_parseFloat(nv_price);if (nv_isNaN(nv_fPrice) || nv_fPrice < 0)return(true);;return(false)});return nv_module.nv_exports;}

f_['./pages/mini_video/common/wxs/set-image-style.wxs'] = nv_require("p_./pages/mini_video/common/wxs/set-image-style.wxs");
function np_10(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_imgUrl,nv_opt){nv_opt = nv_opt || ({});var nv_usePx = nv_opt.nv_usePx;var nv_widthFixed = nv_opt.nv_width;var nv_heightFixed = nv_opt.nv_height;var nv_width = '';var nv_height = '';var nv_style = '';var nv_jfsImgExp = nv_getRegExp('jfs/');var nv_itemImgExp = nv_getRegExp('com/n\x5cd{1,2}/');var nv_jfsImg = nv_jfsImgExp.nv_test(nv_imgUrl);var nv_itemImg = nv_itemImgExp.nv_test(nv_imgUrl);var nv_imgSizeExp = '';var nv_regArr = [];if (nv_jfsImg){nv_imgSizeExp = nv_getRegExp('/s(\x5cd{1,3})x(\x5cd{1,3})_jfs/');nv_regArr = nv_imgSizeExp.nv_exec(nv_imgUrl) || []} else if (nv_itemImg){nv_imgSizeExp = nv_getRegExp('com/n\x5cd{1,2}/s(\x5cd{1,3})x(\x5cd{1,3})');nv_regArr = nv_imgSizeExp.nv_exec(nv_imgUrl) || []};if (nv_regArr.nv_length > 2){nv_width = nv_regArr[(1)] || '';nv_height = nv_regArr[(2)] || '';if (nv_widthFixed && nv_heightFixed){nv_width = nv_widthFixed;nv_height = nv_heightFixed} else if (nv_widthFixed){nv_height = nv_widthFixed / nv_width * nv_height;nv_width = nv_widthFixed} else if (nv_heightFixed){nv_width = nv_heightFixed / nv_height * nv_width;nv_height = nv_heightFixed};if (nv_width && nv_height){var nv_unit = 'rpx';if (nv_usePx){nv_unit = 'px';nv_width = nv_width * 1 / 2;nv_height = nv_height * 1 / 2};nv_width += nv_unit;nv_height += nv_unit;nv_style = 'width:' + nv_width + ';height:' + nv_height + ';'}};return(nv_style)});return nv_module.nv_exports;}

f_['./pages/mini_video/components/add-cart/add-cart.wxml']={};
f_['./pages/mini_video/components/add-cart/add-cart.wxml']['actionType'] =f_['./pages/mini_video/common/js/wxs/action-type.wxs'] || nv_require("p_./pages/mini_video/common/js/wxs/action-type.wxs");
f_['./pages/mini_video/components/add-cart/add-cart.wxml']['actionType']();

f_['./pages/mini_video/components/floating/floating.wxml']={};
f_['./pages/mini_video/components/floating/floating.wxml']['isBadPrice'] =f_['./pages/mini_video/common/wxs/is-bad-price.wxs'] || nv_require("p_./pages/mini_video/common/wxs/is-bad-price.wxs");
f_['./pages/mini_video/components/floating/floating.wxml']['isBadPrice']();
f_['./pages/mini_video/components/floating/floating.wxml']['price'] =f_['./common/wxs/price.wxs'] || nv_require("p_./common/wxs/price.wxs");
f_['./pages/mini_video/components/floating/floating.wxml']['price']();

f_['./pages/mini_video/components/go-buy/go-buy.wxml']={};
f_['./pages/mini_video/components/go-buy/go-buy.wxml']['actionType'] =f_['./pages/mini_video/common/js/wxs/action-type.wxs'] || nv_require("p_./pages/mini_video/common/js/wxs/action-type.wxs");
f_['./pages/mini_video/components/go-buy/go-buy.wxml']['actionType']();
f_['./pages/mini_video/components/go-buy/go-buy.wxml']['setBtnWidth'] =f_['./pages/mini_video/common/js/wxs/set-btn-width.wxs'] || nv_require("p_./pages/mini_video/common/js/wxs/set-btn-width.wxs");
f_['./pages/mini_video/components/go-buy/go-buy.wxml']['setBtnWidth']();

f_['./pages/mini_video/components/price-chart/price-chart.wxml']={};
f_['./pages/mini_video/components/price-chart/price-chart.wxml']['price'] =f_['./common/wxs/price.wxs'] || nv_require("p_./common/wxs/price.wxs");
f_['./pages/mini_video/components/price-chart/price-chart.wxml']['price']();

f_['./pages/mini_video/components/price/price.wxml']={};
f_['./pages/mini_video/components/price/price.wxml']['imgStyle'] =f_['./pages/mini_video/common/wxs/set-image-style.wxs'] || nv_require("p_./pages/mini_video/common/wxs/set-image-style.wxs");
f_['./pages/mini_video/components/price/price.wxml']['imgStyle']();
f_['./pages/mini_video/components/price/price.wxml']['isBadPrice'] =f_['./pages/mini_video/common/wxs/is-bad-price.wxs'] || nv_require("p_./pages/mini_video/common/wxs/is-bad-price.wxs");
f_['./pages/mini_video/components/price/price.wxml']['isBadPrice']();
f_['./pages/mini_video/components/price/price.wxml']['price'] =f_['./common/wxs/price.wxs'] || nv_require("p_./common/wxs/price.wxs");
f_['./pages/mini_video/components/price/price.wxml']['price']();

f_['./pages/mini_video/components/sku-layer/sku-added-service/sku-added-service.wxml']={};
f_['./pages/mini_video/components/sku-layer/sku-added-service/sku-added-service.wxml']['isChecked'] =f_['./pages/mini_video/common/js/wxs/is-checked.wxs'] || nv_require("p_./pages/mini_video/common/js/wxs/is-checked.wxs");
f_['./pages/mini_video/components/sku-layer/sku-added-service/sku-added-service.wxml']['isChecked']();
f_['./pages/mini_video/components/sku-layer/sku-added-service/sku-added-service.wxml']['setPrice'] =f_['./pages/mini_video/common/js/wxs/set-price.wxs'] || nv_require("p_./pages/mini_video/common/js/wxs/set-price.wxs");
f_['./pages/mini_video/components/sku-layer/sku-added-service/sku-added-service.wxml']['setPrice']();

f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']={};
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['setPrice'] =f_['./pages/mini_video/common/js/wxs/set-price.wxs'] || nv_require("p_./pages/mini_video/common/js/wxs/set-price.wxs");
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['setPrice']();
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['sliceArr'] =f_['./pages/mini_video/common/js/wxs/slice-arr.wxs'] || nv_require("p_./pages/mini_video/common/js/wxs/slice-arr.wxs");
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['sliceArr']();
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['actionType'] =f_['./pages/mini_video/common/js/wxs/action-type.wxs'] || nv_require("p_./pages/mini_video/common/js/wxs/action-type.wxs");
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['actionType']();
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['imgStyle'] =f_['./pages/mini_video/common/js/wxs/set-image-style.wxs'] || nv_require("p_./pages/mini_video/common/js/wxs/set-image-style.wxs");
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['imgStyle']();
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['setPriceMark'] =f_['./pages/mini_video/common/js/wxs/set-price-mark.wxs'] || nv_require("p_./pages/mini_video/common/js/wxs/set-price-mark.wxs");
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['setPriceMark']();
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['isBadPrice'] =f_['./pages/mini_video/common/js/wxs/is-bad-price.wxs'] || nv_require("p_./pages/mini_video/common/js/wxs/is-bad-price.wxs");
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['isBadPrice']();
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['setBtnInfo'] =f_['./pages/mini_video/common/js/wxs/set-btn-info.wxs'] || nv_require("p_./pages/mini_video/common/js/wxs/set-btn-info.wxs");
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['setBtnInfo']();
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['setBtnWidth'] =f_['./pages/mini_video/common/js/wxs/set-btn-width.wxs'] || nv_require("p_./pages/mini_video/common/js/wxs/set-btn-width.wxs");
f_['./pages/mini_video/components/sku-layer/sku-layer.wxml']['setBtnWidth']();

f_['./pages/mini_video/components/title/title.wxml']={};
f_['./pages/mini_video/components/title/title.wxml']['imgStyle'] =f_['./pages/mini_video/common/wxs/set-image-style.wxs'] || nv_require("p_./pages/mini_video/common/wxs/set-image-style.wxs");
f_['./pages/mini_video/components/title/title.wxml']['imgStyle']();

var x=['./pages/mini_video/common/toast-coupon/toast-coupon.wxml'];d_[x[0]]={}
d_[x[0]]["toast-coupon"]=function(e,s,r,gg){
var z=gz$gwx64_1()
var b=x[0]+':toast-coupon'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mini_video/common/toast-coupon/toast-coupon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx64_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/common/toast-coupon/toast-coupon.wxml'] = [$gwx64, './pages/mini_video/common/toast-coupon/toast-coupon.wxml'];else __wxAppCode__['pages/mini_video/common/toast-coupon/toast-coupon.wxml'] = $gwx64( './pages/mini_video/common/toast-coupon/toast-coupon.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/constants/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.apiUrlMap={skuLayerInfo:"https://wqitem.jd.com/itemv3/wxalayer",verifyAuthUser:"https://wq.jd.com/vipplus/VerifyAuthUser",switchPin:"https://wq.jd.com/pinbind/switchAccount",obtainfterDiscountCoupons:"https://wq.jd.com/pdc/sxst/multidraw",queryPinStatus:"https://wq.jd.com/pinbind/QueryPinStatus",addCart:"https://wq.jd.com/deal/mshopcart/addcmdy",addCardList:"https://wqjsf.jd.com/giftcardsoaCartService/addCart"};
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/constants/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/constants/ump-config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e={BIZ_MINI:2064,BIZ_ID:2064,skuLayerInfo:1,obtainfterDiscountCoupons:2,addCart:3};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/constants/ump-config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/constants/ump-helper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.umpHelper=exports.BIZ_ID=void 0;var e=function(e){return e&&e.__esModule?e:{default:e}}(require("@biz/ump-helper")),r=require("../../../../common/fe_report/usability.js"),t=exports.BIZ_ID=2064;exports.umpHelper=new e.default(t,{umpFn:function(e){(0,r.umpBiz)(e)},pageOperations:{miniDetailViewed:4},exceptionOperations:{empty:300}});
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/constants/ump-helper.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/grayscale/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t="develop"===getApp().env?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action";exports.baseApi=t;exports.FUCTIONID_MAP={"/itemv3/wxalayer":{functionId:"mini_detail_switch",templateId:"mini_fp_01"},"/pdc/sxst/multidraw":{functionId:"mini_detail_batch_draw_coupon"},"/deal/mshopcart/addcmdy":{functionId:"deal_mshopcart_addCmdy"}},exports.FASTEN_ID={mini_detail_switch:"1811d",deal_mshopcart_addCmdy:"d23de"},exports.DEVICE_MARK=["mini_detail_switch","deal_mshopcart_addCmdy"];
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/grayscale/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/grayscale/data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.changeData={_grayList:["/deal/mshopcart/addcmdy","/pdc/sxst/multidraw","/itemv3/wxalayer"],get grayList(){return this._grayList},set grayList(t){this._grayList=t}};
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/grayscale/data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/js/base/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.cancelCollection=exports.collection=exports.mainDetail=void 0;var e=require("./const.js"),o=e.baseUrl+"/mini/ware/general/primary/info",r=e.baseUrl+"/mini/ware/event/favCommAdd",i=e.baseUrl+"/mini/ware/event/favCommDel";exports.mainDetail=o,exports.collection=r,exports.cancelCollection=i;
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/js/base/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/js/base/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e="develop"===getApp().env?"https://beta-api.m.jd.com":"https://api.m.jd.com";exports.baseUrl=e;
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/js/base/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/js/base/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.cancelCollectionData=exports.collectionData=exports.detail=void 0;var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(e[o]=i[o])}return e},t=require("../../../../../common/request/request.js"),i=require("../../../../../common/user_info.js"),o=require("./api.js"),n=require("../../../../../common/visitkey"),r="2064",a={PRIMARYINFO:6,FAVCOMMMADD:7,FAVCOMMDEL:8},c=getApp();exports.detail=function(){var d=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},s={templateId:"mini_fp_01",source:"wxaitem",platform:2,locationId:(0,i.getAddress)().areaId,clientType:getApp().webpSupport?"pg_android":"pg_apple"};return new Promise(function(i,p){t.request.get({url:o.mainDetail,data:{functionId:"mini_detail_primary",appid:"wx_mini_detail",loginType:11,uuid:(0,n.checkVisitKey)(),body:JSON.stringify(e({},s,d)),xAPIScval2:c&&c.appType||"wx"},ump:{bizId:r,opId:a.PRIMARYINFO,errBizId:r,errOpId:a.PRIMARYINFO,reportHook:function(e){return-1!==[0,800].indexOf(+e.code)?{code:0,message:e.message}:{code:e.code,message:e.message}}},channel:"http-direct",eidReport:!0,color:!0,verifyCode:"1811d"}).then(function(e){var t=e.body;0==t.code||800==t.code?i(t):p(t)}).catch(function(e){var t=e.code;e.message,p(t)})})},exports.collectionData=function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise(function(d,s){t.request.get({url:o.collection,data:{functionId:"mini_detail_fav_comm_add",appid:"wx_mini_detail",uuid:(0,n.checkVisitKey)(),loginType:11,body:JSON.stringify(e({},i)),xAPIScval2:c&&c.appType||"wx"},ump:{bizId:r,opId:a.FAVCOMMMADD,errBizId:r,errOpId:a.FAVCOMMMADD,reportHook:function(e){return-1!==[0,2,302].indexOf(+e.code)?{code:0,message:e.message}:{code:e.code,message:e.message}}},channel:"http-direct"}).then(function(e){var t=e.body;d(t)}).catch(function(e){var t=e.code;e.message,s(t)})})},exports.cancelCollectionData=function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise(function(d,s){t.request.get({url:o.cancelCollection,data:{functionId:"mini_detail_fav_comm_del",appid:"wx_mini_detail",uuid:(0,n.checkVisitKey)(),loginType:11,body:JSON.stringify(e({},i)),xAPIScval2:c&&c.appType||"wx"},ump:{bizId:r,opId:a.FAVCOMMDEL,errBizId:r,errOpId:a.FAVCOMMDEL,reportHook:function(e){return-1!==[0].indexOf(+e.code)?{code:0,message:e.message}:{code:e.code,message:e.message}}},channel:"http-direct"}).then(function(e){var t=e.body;d(t)}).catch(function(e){var t=e.code;e.message,s(t)})})},console.log("mainDetail",o.mainDetail,t.request);
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/js/base/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/js/behaviors/popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=Behavior({behaviors:[],properties:{popupLayerObj:Object},data:{isShowPopup:!1,isShowPopupAnim:!1},observers:{popupLayerObj:function(e){this.observeFlagChange(e&&e.show)}},methods:{observeFlagChange:function(e){var o=this;e?(this.setData({isShowPopup:!0}),this.$setTimeout(function(){o.setData({isShowPopupAnim:!0})},100)):(this.setData({isShowPopupAnim:!1}),this.$setTimeout(function(){o.setData({isShowPopup:!1})},100))},onCloseLayer:function(){this.triggerEvent("onCloseLayer")}}});
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/js/behaviors/popup.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/js/behaviors/report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../util/util");exports.default=Behavior({methods:{report:function(r){var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,t=r.item,a=r.type,i=r.ptag,p=r.play_time,d=r.shopid,s=(0,e.getProp)(t,"domain.data.tpl"),n=(0,e.getProp)(t,"domain.data.skuInfo.skuId"),u=(0,e.getProp)(t,"domain.data.matId"),c={skuid:n,index:this.properties.itemIndex,itemid:9041==s?n:u,cid3:(0,e.getProp)(t,"domain.data.skuInfo.category")?(0,e.getProp)(t,"domain.data.skuInfo.category")[2]:"",broker_info:(0,e.getProp)(t,"domain.data.brokerInfo"),rec_broker:this.properties.rec_broker,page:(0,e.getProp)(t,"domain.data.page"),source:(0,e.getProp)(t,"domain.data.source"),card_type:(0,e.getProp)(t,"domain.data.tpl"),channel:this.properties.channel,position_type:""+a,play_time:p,shopid:d,source_rd:this.properties.source_rd},m={};for(var g in c)c[g]&&(m[g]=c[g]);console.log("params",m,c,this.properties),0==o?e.reporter.reportClick(i,m):e.reporter.reportExposure(i,m)}}});
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/js/behaviors/report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/js/handler/action.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function i(e,t){var i=t||{},r=i.svcplus,n=void 0===r?[]:r,u=i.ycServices,s=void 0===u?[]:u,o=i.extServices,a=void 0===o?[]:o,c={};if(s.length){var d=e.isVirtualSuit||e.isSuit?e.itemId||"":"",l=s.map(function(t){return[t.sku,"","","","",e.skuId,d,e.isVirtualSuit?"suitType:1":""].join(",")}).join("$");l&&Object.assign(c,{yccommlist:l})}if(a.length){var p=a.map(function(t){return[t.sku,"",e.buyNum||1,e.skuId,1===e.polyType?7:8,e.skuId,0==e.pid?"":e.pid,0].join(",")}).join("$");p&&Object.assign(c,{ybcommlist:p})}if(n.length){var f=e.isVirtualSuit||e.isSuit?e.itemId||"":"",m=n.map(function(t){return[t.sku,"","","","",e.skuId,f,e.isVirtualSuit?"suitType:1":""].join(",")}).join("$");m&&Object.assign(c,{jdhscommlist:m})}return c}function r(e,t){var n=(0,c.getUserAddressID)();return new s.default(function(s,c){var f={},m=void 0;e.isRelated?m=e.skuid:e.sku?m=e.sku:t.skuId&&(m=t.skuId);var h=[m,e.shopid||"",e.buyNum||1,e.isRelated?"":m,e.isRelated?4:1,0,0];e.str&&h.push(e.str),e.services&&(f=i({skuId:m,polyType:e.isRelated?4:1,isSuit:!!e.isRelated},e.services));var v=u({scene:2,reg:1,type:e.type||0,commlist:h.join(","),locationid:n.split("_").slice(0,3).join("-"),t:Math.random()},f);d.get("3c_shop","").then(function(i){var n=i.id||"";n&&(v.shopid=n),p.addCart(v).then(function(i){var n=i.errId,u="";if("0"==n){var d=1*i.cart.mainSkuNum;l.ENV.isPingouXcx||o.default.JD.cookie.set("cartNum",d,43200),s(d)}else"8968"==n?u="商品数量最大超过200":"8969"==n?u=i.errMsg||"加入失败，您的购物车已满":"13"==n?a.doLogin().then(function(){r(e,t).then(function(e){s(e)}).catch(function(e){var t=e.code,i=e.message;c({code:t,message:i})})}).catch(function(e,t){c({message:"用户未登录",code:13})}):u="添加失败，请稍后再试";u&&c({message:u,code:n})}).catch(function(e){var t=e.code,i=e.message;c({code:t,message:i})})})})}function n(){return p.verifyAuthUrl().then(function(e){return 0==e.retcode?s.default.resolve(e):s.default.reject({code:e.retcode})}).catch(function(e){var t=e.code,i=e.message;return s.default.reject({code:t,message:i})})}Object.defineProperty(exports,"__esModule",{value:!0});var u=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var r in i)Object.prototype.hasOwnProperty.call(i,r)&&(e[r]=i[r])}return e};exports.getServicesCommList=i,exports.addCart=r,exports.getTuanStatus=function(e){var t=e.skuId,i=e.activeId,r=e.tuanId,n=e.nickname,u=e.headUrl,a=e.isNewerSingleTuan,c=e.isCpsNoTuan;return f?s.default.reject({isHold:!0}):(f=!0,new s.default(function(e,s){if(!t)return f=!1,void s();var d={client_id:100,sku_id:t,tuan_id:r||0,active_id:i||0,nickname:n||"",headUrl:u||"",isCpsNoTuan:c||0,orderId:0,jointype:0,platform:l.ENV.isQQXCX?11:l.ENV.isPingouXcx?9:4,callback:"getTuanStatusCb",app_id:getApp().appId||0};a&&(d.isNewerSingleTuan=a);var m=o.default.JD.cookie.get("item_orderchannel");m&&(m=JSON.parse(m)).cubeinvite&&m.cubeinvite.value&&(d=Object.assign(d,{from:"cubeinvite_"+m.cubeinvite.value})),p.pingouTuanStatus(d).then(function(t){0==t.iRet?(f=!1,e(t)):(f=!1,s({}))}).catch(function(e){var t=e.code,i=e.message;f=!1,s({code:t,message:i})})}))},exports.getNewerTuanSwitch=function(){return p.getNewerTuanSwitch().then(function(e){return"1"==((0,l.getProp)(e,"data.0")||{}).riskSwitch})},exports.initSuit=function(e){var t={promoteArray:[],promotePacks:[]};return p.suitInfo({skuId:e.skuId,jdCategory:e.jdCategory}).then(function(i){var r=i;if(!r||!r.suit||200!=r.suit.status||!r.suit.data)return t;var n=(e.curSelectedText||"").split("，"),u={name:"优惠套装",title:"",content:[]},s=[],o=0,a={type:0,sku:e.skuId,name:e.skuName,num:1,img:(0,l.getProp)(e,"focusImages.0")||"",choose:n.join(" "),link:"",finalPrice:e.jdPrice},c=r.suit.data.packList,d={},p={},f={},m=[],h={},v={};if(!c||!c.length)return t;for(var g=0,k=c.length;g<k;g++)if(1!=(p=c[g]).suitType&&(p.packPrice=p.packPrice||{},f={},m=[],d=p.poolList,o=Math.max(o,p.baseSuitDiscount),f.reid=p.packId,f.price=p.packPromotionPrice.toFixed(2),f.dis=p.baseSuitDiscount.toFixed(2),f.mprice=(p.baseSuitDiscount+p.packPromotionPrice).toFixed(2),f.item=[a],!(f.dis<=0||f.price<=0||f.mprice<=0))){m.push(p.packId),m.push(e.skuId);for(var j=d.length,y=0;y<j;y++)if(1==(h=d[y]||{}).selectState){var I=(h.colorList||[]).filter(function(e){return e&&e.skuId}),S=I.length;if(!(S<1)){v=I[0],m.push(v.skuId),v.imgUrl="https://img14.360buyimg.com/n4/"+v.skuPicUrl;for(var b,P=[],x=0,N=h.saleNames.length;x<N;x++)b=h.saleNames[x],P.push(v[b]);f.item.push({type:1,sku:v.skuId,link:"",name:v.skuName,choose:P.join(" "),img:v.imgUrl,num:h.num,finalPrice:v.finalPrice,canChoose:S>1})}}f.cartid=m.join("_"),s.push(f)}return s.length<=0?t:(u.title="该商品有"+s.length+"款优惠套装",u.content=s,t.promoteArray=[u],t.promotePacks=r.suit.data,t)}).catch(function(e){return t})},exports.verifyAuth=function(){return p.verifyAuthUser().then(function(e){return-1==e.retcode?s.default.reject({message:"系统错误"}):1!=e.status&&0==e.retcode||2==e.retcode||4==e.retcode?n().then(function(t){return 0==t.retcode&&(/^https:/.test(t.redirect)?e.url=t.redirect:/^http:/.test(t.redirect)?e.url=t.redirect.replace(/^http:/,"https:"):e.url="https:"+t.redirect),s.default.resolve(e)}).catch(function(t){return s.default.resolve(e)}):s.default.resolve(e)})},exports.verifyAuthUrl=n;var s=t(require("../../../../../libs/promise.min.js")),o=t(require("../../../../../common/wxcontext.js")),a=e(require("../../../../../common/login/loginv1")),c=require("../../../../../common/userinfo_wqvue"),d=e(require("../../../../../common/localStorage.js")),l=require("../util/util.js"),p=e(require("../model/base-model.js")),f=!1;
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/js/handler/action.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/js/handler/organize.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){var n={index:[],text:[],skuList:[]};return(arguments.length>1&&void 0!==arguments[1]?arguments[1]:[]).forEach(function(u){u.buttons&&u.buttons.forEach(function(u,o){(u.skuList&&u.skuList.findIndex(function(n){return n==t}))>-1&&(n.index.push(o),n.text.push(u.text),n.skuList.push(u.skuList))})}),n}function n(t){return t&&t.length?1==t.length?t[0]:t.reduce(function(t,n){var u=new Set(n);return t.filter(function(t){return u.has(t)})}):[]}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getCurrentSelect=t,exports.getChoosedSku=function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],u=[];n.forEach(function(n,o){n.buttons&&n.buttons.forEach(function(n){n.text==t[o]&&(u=u.concat(n.skuList))})});var o={};u.forEach(function(t){o[t]?o[t]+=1:o[t]=1});for(var e in o)if(o[e]==n.length)return e},exports.getPropSkuMap=function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],u={};return n[0]&&n[0].buttons&&n[0].buttons.forEach(function(o){o&&o.skuList&&o.skuList.forEach(function(o){var e=t(o,n).text;u[e.join("，")]=o})}),u},exports.handlePropsDisabled=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],u=arguments[1];t.forEach(function(o,e){var i=[];u&&u.skuList&&u.skuList.forEach(function(t,n){n!=e&&i.push(t)});var r=n(i);o.buttons&&o.buttons.map(function(o,i){1==t.length?o.disabled=!1:u.index[e]==i?o.disabled=!1:n([r,o.skuList]).length>0?o.disabled=!1:o.disabled=!0})})},exports.getIsTuanOfFriend=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(1!=t.length)return!1;var n=t[0]||{},u=n.tuanId,o=n.activeId,e=getCurrentPages(),i=e[e.length-1];if(i&&i.$query){var r=i.$query,s=r.activeid,a=r.tuanid;if(s&&a&&(""+s).trim()==o&&(""+a).trim()==u)return!0}return!1},exports.formatCoupons=function(t){var n=t[0],u=void 0,o=["京券","东券","运费券"];if(u=211==n.labelTxt||212==n.labelTxt?"京享礼金券":2===n.couponKind||3===n.couponKind?"店铺"+o[n.couponType]:o[n.couponType],"3"==n.couponStyle){if(n.discountValue&&n.discountValue.info&&n.discountValue.info.length)return n.discountValue.info.length>1?n.discountValue.info.sort(function(t,n){return t.discountp-n.discountp}).map(function(t){return t.discountp}).join("/")+"折":"满"+n.discountValue.info[0].quota+"享"+n.discountValue.info[0].discountp+"折"}else{if(n.quotaYuan>0&&2!=n.couponType)return"满"+n.quotaYuan+"减"+n.discountYuan;if(0==n.quotaYuan||2==n.couponType)return n.discountYuan+"元"+u}return""};
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/js/handler/organize.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/js/handler/user-info-action.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function n(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:521194460,t={isDefault:!1,isPerfect:!1,isBind:!1,isSwitch:!1,url:""};return o.queryPinStatus(e).then(function(e){if(e&&0===e.errcode){var n=e.state;t.isDefault=1===n||2===n,t.isPerfect=1===n,t.isBind=2===n||4===n,t.isSwitch=3===n&&1===e.defaultFlag,t.url=e.url,t.json=e}return t}).catch(function(e){var t=e.code,n=e.message;return i.default.reject({code:t,message:n})})}function s(e,t){return o.switchPin({expectPin:(0,a.base64encode)(encodeURIComponent(e)),rurl:t}).then(function(e){return 0==e.retcode?i.default.resolve({code:0,message:"切换成功"}):i.default.reject({code:e.retcode,message:e.errmsg})}).catch(function(e){var t=e.code,n=e.message;return i.default.reject({code:t,message:n})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getPinStatus=n,exports.checkPinStatus=function(e){var t=e.loginText||"您当前登录的是临时账号，为了您的资产安全，请先登录京东账号",o=e.switchText||"您当前登录的是临时账号，为了您的资产安全，先切换至您的京东账号",a=e.sceneId||(r.ENV.isPingouXcx?"711394781":"521194460"),l=e.pageUrl||"/pages/item/detail/detail",f=e.skuId,d=e.instance||this;return new i.default(function(e,i){n().then(function(n){var m=n.json,g=void 0===m?{}:m;1==g.defaultFlag?1==g.state||2==g.state||4==g.state?c.default.showModal({title:"温馨提示",content:t,showCancel:!0,confirmText:"去登录",confirmColor:"#E93B3D",success:function(e){e.confirm&&(0,r.gotoUrl)(d,{url:"/pages/my_pages/accountv2/index",params:{returnUrl:encodeURIComponent("/pages/item/detail/detail?sku="+f),sceneid:a,ptag:(r.ENV.isPingouXcx,"138268.6.21"),navBackType:"navigateBack"}})},fail:function(){i({status:!1})}}):3==g.state&&c.default.showModal({title:"温馨提示",content:o,showCancel:!0,confirmText:"去切换",confirmColor:"#E93B3D",success:function(t){if(t.confirm){var n=g.pinList.find(function(e){return 0==e.defaultFlag}),i=n?n.pin:"";s(i,l+"?sku="+f).then(function(t){e({status:!0,pin:i})}).catch(function(e){u.show({icon:"none",content:e&&e.message||"切换失败，请稍后重试",page:d})})}},fail:function(){i({status:!1})}}):e({status:!0,pin:g.pin||""})}).catch(function(e){i({status:!1,message:e.message||""})})})};var i=t(require("../../../../../libs/promise.min.js")),o=e(require("../model/base-model.js")),a=require("../../../../../common/base64/base64"),r=require("../util/util.js"),c=t(require("../../../../../common/wxcontext")),u=e(require("../../../../../common/toast/toast.js"));
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/js/handler/user-info-action.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/js/model/base-model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){return(0,i.default)({api:"awardcoupon",param:{seqno:e,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"retcode",loginCode:"2"},{reportHook:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.retcode,r=e.msg,n=void 0===r?"":r;return n=n.replace(",","，"),{code:t,message:n}}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})}function r(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],o=arguments[1],i=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],d=[],c=[],s=[];e.forEach(function(e){var t=e.roleId,r=e.encryptedKey,n=e.token,o=e.activeName,a=e.level,i=e.from,u=e.couponValue;if(o&&a)d.push({active:o,level:a,couponkey:r,couponKey:r,token:n});else if("butie"==i)s.push({seqno:r,couponValue:u});else{try{""!=n&&void 0!=n&&null!=n||console.log("主接口下发的roleId、encryptedKey、token参数有空值")}catch(e){}""==n||void 0==n||null==n||c.push({ruleid:1*t,couponkey:r,ruleId:1*t,couponKey:r,token:n})}});var l=[],f={success:!1,successList:[],failList:[]};return d.length||c.length?l.push(n({activeinfo:d,couponinfo:c,skuid:o})):l.push(u.default.resolve()),s.length&&l.push(t(s[0].seqno)),u.default.all(l).then(function(t){var n=a(t,2),u=n[0],d=(u=void 0===u?{}:u).body,c=n[1];if(i&&(d&&2==d.ret||c&&2==c.retcode))return p.doLogin({loginColor:{biz:"golden-trade"}}).then(function(){console.log("登陆态打通方法执行了"),r(e,o,!1)});if(d){var l=d.ret,m=d.coupon,g=void 0===m?[]:m,v=d.active,h=void 0===v?[]:v;f.success=0===l,g.forEach(function(t){var r=0===t.ret;e.forEach(function(e,n){e.encryptedKey===t.couponKey&&f[r?"successList":"failList"].push({desc:e.couponValue,index:n})})}),h.forEach(function(t){var r=0===t.ret&&t.bingolevel>0;e.forEach(function(e,n){e.encryptedKey===t.couponKey&&f[r?"successList":"failList"].push({desc:e.couponValue,index:n})})})}return c&&(f.success=f.success||0==c.retcode,f[f.success?"successList":"failList"].push({desc:s[0].couponValue,index:0})),f},function(e){e.code,e.msg;return u.default.resolve(f)})}function n(e){var t=e.activeinfo,r=e.couponinfo,n=e.skuid,o={url:l.apiUrlMap.obtainfterDiscountCoupons,method:"POST",data:{source:"shangxiang",isPg:1,skuId:n,activeInfo:JSON.stringify(t),couponInfo:JSON.stringify(r)},ump:{key:"wq.webmonitor.wxapp_fe.mini_video.multidraw",bizId:"2064",opId:"2",errBizId:"2064",errOpId:"5",reportHook:function(e){var t=Number(e.ret);return[0,2,101,103,104,147,761,1e3,2001].indexOf(t)>=0?{code:0,message:"成功"}:{code:t,message:"异常"}}},channel:"http-direct"};return(0,f.request)(o)}function o(e){if(0==e.length)return"";var t=e.replace(/&amp;/g,"&");return t=t.replace(/&lt;/g,"<"),t=t.replace(/&gt;/g,">"),t=t.replace(/&nbsp;/g," "),t=t.replace(/&#39;/g,"'"),t=t.replace(/&quot;/g,'"'),t=t.replace(/&hellip;/g,"..."),t=t.replace(/&ldquo;/g,'"'),t=t.replace(/&rdquo;/g,'"'),t=t.replace(/&cap;/g,"∩")}Object.defineProperty(exports,"__esModule",{value:!0});var a=function(){function e(e,t){var r=[],n=!0,o=!1,a=void 0;try{for(var i,u=e[Symbol.iterator]();!(n=(i=u.next()).done)&&(r.push(i.value),!t||r.length!==t);n=!0);}catch(e){o=!0,a=e}finally{try{!n&&u.return&&u.return()}finally{if(o)throw a}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}();exports.getItemInfo=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.sku,r=e.url,n=e.isInit,o=e.key,a=e.locShopId,l=e.fckr,f=e.isFromSkuLayer,m=e.readCache,v=e.urlParams,h=e.shareid,y=e.video_talent_id,C=e.video_exclusive_id,b=e.video_promotion_id;if(r){var x=(0,d.createURL)((r.indexOf("https:")<0?"https:"+r:r).replace("&areaid=&","&"),{datatype:"1",areaid:(0,c.getAddress)().areaId});return(0,i.default)({apiUrl:x}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})}var I={sku:t,callback:"skuInfoCB",source:"wxaitem",client:getApp().webpSupport?"pg_android":"pg_apple",areaid:(0,c.getAddress)().areaId,fckr:l,video_talent_id:y,video_exclusive_id:C,video_promotion_id:b};a&&(I.locShopId=a),o&&(I.key=encodeURIComponent(o)),!n&&f&&(I.isSwitchSku="1");var j=getCurrentPages(),k=j[j.length-1]||{},L=v||k.$query;if(L){var w=L.activeid,S=L.tuanid,_=L.topLiveId,N=L.shareid,D=L.liveMSTuanId,T=L.video_talent_id,A=L.video_exclusive_id,q=L.video_promotion_id;T&&A&&q&&(I.video_talent_id=T,I.video_exclusive_id=A,I.video_promotion_id=q),w&&S&&(I.activeid=w,I.tuanid=S),_&&n&&(I.topLiveId=_),D&&(I.liveMSTuanId=D),n&&N&&(I.shareid=N)}h&&(I.shareid=h);var P=L&&L.token,F=s.default.JD.cookie.get("wxsearch_token");if(getApp().isWXSearchScene&&(P||F)&&(I.wxsearchflag=1),n){var O=getApp().systemInfo;I.device_type=O.model}if(m&&g&&g[t]){var U=g[t];return g={},U}f||(I._frompt=1);var M=function(){return(0,i.default)({api:f?"skuLayerInfo":"itemInfo",param:I,isNeedLogin:!0,dontLoginBefore:!0,loginFailContinue:!0,returnCode:"domain.bizRetCode",loginCode:"13"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},R=p.getLoginPromise({mode:"silent"}).then(M,M);return g={},f||(g[t]=R),R},exports.itemAddFav=function(e,t){return(0,i.default)({api:"itemAddFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{commId:e,skuId:e,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.itemDelFav=function(e,t){return(0,i.default)({api:"itemDelFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{commId:e,skuId:e,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.activeDraw=function(e){var t=e.active,r=e.level;return(0,i.default)({api:"activeDraw",isNeedLogin:!0,returnCode:"ret",loginCode:"2",param:{ext:"hj:x",active:t,level:r,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.obtainFreeCoupon=function(e){var t=e.sceneid,r=e.key,n=e.roleid,o=e.roleId;return(0,i.default)({api:"obtainFreeCoupon",isNeedLogin:!0,returnCode:"code",loginCode:"600",param:{hj:"x",scene:t,key:r,roleid:n,roleId:o,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.jxNewerActiveDraw=function(e){var t=e.active,r=e.level;return(0,i.default)({api:"jxNewerActiveDraw",isNeedLogin:!0,returnCode:"retcode",loginCode:"2",param:{source:"shangxiang",active:t,level:r,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.obtainjxAppCoupon=function(e){var t=e.active,r=e.level;return(0,i.default)({api:"obtainjxAppCoupon",param:{active:t,level:r,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"retcode",loginCode:"2"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.awardcoupon=t,exports.batchDrawCoupons=r,exports.obtainfterDiscountCoupons=n,exports.verifyAuthUser=function(){return(0,i.default)({api:"verifyAuthUser",isNeedLogin:!0,returnCode:"retcode",loginCode:"13",param:{callback:"verifyAuth"}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.verifyAuthUrl=function(){return(0,i.default)({api:"verifyAuthUrl",isNeedLogin:!0,returnCode:"retcode",loginCode:"13",param:{scene:"weixin",bussinessType:"535",rurl:"/pages/item/detail/detail"}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.switchPin=function(e){var t=e.expectPin,r=e.rurl;return(0,i.default)({api:"switchPin",isNeedLogin:!0,returnCode:"retcode",loginCode:"13",param:{expectPin:t,fromtype:"x",sceneid:"521392394",atk:9,rurl:r,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.queryPinStatus=function(e){return(0,i.default)({api:"queryPinStatus",param:{source:d.ENV.isWxEnv?"2":"1",sceneid:e}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.guessYouLikeNew=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,i.default)({api:"guessYouLikeJd",param:e}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.usedWareRecommend=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.source=e.source||"WQ",(0,i.default)({api:"usedWareRecommend",param:e}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.specificInfo=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,i.default)({api:"specificInfo",param:e}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.addCart=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.t=(new Date).getTime(),(0,i.default)({api:"addCart",returnCode:"errId",loginCode:"13",param:e}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.addCardList=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,i.default)({api:"addCardList",noOtherParam:!0,isNeedLogin:!0,noToken:!0,param:e},{},!0).then(function(e){return e.body.success?u.default.resolve(!0):u.default.reject("添加失败，请稍后再试")},function(e){e.code;var t=e.msg;return u.default.reject(t)})},exports.getPpmsData=function(e){var t=null,r=/^(https*:){0,1}\/\/wq.360buyimg.com\/data\/ppms\/js\/ppms.pagev(\d+)\.jsonp$/i;return l.apiUrlMap[e]&&r.test(l.apiUrlMap[e])&&(t="showPageData"+l.apiUrlMap[e].match(r)[2]),(0,i.default)({api:e,param:{call:t||e+"_Cb"},expire:"3m"},{reportHook:function(t){return t.data&&t.data.length?{code:0}:{code:-1,message:"getPpmsData error"+e}}}).then(function(e){var t=e.body;return u.default.resolve(t.data)})},exports.shopAddFav=function(e,t){return(0,i.default)({api:"shopAddFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{venderId:e,shopId:t,callback:"shopAddFav",t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.shopDelFav=function(e,t){return(0,i.default)({api:"shopDelFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{venderId:e,shopId:t,callback:"shopDelFav",t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getCommentList=function(e,t,r,n,a){var d={version:"v2",sku:r,page:t+1,pagesize:10,sorttype:9==e?6:5,callback:"getCommentList"};return void 0!==e&&9!=e&&Object.assign(d,{score:e}),n&&Object.assign(d,{rid:n}),a&&Object.assign(d,{skucomment:1}),(0,i.default)({api:"getCommentList",param:d}).then(function(e){var t=e&&e.body||{};if("0"===t.errcode){var r={};if((t=t.result||{}).productCommentSummary&&t.comments){r.productCommentSummary=t.productCommentSummary;for(var n=[],a=0,i=t.comments.length;a<i;++a){var d=t.comments[a];d.content=o(d.content),n.push(d)}return r.comments=n,t.hotCommentTagStatistics&&(r.hotCommentTagStatistics=t.hotCommentTagStatistics),r.maxPage=t.maxPage,r}console.log("commentCallback Error:"+t),u.default.reject({code:-1,msg:"评论拉取失败"})}else console.log("commentCallback Error:"+t),u.default.reject({code:-1,msg:"评论拉取失败"})},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getFoldCommentList=function(e,t,r,n){var o={version:"v2",fold:1,sku:r,page:t+1,pagesize:10,score:e,callback:"getFoldCommentList"};return n&&Object.assign(o,{skucomment:1}),(0,i.default)({api:"getCommentList",param:o}).then(function(e){return e.body.result},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.pingouTuanStatus=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.t=Math.random(),(0,i.default)({api:"pingouTuanStatus",param:e,isNeedLogin:!0,returnCode:"iRet",loginCode:"2"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.jxLiveTuanStatus=function(e){var t=getCurrentPages()||[],r=((t[t.length-1]||{}).$query||{}).liveMSTuanId,n=void 0===r?"":r,o=(0,c.gUserData)()||{},a=o.wxAvatarUrl,s=o.avatarUrl,l=o.nickName,f=o.wxNickName,p={api:"jxLiveTuanStatus",param:{skuid:e,tuanid:n,headurl:a||s||"https://img12.360buyimg.com/img/s61x61_jfs/t1/102037/37/18162/13875/5e90412dEfdc5a301/95f4cea8639f36ab.png",nickname:f||l||"游客",platform:d.ENV.isPingouXcx?9:4,t:Math.random()},isNeedLogin:!0,returnCode:"ret",loginCode:1003};return m.systemInfo&&"qq"==m.systemInfo.AppPlatform&&(p.platform=11),(0,i.default)(p).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getNewerTuanSwitch=function(){return(0,i.default)({api:"getNewerTuanSwitch"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.commonRequest=function(e){var t=e.api,r=e.param;return(0,i.default)({api:t,param:r}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.addFamilyList=function(e){return(0,i.default)({api:"addFamilyList",param:{skuId:e,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"errcode",loginCode:"13"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.removeFamilyList=function(e){return(0,i.default)({api:"removeFamilyList",param:{skuId:e,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"errcode",loginCode:"13"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.createTuan=function(e){var t=e.skuId,r=e.activeId,n=e.venderId;return(0,i.default)({api:"createTuan",param:{skuId:t,activeId:r,venderId:n,callback:"gotoTuanCB",t:(new Date).getTime()},isNeedLogin:!0,returnCode:"errno",loginCode:"13"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getRecommendDaojiaSku=function(e){var t=(0,c.getAddress)(),r=t.coordinate,n=t.areaId,o=r.split(","),a=n.split("_");if(o.length<2||!e)return u.default.reject();var d={longitude:o[0],latitude:o[1],upc:e};return a.length>=2&&(d.cityId=n),(0,i.default)({api:"getRecommendDaojiaSku",param:d}).then(function(e){var t=e.body;return 0==t.errcode?t.result||{}:{}},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.suitInfo=function(e){var t={channel:4,methods:"suitv2",sku:e.skuId,cat:(e.jdCategory||[]).slice(0,3).join(","),area:(0,c.getAddress)().areaId};return(0,i.default)({api:"suitInfo",param:t,encoding:"GBK"},{reportHook:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=0;return e&&e.suit&&200==e.suit.status&&e.suit.data||(t=1),{code:t,message:e.error_msg}}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getNearLocShop=function(e,t,r){return(0,i.default)({api:"getNearLocShop",param:{shopgroupid:e,longitude:t,latitude:r}}).then(function(e){var t=e.body;if(0==t.errcode&&t.data&&t.data[0]){var r=t.data[0];return{locationid:r.addOneCode&&r.addSecCode?r.addOneCode+"-"+r.addSecCode+"-"+(r.addCode||0):"",id:r.storeId,name:r.storeName,addr:r.storeAddress,phone:r.phone}}return{}},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getShopListById=function(e){var t=e.venderid,r=e.shopgroupid,n=e.page,o=e.addressid,a=e.level;return(0,i.default)({api:"getShopListById",param:{venderid:t,shopgroupid:r,page:n,pagesize:10,addressid:o,level:a,callback:"getShopListById"}}).then(function(e){var t=e.body;if(0==t.errcode)return t.data},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.shopMemberCard=function(e){return(0,i.default)({api:"shopMemberCard",param:{brandId:e}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getCustomUrl=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,r=arguments[2]||{},n=r.svcplus,o=void 0===n?[]:n,a=r.ycServices,d=void 0===a?[]:a,s=r.extServices,l=void 0===s?[]:s;return(0,i.default)({api:"getCustomUrl",param:{skuId:e,skuNum:t,areaid:(0,c.getAddress)().areaId,ycServiceId:d.map(function(e){return e.sku}).join(","),ybServiceId:l.map(function(e){return e.sku}).join(","),homeServiceId:o.map(function(e){return e.sku}).join(","),client:2,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.getWantuanShareId=function(e,t){return(0,i.default)({api:"getWantuanShareId",isNeedLogin:!0,returnCode:"code",loginCode:"99",param:{skuId:e,activityId:t,biz:"item",t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})},exports.itemIsReserved=function(e){var t={api:"itemIsReserved",param:{skuId:e,t:Math.random()},isNeedLogin:!0,returnCode:"retCode",loginCode:"13"};return(0,i.default)(t).then(function(e){var t=e.body,r=(void 0===t?{}:t).reData,n=void 0===r?[]:r;return!(!n[0]||!n[0].isyuyue)},function(e){var t=e.code,r=e.msg;return u.default.reject({code:t,msg:r})})};var i=e(require("./fetch.js")),u=e(require("../../../../../libs/promise.min.js")),d=require("../util/util.js"),c=require("../../../../../common/userinfo_wqvue"),s=e(require("../../../../../common/wxcontext.js")),l=require("../../constants/api.js"),f=require("./request"),p=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../../../../common/login/loginv1")),m=getApp(),g=void 0;
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/js/model/base-model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/js/model/fetch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function r(e){var r=e.api,o=e.apiUrl,t=e.param,i=e.otherOpt,n=void 0===i?{}:i,d=e.encoding,u=e.dataType,l=e.expire,c=e.noToken,s={url:o||a.apiUrlMap[r],data:t,dataType:u||"",expire:l,noToken:c};return d&&(s.encoding=d),p.default[r]&&(s.ump={bizId:p.default.BIZ_MINI,opId:p.default[r],errBizId:p.default.BIZ_MINI,errOpId:2e3+p.default[r]}),s.ump&&n&&n.reportHook&&(s.ump.reportHook=n.reportHook),s}function o(e,r){var o=p.default[e];if(!o||!p.default.BIZ_ID)return!1;(0,l.umpBiz)({bizid:p.default.BIZ_ID,operation:"skuLayerInfo"==e?"51":o,result:r,message:"mini商详"+e+"接口上报：code="+r})}function t(e,a){var p=e.api,l=e.apiUrl,c=e.param,s=void 0===c?{}:c,f=e.dataType,m=e.encoding,g=e.isNeedLogin,v=void 0!==g&&g,I=e.dontLoginBefore,h=void 0!==I&&I,_=e.loginFailContinue,y=void 0!==_&&_,q=e.returnCode,L=void 0===q?"errCode":q,b=e.loginCode,k=void 0===b?"13":b,O=e.expire,T=void 0!==O&&O,B=e.noToken,C=void 0!==B&&B,x=e.noOtherParam,M=void 0!==x&&x,N=v&&!h?n.getLoginPromise():d.default.resolve({}),P=r({api:p,apiUrl:l,param:s,otherOpt:a,encoding:m,dataType:f,expire:T,noToken:C,noOtherParam:M});return N.then(function(){return i.request.get(P).then(function(e){var r=e.body,i=e.header,d={body:r,header:i};if(v&&(0,u.getProp)(r,L)==k)return y?n.doLogin().then(function(){return t({api:p,param:s,isNeedLogin:!1},a,!0)}).catch(function(){return t({api:p,param:s,isNeedLogin:!1},a)}):n.doLogin().then(function(){return t({api:p,param:s,isNeedLogin:!1},a)});var l=!1;return["errCode","errcode","retCode","retcode","ret","errId","iRet","ret_code","resultCode","code"].some(function(e){r&&void 0!==r[e]&&(o(p,r[e]),l=!0)}),l||o(p,0),d})}).catch(function(e){var r=e.code,o=e.message;return console.log(p+"接口获取失败，code:"+r+"，msg:"+o),d.default.reject({code:r,msg:o})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=t;var i=require("./request"),n=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r.default=e,r}(require("../../../../../common/login/loginv1")),a=require("../../constants/api"),d=e(require("../../../../../libs/promise.min")),u=require("../util/util.js"),p=e(require("../../constants/ump-config")),l=require("../../../../../common/fe_report/usability.js");
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/js/model/fetch.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/js/model/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments[1],r=e.url,o=/https:\/\/?([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,6}/,p=i.changeData.grayList||[],d=r.replace(o,"");if(!(p.indexOf(d)>-1))return(0,a.request)(e,t);if(c.FUCTIONID_MAP[d]){var l=c.baseApi+d,f={platform:2,source:"wxaitem",uuid:(0,s.checkVisitKey)()};if("/commodity/comment/getcommentlist"!==d)for(var y in e.data){var g=e.data;switch(y){case"sku":f.skuId=g[y];break;case"areaid":f.locationId=g[y];break;case"skutype":f.skuType=g[y];break;case"ispinggou":f.isPg=g[y];break;case"device_type":f.deviceType=g[y];break;case"client":f.clientType=g[y];break;default:f[y]=g[y]}}else for(var I in e.data){var m=e.data;f[I]=m[I]}var v={url:l,data:{appid:"wx_mini_detail",loginType:11,uuid:(0,s.checkVisitKey)(),loginWQBiz:"golden-trade",xAPIScval2:u&&u.appType||"wx"},channel:"http-direct"};c.FASTEN_ID.hasOwnProperty(c.FUCTIONID_MAP[d].functionId)&&(v.color=!0,v.verifyCode=c.FASTEN_ID[c.FUCTIONID_MAP[d].functionId]),-1!==c.DEVICE_MARK.indexOf(c.FUCTIONID_MAP[d].functionId)&&(v.eidReport=!0),"string"==typeof c.FUCTIONID_MAP[d]?(v.data.functionId=c.FUCTIONID_MAP[d],v.data.body=JSON.stringify(f)):(v.data.functionId=c.FUCTIONID_MAP[d].functionId,v.data.body=JSON.stringify(n({},f,{templateId:c.FUCTIONID_MAP[d].templateId})));for(var T in e)"url"!==T&&"data"!==T&&"channel"!==T&&(v[T]=e[T]);return console.log("mini页面请求接口:",l),new Promise(function(e,r){return(0,a.request)(v,t).then(function(t){e(t)}).catch(function(e){console.log("gray error:",e),r(e)})})}if(c.ROUTER_MAP[d]){var b=c.ROUTER_MAP[d],O=n({},e);return O.url=b,O.channel="http-direct",new Promise(function(r,o){return(0,a.request)(O,t).then(function(e){return r(e)}).catch(function(o){return r((0,a.request)(e,t))})})}console.log(d,"不存在灰度接口，请检查ducc配置")}function t(e,t,r){"function"==typeof t&&(r=t);var n={};return"object"===(void 0===t?"undefined":o(t))?Object.assign(n,{data:t},{url:e}):"string"==typeof e?Object.assign(n,{url:e}):Object.assign(n,e),{options:n,cb:r}}function r(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"GET";return function(o,n,a){var i=t(o,n,a),c=i.options,s=i.cb;return c.method=r,e(c,s)}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.del=exports.put=exports.post=exports.get=exports.request=void 0;var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e},a=require("../../../../../common/request/request"),i=require("../../grayscale/data"),c=require("../../grayscale/const"),s=require("../../../../../common/visitkey"),u=getApp();e.get=r("GET"),e.post=r("POST"),e.put=r("PUT"),e.del=r("DELETE"),exports.request=e;exports.get=r("GET"),exports.post=r("POST"),exports.put=r("PUT"),exports.del=r("DELETE");
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/js/model/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/js/plugin/wxcharts.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,i){if(null==t)throw new TypeError("Cannot convert undefined or null to object");for(var e=Object(t),n=1;n<arguments.length;n++){var a=arguments[n];if(null!=a)for(var o in a)Object.prototype.hasOwnProperty.call(a,o)&&(e[o]=a[o])}return e}function i(t,i,e){if(isNaN(t))throw new Error("[wxCharts] unvalid series data!");e=e||10,i=i||"upper";for(var n=1;e<1;)e*=10,n*=10;for(t="upper"===i?Math.ceil(t*n):Math.floor(t*n);t%e!=0;)"upper"===i?t++:t--;return t/n}function e(t,i,e,n){var a=n.width-e.padding-i.xAxisPoints[0],o=i.eachSpacing*n.categories.length,r=t;return t>=0?r=0:Math.abs(t)>=o-a&&(r=a-o),r}function n(t,i,e){function n(t){for(;t<0;)t+=2*Math.PI;for(;t>2*Math.PI;)t-=2*Math.PI;return t}return t=n(t),i=n(i),e=n(e),i>e&&(e+=2*Math.PI,t<i&&(t+=2*Math.PI)),t>=i&&t<=e}function a(t,i,e){var n=t,a=e-i,o=n+(e-a-n)/Math.sqrt(2);return{transX:o*=-1,transY:(e-a)*(Math.sqrt(2)-1)-(e-a-n)/Math.sqrt(2)}}function o(t,i){function e(t,i){return!(!t[i-1]||!t[i+1])&&(t[i].y>=Math.max(t[i-1].y,t[i+1].y)||t[i].y<=Math.min(t[i-1].y,t[i+1].y))}var n=null,a=null,o=null,r=null;if(i<1?(n=t[0].x+.2*(t[1].x-t[0].x),a=t[0].y+.2*(t[1].y-t[0].y)):(n=t[i].x+.2*(t[i+1].x-t[i-1].x),a=t[i].y+.2*(t[i+1].y-t[i-1].y)),i>t.length-3){var l=t.length-1;o=t[l].x-.2*(t[l].x-t[l-1].x),r=t[l].y-.2*(t[l].y-t[l-1].y)}else o=t[i+1].x-.2*(t[i+2].x-t[i].x),r=t[i+1].y-.2*(t[i+2].y-t[i].y);return e(t,i+1)&&(r=t[i+1].y),e(t,i)&&(a=t[i].y),{ctrA:{x:n,y:a},ctrB:{x:o,y:r}}}function r(t,i,e){return{x:e.x+t,y:e.y-i}}function l(t,i){if(i)for(;it.isCollision(t,i);)t.start.x>0?t.start.y--:t.start.x<0?t.start.y++:t.start.y>0?t.start.y++:t.start.y--;return t}function s(t,i){var e=0;return t.map(function(t){return t.color||(t.color=i.colors[e],e=(e+1)%i.colors.length),t})}function h(t,e){var n=0,a=e-t;return n=a>=1e4?1e3:a>=1e3?100:a>=100?10:a>=10?5:a>=1?1:a>=.1?.1:.01,{minRange:i(t,"lower",n),maxRange:i(e,"upper",n)}}function c(t){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:10,e=0;return(t=(t=String(t)).split("")).forEach(function(t){/[a-zA-Z]/.test(t)?e+=7:/[0-9]/.test(t)?e+=5.5:/\./.test(t)?e+=2.7:/-/.test(t)?e+=3.25:/[\u4e00-\u9fa5]/.test(t)?e+=10:/\(|\)/.test(t)?e+=3.73:/\s/.test(t)?e+=2.5:/%/.test(t)?e+=8:e+=10}),e*i/10}function f(t){return t.reduce(function(t,i){return(t.data?t.data:t).concat(i.data)},[])}function d(t,i){var e=[];return t.forEach(function(t){if(null!==t.data[i]&&void 0!==t.data[i]){var n={};n.color=t.color,n.name=t.name,n.data=t.format?t.format(t.data[i]):t.data[i],e.push(n)}}),e}function x(t){var i=t.map(function(t){return c(t)});return Math.max.apply(null,i)}function u(t){for(var i=2*Math.PI/t,e=[],n=0;n<t;n++)e.push(i*n);return e.map(function(t){return-1*t+Math.PI/2})}function g(t,i,e,n){var a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:{},o=t.map(function(t){return{text:a.format?a.format(t,n[e]):t.name+": "+t.data,color:t.color}}),r=[],l={x:0,y:0};return i.forEach(function(t){void 0!==t[e]&&null!==t[e]&&r.push(t[e])}),r.forEach(function(t){l.x=Math.round(t.x),l.y+=t.y}),l.y/=r.length,{textList:o,offset:l}}function p(t,i,e,n){var a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:0,o=-1;return y(t,e,n)&&i.forEach(function(i,e){t.x+a>i&&(o=e)}),o}function y(t,i,e){return t.x<i.width-e.padding&&t.x>e.padding+e.yAxisWidth+e.yAxisTitleWidth&&t.y>e.padding&&t.y<i.height-e.legendHeight-e.xAxisHeight-e.padding}function v(t,i,e){var n=2*Math.PI/e,a=-1;if(P(t,i.center,i.radius)){var o=function(t){return t<0&&(t+=2*Math.PI),t>2*Math.PI&&(t-=2*Math.PI),t},r=Math.atan2(i.center.y-t.y,t.x-i.center.x);(r*=-1)<0&&(r+=2*Math.PI),i.angleList.map(function(t){return t=o(-1*t)}).forEach(function(t,i){var e=o(t-n/2),l=o(t+n/2);l<e&&(l+=2*Math.PI),(r>=e&&r<=l||r+2*Math.PI>=e&&r+2*Math.PI<=l)&&(a=i)})}return a}function m(t,i){var e=-1;if(P(t,i.center,i.radius)){var a=Math.atan2(i.center.y-t.y,t.x-i.center.x);a=-a;for(var o=0,r=i.series.length;o<r;o++){var l=i.series[o];if(n(a,l._start_,l._start_+2*l._proportion_*Math.PI)){e=o;break}}}return e}function P(t,i,e){return Math.pow(t.x-i.x,2)+Math.pow(t.y-i.y,2)<=Math.pow(e,2)}function T(t){var i=[],e=[];return t.forEach(function(t,n){null!==t?e.push(t):(e.length&&i.push(e),e=[])}),e.length&&i.push(e),i}function S(t,i,e){if(!1===i.legend)return{legendList:[],legendHeight:0};var n=[],a=0,o=[];return t.forEach(function(t){var e=30+c(t.name||"undefined");a+e>i.width?(n.push(o),a=e,o=[t]):(a+=e,o.push(t))}),o.length&&n.push(o),{legendList:n,legendHeight:n.length*(e.fontSize+8)+5}}function A(t,i,e){var n={angle:0,xAxisHeight:e.xAxisHeight},a=w(t,i,e).eachSpacing,o=t.map(function(t){return c(t)}),r=Math.max.apply(this,o);return r+2*e.xAxisTextPadding>a&&(n.angle=45*Math.PI/180,n.xAxisHeight=2*e.xAxisTextPadding+r*Math.sin(n.angle)),n}function b(t,i,e,n,a){var o=arguments.length>5&&void 0!==arguments[5]?arguments[5]:1,l=a.extra.radar||{};l.max=l.max||0;var s=Math.max(l.max,Math.max.apply(null,f(n))),h=[];return n.forEach(function(n){var a={};a.color=n.color,a.data=[],n.data.forEach(function(n,l){var h={};h.angle=t[l],h.proportion=n/s,h.position=r(e*h.proportion*o*Math.cos(h.angle),e*h.proportion*o*Math.sin(h.angle),i),a.data.push(h)}),h.push(a)}),h}function M(t){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,e=0,n=0;return t.forEach(function(t){t.data=null===t.data?0:t.data,e+=t.data}),t.forEach(function(t){t.data=null===t.data?0:t.data,t._proportion_=t.data/e*i}),t.forEach(function(t){t._start_=n,n+=2*t._proportion_*Math.PI}),t}function _(t){var i=0;return(t=M(t)).forEach(function(t){var e=t.format?t.format(+t._proportion_.toFixed(2)):it.toFixed(100*t._proportion_)+"%";i=Math.max(i,c(e))}),i}function E(t,i,e,n,a,o){return t.map(function(t){return null===t?null:(t.width=(i-2*a.columePadding)/e,o.extra.column&&o.extra.column.width&&+o.extra.column.width>0?t.width=Math.min(t.width,+o.extra.column.width):t.width=Math.min(t.width,25),t.x+=(n+.5-e/2)*t.width,t)})}function w(t,i,e){var n=e.yAxisWidth+e.yAxisTitleWidth,a=(i.width-2*e.padding-n)/(i.enableScroll?Math.min(5,t.length):t.length),o=[],r=e.padding+n,l=i.width-e.padding;return t.forEach(function(t,i){o.push(r+i*a)}),!0===i.enableScroll?o.push(r+t.length*a):o.push(l),{xAxisPoints:o,startX:r,endX:l,eachSpacing:a}}function k(t,i,e,n,a,o,r){var l=arguments.length>7&&void 0!==arguments[7]?arguments[7]:1,s=[],h=o.height-2*r.padding-r.xAxisHeight-r.legendHeight;return t.forEach(function(t,c){if(null===t)s.push(null);else{var f={};f.x=n[c]+Math.round(a/2);var d=h*(t-i)/(e-i);d*=l,f.y=o.height-r.xAxisHeight-r.legendHeight-Math.round(d)-r.padding,s.push(f)}}),s}function I(t,i,e){var n=f(t);n=n.filter(function(t){return null!==t});var a=Math.min.apply(this,n),o=Math.max.apply(this,n);if("number"==typeof i.yAxis.min&&(a=Math.min(i.yAxis.min,a)),"number"==typeof i.yAxis.max&&(o=Math.max(i.yAxis.max,o)),a===o){var r=o||1;a-=r,o+=r}for(var l=h(a,o),s=l.minRange,c=[],d=(l.maxRange-s)/e.yAxisSplit,x=0;x<=e.yAxisSplit;x++)c.push(s+d*x);return c.reverse()}function C(t,i,e){var n=I(t,i,e),a=e.yAxisWidth,o=n.map(function(t){return t=it.toFixed(t,2),t=i.yAxis.format?i.yAxis.format(Number(t)):t,a=Math.max(a,c(t)+5),t});return!0===i.yAxis.disabled&&(a=0),{rangesFormat:o,ranges:n,yAxisWidth:a}}function H(t,i,e,n){n.beginPath(),n.strokeStyle="#ffffff",n.lineWidth=1,n.fillStyle=i,"diamond"===e?t.forEach(function(t,i){null!==t&&(n.moveTo(t.x,t.y-4.5),n.lineTo(t.x-4.5,t.y),n.lineTo(t.x,t.y+4.5),n.lineTo(t.x+4.5,t.y),n.lineTo(t.x,t.y-4.5))}):"circle"===e?t.forEach(function(t,i){null!==t&&(n.moveTo(t.x+3.5,t.y),n.arc(t.x,t.y,4,0,2*Math.PI,!1))}):"rect"===e?t.forEach(function(t,i){null!==t&&(n.moveTo(t.x-3.5,t.y-3.5),n.rect(t.x-3.5,t.y-3.5,7,7))}):"triangle"===e&&t.forEach(function(t,i){null!==t&&(n.moveTo(t.x,t.y-4.5),n.lineTo(t.x-4.5,t.y+4.5),n.lineTo(t.x+4.5,t.y+4.5),n.lineTo(t.x,t.y-4.5))}),n.closePath(),n.fill(),n.stroke()}function L(t,i,e){var n=t.title.fontSize||i.titleFontSize,a=t.subtitle.fontSize||i.subtitleFontSize,o=t.title.name||"",r=t.subtitle.name||"",l=t.title.color||i.titleColor,s=t.subtitle.color||i.subtitleColor,h=o?n:0,f=r?a:0;if(r){var d=c(r,a),x=(t.width-d)/2+(t.subtitle.offsetX||0),u=(t.height-i.legendHeight+a)/2;o&&(u-=(h+5)/2),e.beginPath(),e.font=a,e.fillStyle=s,e.fillText(r,x,u),e.stroke(),e.closePath()}if(o){var g=c(o,n),p=(t.width-g)/2+(t.title.offsetX||0),y=(t.height-i.legendHeight+n)/2;r&&(y+=(f+5)/2),e.beginPath(),e.font=n,e.fillStyle=l,e.fillText(o,p,y),e.stroke(),e.closePath()}}function D(t,i,e,n){var a=i.data;n.beginPath(),n.font=e.fontSize,n.fillStyle="#666666",t.forEach(function(t,e){if(null!==t){var o=i.format?i.format(a[e]):a[e];n.fillText(o,t.x-c(o)/2,t.y-2)}}),n.closePath(),n.stroke()}function z(t,i,e,n,a,o){var l=n.extra.radar||{};i+=a.radarLabelTextMargin,o.beginPath(),o.font=a.fontSize,o.fillStyle=l.labelColor||"#666666",t.forEach(function(t,l){var s={x:i*Math.cos(t),y:i*Math.sin(t)},h=r(s.x,s.y,e),f=h.x,d=h.y;it.approximatelyEqual(s.x,0)?f-=c(n.categories[l]||"")/2:s.x<0&&(f-=c(n.categories[l]||"")),o.fillText(n.categories[l]||"",f,d+a.fontSize/2)}),o.stroke(),o.closePath()}function W(t,i,e,n,a,o){var s=a+e.pieChartLinePadding,h=[],f=null;t.map(function(t){return{arc:2*Math.PI-(t._start_+2*Math.PI*t._proportion_/2),text:t.format?t.format(+t._proportion_.toFixed(2)):it.toFixed(100*t._proportion_)+"%",color:t.color}}).forEach(function(t){var i=Math.cos(t.arc)*s,n=Math.sin(t.arc)*s,o=Math.cos(t.arc)*a,r=Math.sin(t.arc)*a,d=i>=0?i+e.pieChartTextPadding:i-e.pieChartTextPadding,x=n,u=c(t.text),g=x;f&&it.isSameXCoordinateArea(f.start,{x:d})&&(g=d>0?Math.min(x,f.start.y):i<0?Math.max(x,f.start.y):x>0?Math.max(x,f.start.y):Math.min(x,f.start.y)),d<0&&(d-=u);var p={lineStart:{x:o,y:r},lineEnd:{x:i,y:n},start:{x:d,y:g},width:u,height:e.fontSize,text:t.text,color:t.color};f=l(p,f),h.push(f)}),h.forEach(function(t){var i=r(t.lineStart.x,t.lineStart.y,o),a=r(t.lineEnd.x,t.lineEnd.y,o),l=r(t.start.x,t.start.y,o);n.lineWidth=1,n.font=e.fontSize,n.beginPath(),n.strokeStyle=t.color,n.fillStyle=t.color,n.moveTo(i.x,i.y);var s=t.start.x<0?l.x+t.width:l.x,h=t.start.x<0?l.x-5:l.x+5;n.quadraticCurveTo(a.x,a.y,s,l.y),n.moveTo(i.x,i.y),n.stroke(),n.closePath(),n.beginPath(),n.moveTo(l.x+t.width,l.y),n.arc(s,l.y,2,0,2*Math.PI),n.closePath(),n.fill(),n.beginPath(),n.fillStyle="#666666",n.fillText(t.text,h,l.y+3),n.closePath(),n.stroke(),n.closePath()})}function F(t,i,e,n){var a=e.padding,o=i.height-e.padding-e.xAxisHeight-e.legendHeight;n.beginPath(),n.strokeStyle="#cccccc",n.lineWidth=1,n.moveTo(t,a),n.lineTo(t,o),n.stroke(),n.closePath()}function O(i,e,n,a,o){var r=!1;(e=t({x:0,y:0},e)).y-=8;var l=i.map(function(t){return c(t.text)}),s=9+4*a.toolTipPadding+Math.max.apply(null,l),h=2*a.toolTipPadding+i.length*a.toolTipLineHeight;e.x-Math.abs(n._scrollDistance_)+8+s>n.width&&(r=!0),o.beginPath(),o.fillStyle=n.tooltip.option.background||a.toolTipBackground,o.setGlobalAlpha(a.toolTipOpacity),r?(o.moveTo(e.x,e.y+10),o.lineTo(e.x-8,e.y+10-5),o.lineTo(e.x-8,e.y+10+5),o.moveTo(e.x,e.y+10),o.fillRect(e.x-s-8,e.y,s,h)):(o.moveTo(e.x,e.y+10),o.lineTo(e.x+8,e.y+10-5),o.lineTo(e.x+8,e.y+10+5),o.moveTo(e.x,e.y+10),o.fillRect(e.x+8,e.y,s,h)),o.closePath(),o.fill(),o.setGlobalAlpha(1),i.forEach(function(t,i){o.beginPath(),o.fillStyle=t.color;var n=e.x+8+2*a.toolTipPadding,l=e.y+(a.toolTipLineHeight-a.fontSize)/2+a.toolTipLineHeight*i+a.toolTipPadding;r&&(n=e.x-s-8+2*a.toolTipPadding),o.fillRect(n,l,4,a.fontSize),o.closePath()}),o.beginPath(),o.font=a.fontSize,o.fillStyle="#ffffff",i.forEach(function(t,i){var n=e.x+8+2*a.toolTipPadding+4+5;r&&(n=e.x-s-8+2*a.toolTipPadding+4+5);var l=e.y+(a.toolTipLineHeight-a.fontSize)/2+a.toolTipLineHeight*i+a.toolTipPadding;o.fillText(t.text,n,l+a.fontSize)}),o.stroke(),o.closePath()}function X(t,i,e,n){var a=e.xAxisHeight+(i.height-e.xAxisHeight-c(t))/2;n.save(),n.beginPath(),n.font=e.fontSize,n.fillStyle=i.yAxis.titleFontColor||"#333333",n.translate(0,i.height),n.rotate(-90*Math.PI/180),n.fillText(t,a,e.padding+.5*e.fontSize),n.stroke(),n.closePath(),n.restore()}function G(t,i,e,n){var a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,o=C(t,i,e).ranges,r=w(i.categories,i,e),l=r.xAxisPoints,s=r.eachSpacing,h=o.pop(),c=o.shift();return n.save(),i._scrollDistance_&&0!==i._scrollDistance_&&!0===i.enableScroll&&n.translate(i._scrollDistance_,0),t.forEach(function(o,r){var f=k(o.data,h,c,l,s,i,e,a);f=E(f,s,t.length,r,e,i),n.beginPath(),n.fillStyle=o.color,f.forEach(function(t,a){if(null!==t){var o=t.x-t.width/2+1,r=i.height-t.y-e.padding-e.xAxisHeight-e.legendHeight;n.moveTo(o,t.y),n.rect(o,t.y,t.width-2,r)}}),n.closePath(),n.fill()}),t.forEach(function(o,r){var f=k(o.data,h,c,l,s,i,e,a);f=E(f,s,t.length,r,e,i),!1!==i.dataLabel&&1===a&&D(f,o,e,n)}),n.restore(),{xAxisPoints:l,eachSpacing:s}}function R(t,i,e,n){var a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,r=C(t,i,e).ranges,l=w(i.categories,i,e),s=l.xAxisPoints,h=l.eachSpacing,c=r.pop(),f=r.shift(),d=i.height-e.padding-e.xAxisHeight-e.legendHeight,x=[];return n.save(),i._scrollDistance_&&0!==i._scrollDistance_&&!0===i.enableScroll&&n.translate(i._scrollDistance_,0),i.tooltip&&i.tooltip.textList&&i.tooltip.textList.length&&1===a&&F(i.tooltip.offset.x,i,e,n),t.forEach(function(t,r){var l=k(t.data,c,f,s,h,i,e,a);if(x.push(l),T(l).forEach(function(e){if(n.beginPath(),n.strokeStyle=t.color,n.fillStyle=t.color,n.setGlobalAlpha(.6),n.lineWidth=2,e.length>1){var a=e[0],r=e[e.length-1];n.moveTo(a.x,a.y),"curve"===i.extra.lineStyle?e.forEach(function(t,i){if(i>0){var a=o(e,i-1);n.bezierCurveTo(a.ctrA.x,a.ctrA.y,a.ctrB.x,a.ctrB.y,t.x,t.y)}}):e.forEach(function(t,i){i>0&&n.lineTo(t.x,t.y)}),n.lineTo(r.x,d),n.lineTo(a.x,d),n.lineTo(a.x,a.y)}else{var l=e[0];n.moveTo(l.x-h/2,l.y),n.lineTo(l.x+h/2,l.y),n.lineTo(l.x+h/2,d),n.lineTo(l.x-h/2,d),n.moveTo(l.x-h/2,l.y)}n.closePath(),n.fill(),n.setGlobalAlpha(1)}),!1!==i.dataPointShape){var u=e.dataPointShape[r%e.dataPointShape.length];H(l,t.color,u,n)}}),!1!==i.dataLabel&&1===a&&t.forEach(function(t,o){D(k(t.data,c,f,s,h,i,e,a),t,e,n)}),n.restore(),{xAxisPoints:s,calPoints:x,eachSpacing:h}}function q(t,i,e,n){var a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,r=C(t,i,e).ranges,l=w(i.categories,i,e),s=l.xAxisPoints,h=l.eachSpacing,c=r.pop(),f=r.shift(),d=[];return n.save(),i._scrollDistance_&&0!==i._scrollDistance_&&!0===i.enableScroll&&n.translate(i._scrollDistance_,0),i.tooltip&&i.tooltip.textList&&i.tooltip.textList.length&&1===a&&F(i.tooltip.offset.x,i,e,n),t.forEach(function(t,r){var l=k(t.data,c,f,s,h,i,e,a);if(d.push(l),T(l).forEach(function(e,a){n.beginPath(),n.strokeStyle=t.color,n.lineWidth=2,1===e.length?(n.moveTo(e[0].x,e[0].y),n.arc(e[0].x,e[0].y,1,0,2*Math.PI)):(n.moveTo(e[0].x,e[0].y),"curve"===i.extra.lineStyle?e.forEach(function(t,i){if(i>0){var a=o(e,i-1);n.bezierCurveTo(a.ctrA.x,a.ctrA.y,a.ctrB.x,a.ctrB.y,t.x,t.y)}}):e.forEach(function(t,i){i>0&&n.lineTo(t.x,t.y)}),n.moveTo(e[0].x,e[0].y)),n.closePath(),n.stroke()}),!1!==i.dataPointShape){var x=e.dataPointShape[r%e.dataPointShape.length];H(l,t.color,x,n)}}),!1!==i.dataLabel&&1===a&&t.forEach(function(t,o){D(k(t.data,c,f,s,h,i,e,a),t,e,n)}),n.restore(),{xAxisPoints:s,calPoints:d,eachSpacing:h}}function B(t,i,e,n){e.save(),t._scrollDistance_&&0!==t._scrollDistance_&&!0===t.enableScroll&&e.translate(t._scrollDistance_,0),t.tooltip&&t.tooltip.textList&&t.tooltip.textList.length&&1===n&&O(t.tooltip.textList,t.tooltip.offset,t,i,e),e.restore()}function j(t,i,e,n){var o=w(t,i,e),r=o.xAxisPoints,l=(o.startX,o.endX,o.eachSpacing),s=i.height-e.padding-e.xAxisHeight-e.legendHeight,h=s+e.xAxisLineHeight;n.save(),i._scrollDistance_&&0!==i._scrollDistance_&&n.translate(i._scrollDistance_,0),n.beginPath(),n.strokeStyle=i.xAxis.gridColor||"#cccccc",!0!==i.xAxis.disableGrid&&("calibration"===i.xAxis.type?r.forEach(function(t,i){i>0&&(n.moveTo(t-l/2,s),n.lineTo(t-l/2,s+4))}):r.forEach(function(t,i){n.moveTo(t,s),n.lineTo(t,h)})),n.closePath(),n.stroke();var f=i.width-2*e.padding-e.yAxisWidth-e.yAxisTitleWidth,d=Math.min(t.length,Math.ceil(f/e.fontSize/1.5)),x=Math.ceil(t.length/d);t=t.map(function(t,i){return i%x!=0?"":t}),0===e._xAxisTextAngle_?(n.beginPath(),n.font=e.fontSize+" sans-serif",n.fillStyle=i.xAxis.fontColor||"#666666",t.forEach(function(t,i){var a=l/2-c(t)/2;n.fillText(t,r[i]+a,s+e.fontSize+5)}),n.closePath(),n.stroke()):t.forEach(function(t,o){n.save(),n.beginPath(),n.font=e.fontSize+" sans-serif",n.fillStyle=i.xAxis.fontColor||"#666666";var h=c(t),f=l/2-h,d=a(r[o]+l/2,s+e.fontSize/2+5,i.height),x=d.transX,u=d.transY;n.rotate(-1*e._xAxisTextAngle_),n.translate(x,u),n.fillText(t,r[o]+f,s+e.fontSize+5),n.closePath(),n.stroke(),n.restore()}),n.restore()}function N(t,i,e){for(var n=t.height-2*i.padding-i.xAxisHeight-i.legendHeight,a=Math.floor(n/i.yAxisSplit),o=i.yAxisWidth+i.yAxisTitleWidth,r=i.padding+o,l=t.width-i.padding,s=[],h=0;h<i.yAxisSplit;h++)s.push(i.padding+a*h);s.push(i.padding+a*i.yAxisSplit+2),e.beginPath(),e.strokeStyle=t.yAxis.gridColor||"#cccccc",e.lineWidth=1,s.forEach(function(t,i){e.moveTo(r,t),e.lineTo(l,t)}),e.closePath(),e.stroke()}function Y(t,i,e,n){if(!0!==i.yAxis.disabled){var a=C(t,i,e).rangesFormat,o=e.yAxisWidth+e.yAxisTitleWidth,r=i.height-2*e.padding-e.xAxisHeight-e.legendHeight,l=Math.floor(r/e.yAxisSplit),s=e.padding+o,h=i.width-e.padding,c=i.height-e.padding-e.xAxisHeight-e.legendHeight;n.fillStyle=i.background||"#ffffff",i._scrollDistance_<0&&n.fillRect(0,0,s,c+e.xAxisHeight+5),n.fillRect(h,0,i.width,c+e.xAxisHeight+5);for(var f=[],d=0;d<=e.yAxisSplit;d++)f.push(e.padding+l*d);n.stroke(),n.beginPath(),n.font=e.fontSize+" sans-serif",n.fillStyle=i.yAxis.fontColor||"#666666",a.forEach(function(t,i){var a=f[i]?f[i]:c;n.fillText(t,e.padding+e.yAxisTitleWidth,a+e.fontSize/2)}),n.closePath(),n.stroke(),i.yAxis.title&&X(i.yAxis.title,i,e,n)}}function Q(t,i,e,n){if(i.legend){S(t,i,e).legendList.forEach(function(t,a){var o=0;t.forEach(function(t){t.name=t.name||"undefined",o+=15+c(t.name)+15});var r=(i.width-o)/2+5,l=i.height-e.padding-e.legendHeight+a*(e.fontSize+8)+5+8;n.font=e.fontSize,t.forEach(function(t){switch(i.type){case"line":n.beginPath(),n.lineWidth=1,n.strokeStyle=t.color,n.moveTo(r-2,l+5),n.lineTo(r+17,l+5),n.stroke(),n.closePath(),n.beginPath(),n.lineWidth=1,n.strokeStyle="#ffffff",n.fillStyle=t.color,n.moveTo(r+7.5,l+5),n.arc(r+7.5,l+5,4,0,2*Math.PI),n.fill(),n.stroke(),n.closePath();break;case"pie":case"ring":n.beginPath(),n.fillStyle=t.color,n.moveTo(r+7.5,l+5),n.arc(r+7.5,l+5,7,0,2*Math.PI),n.closePath(),n.fill();break;default:n.beginPath(),n.fillStyle=t.color,n.moveTo(r,l),n.rect(r,l,15,10),n.closePath(),n.fill()}r+=20,n.beginPath(),n.fillStyle=i.extra.legendTextColor||"#333333",n.fillText(t.name,r,l+9),n.closePath(),n.stroke(),r+=c(t.name)+10})})}}function Z(t,i,e,n){var a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,o=i.extra.pie||{};t=M(t,a);var r={x:i.width/2,y:(i.height-e.legendHeight)/2},l=Math.min(r.x-e.pieChartLinePadding-e.pieChartTextPadding-e._pieTextMaxLength_,r.y-e.pieChartLinePadding-e.pieChartTextPadding);if(i.dataLabel?l-=10:l-=2*e.padding,(t=t.map(function(t){return t._start_+=(o.offsetAngle||0)*Math.PI/180,t})).forEach(function(t){n.beginPath(),n.lineWidth=2,n.strokeStyle="#ffffff",n.fillStyle=t.color,n.moveTo(r.x,r.y),n.arc(r.x,r.y,l,t._start_,t._start_+2*t._proportion_*Math.PI),n.closePath(),n.fill(),!0!==i.disablePieStroke&&n.stroke()}),"ring"===i.type){var s=.6*l;"number"==typeof i.extra.ringWidth&&i.extra.ringWidth>0&&(s=Math.max(0,l-i.extra.ringWidth)),n.beginPath(),n.fillStyle=i.background||"#ffffff",n.moveTo(r.x,r.y),n.arc(r.x,r.y,s,0,2*Math.PI),n.closePath(),n.fill()}if(!1!==i.dataLabel&&1===a){for(var h=!1,c=0,f=t.length;c<f;c++)if(t[c].data>0){h=!0;break}h&&W(t,i,e,n,l,r)}return 1===a&&"ring"===i.type&&L(i,e,n),{center:r,radius:l,series:t}}function J(t,i,e,n){var a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:1,o=i.extra.radar||{},l=u(i.categories.length),s={x:i.width/2,y:(i.height-e.legendHeight)/2},h=Math.min(s.x-(x(i.categories)+e.radarLabelTextMargin),s.y-e.radarLabelTextMargin);h-=e.padding,n.beginPath(),n.lineWidth=1,n.strokeStyle=o.gridColor||"#cccccc",l.forEach(function(t){var i=r(h*Math.cos(t),h*Math.sin(t),s);n.moveTo(s.x,s.y),n.lineTo(i.x,i.y)}),n.stroke(),n.closePath();for(var c=1;c<=e.radarGridCount;c++)!function(t){var i={};n.beginPath(),n.lineWidth=1,n.strokeStyle=o.gridColor||"#cccccc",l.forEach(function(a,o){var l=r(h/e.radarGridCount*t*Math.cos(a),h/e.radarGridCount*t*Math.sin(a),s);0===o?(i=l,n.moveTo(l.x,l.y)):n.lineTo(l.x,l.y)}),n.lineTo(i.x,i.y),n.stroke(),n.closePath()}(c);return b(l,s,h,t,i,a).forEach(function(t,a){if(n.beginPath(),n.fillStyle=t.color,n.setGlobalAlpha(.6),t.data.forEach(function(t,i){0===i?n.moveTo(t.position.x,t.position.y):n.lineTo(t.position.x,t.position.y)}),n.closePath(),n.fill(),n.setGlobalAlpha(1),!1!==i.dataPointShape){var o=e.dataPointShape[a%e.dataPointShape.length];H(t.data.map(function(t){return t.position}),t.color,o,n)}}),z(l,h,s,i,e,n),{center:s,radius:h,angleList:l}}function K(t,i){i.draw&&i.draw()}function U(t){this.isStop=!1,t.duration=void 0===t.duration?1e3:t.duration,t.timing=t.timing||"linear";var i="undefined"!=typeof requestAnimationFrame?requestAnimationFrame:"undefined"!=typeof setTimeout?function(t,i){setTimeout(function(){var i=+new Date;t(i)},i)}:function(t){t(null)},e=null,n=function(a){if(null===a||!0===this.isStop)return t.onProcess&&t.onProcess(1),void(t.onAnimationFinish&&t.onAnimationFinish());if(null===e&&(e=a),a-e<t.duration){var o=(a-e)/t.duration;o=(0,et[t.timing])(o),t.onProcess&&t.onProcess(o),i(n,17)}else t.onProcess&&t.onProcess(1),t.onAnimationFinish&&t.onAnimationFinish()};n=n.bind(this),i(n,17)}function V(t,i,e,n){var a=this,o=i.series,r=i.categories,l=S(o=s(o,e),i,e).legendHeight;e.legendHeight=l;var h=C(o,i,e).yAxisWidth;if(e.yAxisWidth=h,r&&r.length){var c=A(r,i,e),f=c.xAxisHeight,d=c.angle;e.xAxisHeight=f,e._xAxisTextAngle_=d}"pie"!==t&&"ring"!==t||(e._pieTextMaxLength_=!1===i.dataLabel?0:_(o));var x=i.animation?1e3:0;switch(this.animationInstance&&this.animationInstance.stop(),t){case"line":this.animationInstance=new U({timing:"easeIn",duration:x,onProcess:function(t){N(i,e,n);var l=q(o,i,e,n,t),s=l.xAxisPoints,h=l.calPoints,c=l.eachSpacing;a.chartData.xAxisPoints=s,a.chartData.calPoints=h,a.chartData.eachSpacing=c,j(r,i,e,n),Q(i.series,i,e,n),Y(o,i,e,n),B(i,e,n,t),K(i,n)},onAnimationFinish:function(){a.event.trigger("renderComplete")}});break;case"column":this.animationInstance=new U({timing:"easeIn",duration:x,onProcess:function(t){N(i,e,n);var l=G(o,i,e,n,t),s=l.xAxisPoints,h=l.eachSpacing;a.chartData.xAxisPoints=s,a.chartData.eachSpacing=h,j(r,i,e,n),Q(i.series,i,e,n),Y(o,i,e,n),K(i,n)},onAnimationFinish:function(){a.event.trigger("renderComplete")}});break;case"area":this.animationInstance=new U({timing:"easeIn",duration:x,onProcess:function(t){N(i,e,n);var l=R(o,i,e,n,t),s=l.xAxisPoints,h=l.calPoints,c=l.eachSpacing;a.chartData.xAxisPoints=s,a.chartData.calPoints=h,a.chartData.eachSpacing=c,j(r,i,e,n),Q(i.series,i,e,n),Y(o,i,e,n),B(i,e,n,t),K(i,n)},onAnimationFinish:function(){a.event.trigger("renderComplete")}});break;case"ring":case"pie":this.animationInstance=new U({timing:"easeInOut",duration:x,onProcess:function(t){a.chartData.pieData=Z(o,i,e,n,t),Q(i.series,i,e,n),K(i,n)},onAnimationFinish:function(){a.event.trigger("renderComplete")}});break;case"radar":this.animationInstance=new U({timing:"easeInOut",duration:x,onProcess:function(t){a.chartData.radarData=J(o,i,e,n,t),Q(i.series,i,e,n),K(i,n)},onAnimationFinish:function(){a.event.trigger("renderComplete")}})}}function $(){this.events={}}var tt={yAxisWidth:15,yAxisSplit:2,xAxisHeight:15,xAxisLineHeight:15,legendHeight:15,yAxisTitleWidth:15,padding:12,columePadding:3,fontSize:10,dataPointShape:["diamond","circle","triangle","rect"],colors:["#7cb5ec","#f7a35c","#434348","#90ed7d","#f15c80","#8085e9"],pieChartLinePadding:25,pieChartTextPadding:15,xAxisTextPadding:3,titleColor:"#333333",titleFontSize:20,subtitleColor:"#999999",subtitleFontSize:15,toolTipPadding:3,toolTipBackground:"#000000",toolTipOpacity:.7,toolTipLineHeight:14,radarGridCount:3,radarLabelTextMargin:15},it={toFixed:function(t,i){return i=i||2,this.isFloat(t)&&(t=t.toFixed(i)),t},isFloat:function(t){return t%1!=0},approximatelyEqual:function(t,i){return Math.abs(t-i)<1e-10},isSameSign:function(t,i){return Math.abs(t)===t&&Math.abs(i)===i||Math.abs(t)!==t&&Math.abs(i)!==i},isSameXCoordinateArea:function(t,i){return this.isSameSign(t.x,i.x)},isCollision:function(t,i){return t.end={},t.end.x=t.start.x+t.width,t.end.y=t.start.y-t.height,i.end={},i.end.x=i.start.x+i.width,i.end.y=i.start.y-i.height,!(i.start.x>t.end.x||i.end.x<t.start.x||i.end.y>t.start.y||i.start.y<t.end.y)}},et={easeIn:function(t){return Math.pow(t,3)},easeOut:function(t){return Math.pow(t-1,3)+1},easeInOut:function(t){return(t/=.5)<1?.5*Math.pow(t,3):.5*(Math.pow(t-2,3)+2)},linear:function(t){return t}};U.prototype.stop=function(){this.isStop=!0},$.prototype.addEventListener=function(t,i){this.events[t]=this.events[t]||[],this.events[t].push(i)},$.prototype.trigger=function(){for(var t=arguments.length,i=Array(t),e=0;e<t;e++)i[e]=arguments[e];var n=i[0],a=i.slice(1);this.events[n]&&this.events[n].forEach(function(t){try{t.apply(null,a)}catch(t){console.error(t)}})};var nt=function(i,e){var n=this;i.title=i.title||{},i.subtitle=i.subtitle||{},i.yAxis=i.yAxis||{},i.xAxis=i.xAxis||{},i.extra=i.extra||{},i.legend=!1!==i.legend,i.animation=!1!==i.animation;var a=t({},tt);a.yAxisTitleWidth=!0!==i.yAxis.disabled&&i.yAxis.title?a.yAxisTitleWidth:0,a.pieChartLinePadding=!1===i.dataLabel?0:a.pieChartLinePadding,a.pieChartTextPadding=!1===i.dataLabel?0:a.pieChartTextPadding,this.opts=i,this.config=a;wx.createSelectorQuery().in(e).select(i.Id).fields({node:!0,size:!0}).exec(function(t){console.log("res成功结果",t);var e=t[0].node,o=e.getContext("2d"),r=wx.getSystemInfoSync().pixelRatio;o.setTransform(1,0,0,1,0,0),e.width=t[0].width*r,e.height=t[0].height*r,o.scale(r,r),n.context=o,n.chartData={},n.event=new $,n.scrollOption={currentOffset:0,startTouchX:0,distance:0},console.log("this.context内容",n.context),V.call(n,i.type,i,a,n.context)})};nt.prototype.updateData=function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.opts.series=i.series||this.opts.series,this.opts.categories=i.categories||this.opts.categories,this.opts.title=t({},this.opts.title,i.title||{}),this.opts.subtitle=t({},this.opts.subtitle,i.subtitle||{}),V.call(this,this.opts.type,this.opts,this.config,this.context)},nt.prototype.stopAnimation=function(){this.animationInstance&&this.animationInstance.stop()},nt.prototype.addEventListener=function(t,i){this.event.addEventListener(t,i)},nt.prototype.getCurrentDataIndex=function(t){var i=t.touches&&t.touches.length?t.touches:t.changedTouches;if(i&&i.length){var e=i[0],n=e.x,a=e.y;return"pie"===this.opts.type||"ring"===this.opts.type?m({x:n,y:a},this.chartData.pieData):"radar"===this.opts.type?v({x:n,y:a},this.chartData.radarData,this.opts.categories.length):p({x:n,y:a},this.chartData.xAxisPoints,this.opts,this.config,Math.abs(this.scrollOption.currentOffset))}return-1},nt.prototype.showToolTip=function(i){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if("line"===this.opts.type||"area"===this.opts.type){var n=this.getCurrentDataIndex(i),a=this.scrollOption.currentOffset,o=t({},this.opts,{_scrollDistance_:a,animation:!1});if(n>-1){var r=d(this.opts.series,n);if(0!==r.length){var l=g(r,this.chartData.calPoints,n,this.opts.categories,e),s=l.textList,h=l.offset;o.tooltip={textList:s,offset:h,option:e}}}V.call(this,o.type,o,this.config,this.context)}},nt.prototype.scrollStart=function(t){t.touches[0]&&!0===this.opts.enableScroll&&(this.scrollOption.startTouchX=t.touches[0].x)},nt.prototype.scroll=function(i){if(i.touches[0]&&!0===this.opts.enableScroll){var n=i.touches[0].x-this.scrollOption.startTouchX,a=this.scrollOption.currentOffset,o=e(a+n,this.chartData,this.config,this.opts);this.scrollOption.distance=n=o-a;var r=t({},this.opts,{_scrollDistance_:a+n,animation:!1});V.call(this,r.type,r,this.config,this.context)}},nt.prototype.scrollEnd=function(t){if(!0===this.opts.enableScroll){var i=this.scrollOption,e=i.currentOffset,n=i.distance;this.scrollOption.currentOffset=e+n,this.scrollOption.distance=0}},module.exports=nt;
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/js/plugin/wxcharts.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/js/util/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function r(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"navigateTo",n=arguments.length>3&&void 0!==arguments[3]&&arguments[3],o=r;if(t.cb&&t.cb(),t.url&&t.url.indexOf("pages/pay/index/index")>-1){t.params||(t.params={}),t.params.sourcefrom||(t.params.sourcefrom="miniVideo"),t.params.sourceType="miniVideo";var i=getCurrentPages(),a=i[i.length-1];a&&a._favorablerate>0&&(t.params.favorablerate=a._favorablerate)}e.$goto(t.url,t.params,{method:o,skipSwitchUrl:n})}function n(e,t){var r="";try{r=(t||"").replace(/{#(\w+)#}/g,function(t,r){return 0===e[r]?"0":e[r]||""})}catch(e){console.warn("jsonToTpl fail"+t)}return r}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getDrawCoupon=exports.getEventDataset=exports.onceObserveIn=exports.onceObserveOut=exports.ENV=exports.reporter=void 0;var o=function(){function e(e,t){var r=[],n=!0,o=!1,i=void 0;try{for(var a,c=e[Symbol.iterator]();!(n=(a=c.next()).done)&&(r.push(a.value),!t||r.length!==t);n=!0);}catch(e){o=!0,i=e}finally{try{!n&&c.return&&c.return()}finally{if(o)throw i}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),i="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};exports.addZero=function(e,t){for(var r=0,n=t-(e+"").length;r<n;r++)e="0"+e;return e+""},exports.gotoUrl=r,exports.getScrollTop=function(){var e=a.default.createSelectorQuery();return new u.default(function(t,r){e.selectViewport().scrollOffset(function(e){e?t(e.scrollTop):r()}).exec()})},exports.remainTime=function(e){var t=e,r=function(e){return(1*e<10?"0":"")+e},n=e%60;e=(e-n)/60,n=r(n);var o=e%60;e=(e-o)/60,o=r(o);var i=e%24;e=(e-i)/24,i=r(i);var a=e;return a>0&&(a=r(a)),{day:a,hour:i,min:o,sec:n,limit:t}},exports.getTimeDetail=function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(e<=0)return{days:"00",hours:"00",minutes:"00",seconds:"00",hundredMilliseconds:"0"};var r=t?1e3:1,n=Math.floor(e/(86400*r)),o=e-3600*n*24*r,i=("0"+Math.floor(o/(3600*r))).slice(-2),a=o-3600*i*r,c=("0"+Math.floor(a/(60*r))).slice(-2),s=a-60*c*r,u=("0"+Math.floor(s/r)).slice(-2),l=s-u*r;return{days:n,hours:i,minutes:c,seconds:u,hundredMilliseconds:("0"+Math.floor(l/100)).slice(-1)}},exports.getGray=function(e){e=e||0;var t=a.default.JD.cookie.get("visitkey")||"0",r=a.default.JD.cookie.get("wq_uin"),n=a.default.JD.cookie.get("pin");return r&&~" 455641804 3930618783 4702487425 4068428191 5881223 707062524 3978935903 4702487425 3934950771 4612271440 4154686945 3982814220 3932689101 707062524 4783700082 19511709003 ".indexOf(" "+r+" ")||n&&~" domonmy2002 nathenever 克什米尔inn ethanpi wdNebtbibiNQNwj honghui2724 7548408-86490653 limeivivian herizonyan s1845754433990530 jd_45bafb42d1d58 598941952 349991516_m 63670516-41431690 citrixcai allen616li wy112358132134 189656068-571334 532964875 jd_7b8f8fe3cc2de ".indexOf(" "+n+" ")||parseInt(t.substr(-2),10)<e},exports.htmlDecodeByRegExp=function(e){if(0==e.length)return"";var t=e.replace(/&amp;/g,"&");return t=t.replace(/&lt;/g,"<"),t=t.replace(/&gt;/g,">"),t=t.replace(/&nbsp;/g," "),t=t.replace(/&#39;/g,"'"),t=t.replace(/&quot;/g,'"'),t=t.replace(/&hellip;/g,"..."),t=t.replace(/&ldquo;/g,'"'),t=t.replace(/&rdquo;/g,'"'),t=t.replace(/&cap;/g,"∩"),t=t.replace(/&middot;/g,"·"),t=t.replace(/&deg;/g,"°")},exports.delHtmlTag=function(e){return"string"==typeof e?e.replace(/<[^>]+>/g," "):""},exports.validImgUrl=function(e){var t=/^(http:|https:)?\/\//i;return e&&t.test(e)?e:""},exports.createURL=function(e,t){var r=[];for(var n in t)r.push(n+"="+encodeURIComponent(t[n]));return e+(e.indexOf("?")>-1?"&":"?")+r.join("&")},exports.getProp=function(e,t){if(!e||!t)return e;for(var r=t.split("."),n=e,o="",i=0;i<r.length;i++)if(o=r[i],!(n=n[o]))return n;return n},exports.nextTick=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:function(){},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:100;wx.nextTick?wx.nextTick(e):setTimeout(e,t)},exports.getClientInfo=function(){var e={windowWidth:arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,windowHeight:arguments.length>1&&void 0!==arguments[1]?arguments[1]:0};if("function"==typeof getApp){var t=getApp().systemInfo||e;e.windowWidth=t.windowWidth,e.windowHeight=t.windowHeight}return e},exports.jsonToTpl=n,exports.jsonToTplArr=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",r=[];try{var o=/{#(\w+)#}/g;r=t.split(/({#\w+#})/).filter(function(e){return e}).map(function(t){if(t){var r=0,i=t;return o.test(t)&&(r=1,i=n(e,t)),{type:r,text:i}}})}catch(e){console.warn("jsonToTpl fail"+t)}return r},exports.goBack=function(e){var t=(arguments.length>1&&void 0!==arguments[1]?arguments[1]:{}).delta,n=void 0===t?1:t;(getCurrentPages()||[]).length>1?a.default.navigateBack({delta:n}):e&&r(e,{url:c.getHomePage()})},exports.dottingTest=function(e,t){if(e){if(!t){var r=getCurrentPages()||[];if(!(t=r[r.length-1]))return}var n=l.getServerTime();t._keyTime?console.log("【mini商详】"+e+"，距上一流程耗时"+(n-t._keyTime)+"ms"):console.log("【mini商详】"+e),t._keyTime=n}},exports.object2style=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return Object.entries(e).map(function(e){var t=o(e,2);return t[0]+":"+t[1]}).join(";")},exports.dateFormat=function(e,t){var r=void 0,n={"Y+":t.getFullYear().toString(),"m+":(t.getMonth()+1).toString(),"d+":t.getDate().toString(),"H+":t.getHours().toString(),"M+":t.getMinutes().toString(),"S+":t.getSeconds().toString()};for(var o in n)(r=new RegExp("("+o+")").exec(e))&&(e=e.replace(r[1],1==r[1].length?n[o]:n[o].padStart(r[1].length,"0")));return e},exports.rpxToPx=function(e){return e*f/750};var a=t(require("../../../../../common/wxcontext")),c=e(require("../../../../../config-api.js")),s=t(require("../../../../../api/Ptag/report_manager_wqvue")),u=t(require("../../../../../libs/promise.min.js")),l=e(require("../../../../../common/fe_helper.js")),d=(exports.reporter={pvExtraData:{sku_id:"",item_type:"",jd_active_flag:""},extraData:{sku_id:"",item_type:"",jd_active_flag:""},setPvExtraData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};Object.assign(this.pvExtraData,e)},setExtraData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};Object.assign(this.extraData,e)},reportDetailPV:function(e,t,r,n,o){var i=arguments.length>5&&void 0!==arguments[5]?arguments[5]:{};try{i=Object.assign({},this.pvExtraData,this.extraData,i),s.default.addDetailPagePv(e,t,r,n,o,i)}catch(e){console.error("PV上报报错了~~"+e)}},reportExposure:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=arguments.length>2&&void 0!==arguments[2]&&arguments[2];try{t=Object.assign({},this.extraData,t),r?s.default.addPtagExposure(e,t):setTimeout(function(){s.default.addPtagExposure(e,t)},200)}catch(e){console.error("曝光上报报错了~~"+e)}},reportClick:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};try{t=Object.assign({},this.extraData,t),s.default.addPtag(e,t)}catch(e){console.error("点击上报报错了~~"+e)}}},exports.ENV={isXcxEnv:a.default.isXCX,isQQXCX:wx.isQQXCX,isPingouXcx:!1,isSpecialXcxEnv:"object"==("undefined"==typeof window?"undefined":i(window))&&window.location&&-1!=a.default.JD.url.getUrlParam("sourceEnd").indexOf("wxapp_"),platform:a.default.isXCX?"function"!=typeof getApp||"android"!==getApp().systemInfo.platform&&!/android/gi.test(getApp().systemInfo.system)?"ios":"android":/android/gi.test(navigator.userAgent)?"android":"ios"},function(e,t){var r=(arguments.length>2&&void 0!==arguments[2]?arguments[2]:{}).viewportObj,n=void 0===r?{}:r,o=arguments[3],i=void 0,a=function(){},c=function(e){"function"==typeof o&&o(e)};i=e.createIntersectionObserver(),a=function(){i&&("function"==typeof i.disconnect&&i.disconnect(),i=null)};try{i.relativeToViewport(n).observe(t,c)}catch(e){c()}return{disconnect:a}}),f=(exports.onceObserveOut=function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=arguments[3],o=d(e,t,r,function(e){0===e.intersectionRatio&&("function"==typeof n&&n(),o.disconnect())})},exports.onceObserveIn=function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=arguments[3],o=d(e,t,r,function(e){e.intersectionRatio>0&&("function"==typeof n&&n(),o.disconnect())})},exports.getEventDataset=function(e){return e?Object.keys(e.currentTarget&&e.currentTarget.dataset||{}).length?e.currentTarget.dataset:e.detail&&e.detail.currentTarget&&e.detail.currentTarget.dataset||{}:{}},a.default.getSystemInfoSync().windowWidth);!a.default.isXCX&&f>540&&(f=540);exports.getDrawCoupon=function(){var e=[];return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).forEach(function(t){var r={encryptedKey:"",ruleId:"",resultType:"1"},n=t||{},o=n.roleId,i=n.encryptedKey;i&&(r.encryptedKey=i),o&&(r.ruleId=o),e.push(r)}),e};
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/js/util/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mini_video/common/toast-coupon/toast-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.show=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(e.content){if(e.page)this.page=e.page;else{var i=getCurrentPages();this.page=i[i.length-1]}this.page&&this.page.setData({toastCoupon:{}}),clearTimeout(this.timeoutId),this.page.setData({toastCoupon:{icon:e.icon||t.WARNING,content:e.content,toastStyle:e.toastStyle,title:e.title,contentStyle:e.contentStyle}}),void 0===e.duration&&(e.duration=1500),e.duration>0&&(this.timeoutId=setTimeout(this.hide.bind(this),e.duration))}},exports.hide=function(){clearTimeout(this.timeoutId),this.page&&this.page.setData({toastCoupon:{}}),delete this.page};var t=exports.ICON={NONE:"none",SUCCESS:"success_circle",LOADING:"waiting_circle",INFO:"info",SEARCH:"search",WARNING:"warn",ERROR:"cancel"};
},{isPage:false,isComponent:false,currentFile:'pages/mini_video/common/toast-coupon/toast-coupon.js'});$gwx64_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_0 || [];
function gz$gwx64_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'show']])
Z([3,'onHandle'])
Z([a,[3,'left_button_wyw btn common_btn adaption_bg_grad_yellow '],[[2,'?:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'available']],[1,''],[1,'disabled']]])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'action']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'clickMod']])
Z([[2,'!'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'available']]])
Z([[6],[[7],[3,'domainData']],[3,'data']])
Z([[7],[3,'floorsData']])
Z([[12],[[7],[3,'actionType']],[[5],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'action']]]])
Z([[7],[3,'itemData']])
Z([[7],[3,'itemIndex']])
Z([[7],[3,'miniSku']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'link']])
Z([a,[3,'background:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'bgColor']],[3,';color:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'textColor']],[3,';flex:1']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'info']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_0=true;
var x=['./pages/mini_video/components/add-cart/add-cart.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_0_1()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'view',['catchtap',1,'class',1,'data-action',2,'data-click-mod',3,'data-disabled',4,'data-domain-data',5,'data-floors-data',6,'data-handle-type',7,'data-item-data',8,'data-item-index',9,'data-mini-sku',10,'data-url',11,'style',12],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,14,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(xC,oD)
}
xC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/add-cart/add-cart.wxml'] = [$gwx64_XC_0, './pages/mini_video/components/add-cart/add-cart.wxml'];else __wxAppCode__['pages/mini_video/components/add-cart/add-cart.wxml'] = $gwx64_XC_0( './pages/mini_video/components/add-cart/add-cart.wxml' );
	;__wxRoute = "pages/mini_video/components/add-cart/add-cart";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/add-cart/add-cart.js";define("pages/mini_video/components/add-cart/add-cart.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var t=require("../../../../bases/component.js"),n=require("../../../../common/utils");new t.JDComponent({properties:{miniSku:String,buttonInfo:Object,domainData:Object,floorsData:Object,itemData:Object,itemIndex:String},behaviors:[],data:{goodsExpo:[],layer:{sku:{show:!1}},skuLayerData:{btnType:"",buyType:0}},observers:{},created:function(){this.onHandle=(0,n.throttle)(this.onHandle,500)},attached:function(){},ready:function(){this.observeButton()},moved:function(){},detached:function(){},methods:{onHandle:function(e){var t=Object.keys(e.currentTarget.dataset).length?e.currentTarget.dataset:e.detail.currentTarget.dataset,n=t.disabled,a=t.handleType;n||this.triggerEvent(a,e)},openSkuLayer:function(){console.log("打开mini商详sku弹层"),this._setLayer("sku",!0)},_setLayer:function(t,n){n?this.setData(e({},"layer."+t+".show",!0)):this.setData(e({},"layer."+t+".show",!1))},onCloseSkuLayer:function(){console.log("关闭mini商详sku弹层"),this._setLayer("sku",!1)},observeButton:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/add-cart/add-cart.js'});require("pages/mini_video/components/add-cart/add-cart.js");$gwx64_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_1 || [];
function gz$gwx64_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_1=true;
var x=['./pages/mini_video/components/collectBtn/collectBtn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/collectBtn/collectBtn.wxml'] = [$gwx64_XC_1, './pages/mini_video/components/collectBtn/collectBtn.wxml'];else __wxAppCode__['pages/mini_video/components/collectBtn/collectBtn.wxml'] = $gwx64_XC_1( './pages/mini_video/components/collectBtn/collectBtn.wxml' );
	;__wxRoute = "pages/mini_video/components/collectBtn/collectBtn";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/collectBtn/collectBtn.js";define("pages/mini_video/components/collectBtn/collectBtn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),e=require("../../common/js/base/index.js"),o=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e.default=t,e}(require("../../../../common/toast/toast.js")),n=require("../../../../common/utils.js"),c=require("../../../../common/login/login.js"),a=require("../../common/js/util/util.js"),i=function(t){return t&&t.__esModule?t:{default:t}}(require("../../common/js/behaviors/report.js"));new t.JDComponent({properties:{fData:{type:Object,value:{}},item:{type:Object,value:{}},rec_broker:{type:String,value:""},channel:{type:String,value:""},itemIndex:{type:Number,value:""},source_rd:{type:String,value:""}},behaviors:[i.default],data:{collectIcon:"https://img12.360buyimg.com/img/s88x88_jfs/t1/174794/39/26140/3966/61dd9307E4da6e4ce/f634745e746f05de.png",cancelCollectionIcon:"https://img12.360buyimg.com/img/s88x88_jfs/t1/89655/22/20767/3514/61dd9306Ea1c75b16/002dafda9b8d12be.png"},observers:{fData:function(t){this.setData({favorState:t&&t.favorState})}},ready:function(){console.log("收藏数据",this.properties.source_rd,this.data.fData)},methods:{collectBtn:(0,n.throttle)(function(t){var e=this.data,o=e.item;e.favorState?this.cancelCollection():this.collection(),this.report({item:o,ptag:"138567.109.8"},0)},300),collection:function(){var t=this,n=this.data.item,i={skuId:(0,a.getProp)(n,"domain.data.skuInfo.skuId")};(0,e.collectionData)(i).then(function(e){switch(e.code){case"0":t.setData({favorState:!0}),o.show({icon:o.ICON.SUCCESS,content:"收藏成功"});break;case"2":o.show({icon:o.ICON.SUCCESS,content:"您已达收藏上限"});break;case"302":(0,c.doLogin)().then(function(){t.collection()}).catch(function(t){console.log("收藏登录异常",t)});break;default:o.show({icon:o.ICON.ERROR,content:"收藏失败"})}}).catch(function(t){o.show({icon:o.ICON.ERROR,content:"收藏失败"})})},cancelCollection:function(){var t=this,n=this.data.item,i={skuId:(0,a.getProp)(n,"domain.data.skuInfo.skuId")};(0,e.cancelCollectionData)(i).then(function(e){switch(e.code){case"0":t.setData({favorState:!1}),o.show({icon:o.ICON.SUCCESS,content:"取消成功"});break;case"302":(0,c.doLogin)().then(function(){t.cancelCollection()}).catch(function(t){console.log("取消收藏登录异常",t)});break;default:o.show({icon:o.ICON.ERROR,content:"取消失败"})}}).catch(function(t){o.show({icon:o.ICON.ERROR,content:"取消失败"})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/collectBtn/collectBtn.js'});require("pages/mini_video/components/collectBtn/collectBtn.js");$gwx64_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[6],[[7],[3,'swiperData']],[3,'autoplay']])
Z([3,'onSwiperChange'])
Z([[6],[[7],[3,'swiperData']],[3,'circular']])
Z([3,'comment-swiper'])
Z([1,3])
Z([[6],[[7],[3,'swiperData']],[3,'interval']])
Z([[6],[[7],[3,'swiperData']],[3,'vertical']])
Z([3,'idx'])
Z([[7],[3,'comments']])
Z(z[10])
Z([a,[3,'comment-image '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'current']],[[7],[3,'idx']]],[[2,'==='],[[7],[3,'type']],[1,0]]],[1,'user-image'],[1,'']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'current']],[[7],[3,'idx']]],[[6],[[7],[3,'item']],[3,'userImageUrl']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'current']],[[7],[3,'idx']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'userImageUrl']]]],[[2,'!=='],[[7],[3,'type']],[1,0]]])
Z([[2,'!=='],[[7],[3,'type']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_2=true;
var x=['./pages/mini_video/components/comment-swiper/comment-swiper.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_2_1()
var oH=_v()
_(r,oH)
if(_oz(z,0,e,s,gg)){oH.wxVkey=1
var cI=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var lK=_mz(z,'swiper',['autoplay',3,'bindchange',1,'circular',2,'class',3,'displayMultipleItems',4,'interval',5,'vertical',6],[],e,s,gg)
var aL=_v()
_(lK,aL)
var tM=function(bO,eN,oP,gg){
var oR=_n('view')
_rz(z,oR,'class',13,bO,eN,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,14,bO,eN,gg)){fS.wxVkey=1
}
var cT=_v()
_(oR,cT)
if(_oz(z,15,bO,eN,gg)){cT.wxVkey=1
}
fS.wxXCkey=1
cT.wxXCkey=1
_(oP,oR)
return oP
}
aL.wxXCkey=2
_2z(z,11,tM,e,s,gg,aL,'item','idx','idx')
_(cI,lK)
var oJ=_v()
_(cI,oJ)
if(_oz(z,16,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(oH,cI)
}
oH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/comment-swiper/comment-swiper.wxml'] = [$gwx64_XC_2, './pages/mini_video/components/comment-swiper/comment-swiper.wxml'];else __wxAppCode__['pages/mini_video/components/comment-swiper/comment-swiper.wxml'] = $gwx64_XC_2( './pages/mini_video/components/comment-swiper/comment-swiper.wxml' );
	;__wxRoute = "pages/mini_video/components/comment-swiper/comment-swiper";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/comment-swiper/comment-swiper.js";define("pages/mini_video/components/comment-swiper/comment-swiper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),e=require("../../common/js/util/util");new t.JDComponent({properties:{productComments:{type:Object,value:{}},swiperData:Object,type:{type:Number,value:0},itemData:Object,itemIndex:String},observers:{productComments:function(t){var n=[];if(0==this.properties.type){var i=(0,e.getProp)(t,"hotCommentTagStatistics");i&&i.map(function(i){var r={content:i.name,nickname:i.count,userImageUrl:(0,e.getProp)(t,"leftIcon")};n.push(r)})}else(n=(0,e.getProp)(t,"comments")).map(function(t){t.content=t.content.replace(/[\r\n]/g," ")});this.setData({comments:n})}},data:{current:0,defaultUserImg:"https://img12.360buyimg.com/img/s80x80_jfs/t1/167388/40/29994/3282/627b27d1Ec3f16bef/e581242d51f23a0c.png"},methods:{onSwiperChange:function(t){this.setData({current:t.detail.current})},clickComment:function(t){this.triggerEvent("clickComment",{e:t,item:this.properties.itemData,index:this.properties.itemIndex,type:this.properties.type})},touchmove:function(){}},ready:function(){}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/comment-swiper/comment-swiper.js'});require("pages/mini_video/components/comment-swiper/comment-swiper.js");$gwx64_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_3 || [];
function gz$gwx64_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'failData']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_3=true;
var x=['./pages/mini_video/components/empty/empty.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_3_1()
var oV=_v()
_(r,oV)
if(_oz(z,0,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/empty/empty.wxml'] = [$gwx64_XC_3, './pages/mini_video/components/empty/empty.wxml'];else __wxAppCode__['pages/mini_video/components/empty/empty.wxml'] = $gwx64_XC_3( './pages/mini_video/components/empty/empty.wxml' );
	;__wxRoute = "pages/mini_video/components/empty/empty";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/empty/empty.js";define("pages/mini_video/components/empty/empty.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{emptyData:{type:Boolean,value:!1},revealLoading:{type:Boolean,value:!1},failData:{type:Boolean,value:!1},emptyUrl:{type:String,value:"https://img12.360buyimg.com/img/s400x400_jfs/t1/92803/37/21160/62754/61d930b4Ec7140cc0/bba3a2705af19fbb.png"},errorText:{type:String,value:""}},behaviors:[],data:{failUrl:"../../common/assets/failPicture.png",emptyTip:"当前数据走丢了，去别的页面逛逛吧",failTip:"当前网络繁忙，请稍后再试~"},ready:function(){this.netWork()},methods:{reload:function(){this.triggerEvent("reload")},netWork:function(){var e=this;wx.getNetworkType({success:function(t){console.log("网络状态获取",t.networkType),"none"==t.networkType&&e.setData({failTip:"啊哦~信号丢到外太空"})}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/empty/empty.js'});require("pages/mini_video/components/empty/empty.js");$gwx64_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_4 || [];
function gz$gwx64_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_4=true;
var x=['./pages/mini_video/components/first-guide/first-guide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_4_1()
var oX=_v()
_(r,oX)
if(_oz(z,0,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/first-guide/first-guide.wxml'] = [$gwx64_XC_4, './pages/mini_video/components/first-guide/first-guide.wxml'];else __wxAppCode__['pages/mini_video/components/first-guide/first-guide.wxml'] = $gwx64_XC_4( './pages/mini_video/components/first-guide/first-guide.wxml' );
	;__wxRoute = "pages/mini_video/components/first-guide/first-guide";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/first-guide/first-guide.js";define("pages/mini_video/components/first-guide/first-guide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{isNew:Boolean},data:{isShow:!1},observers:{isNew:function(e){e&&this.setData({isShow:!0})}},methods:{},created:function(){},ready:function(){var e=this;setTimeout(function(){e.setData({isShow:!1})},4300)}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/first-guide/first-guide.js'});require("pages/mini_video/components/first-guide/first-guide.js");$gwx64_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_5 || [];
function gz$gwx64_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_5=true;
var x=['./pages/mini_video/components/floating/floating.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_5_1()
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
;g="$gwx64_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/floating/floating.wxml'] = [$gwx64_XC_5, './pages/mini_video/components/floating/floating.wxml'];else __wxAppCode__['pages/mini_video/components/floating/floating.wxml'] = $gwx64_XC_5( './pages/mini_video/components/floating/floating.wxml' );
	;__wxRoute = "pages/mini_video/components/floating/floating";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/floating/floating.js";define("pages/mini_video/components/floating/floating.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{floating:{type:Object,value:{}}},observers:{"floating.priceInfo":function(e){e.jdPrice&&Number(e.jdPrice).toFixed(2).replace(".","").length&&this.setData({isShowPrice:Number(e.jdPrice).toFixed(2).replace(".","").length<8})}},data:{isShow:!1},methods:{},created:function(){},ready:function(){var e=this;this.setData({isShow:!0}),setTimeout(function(){e.setData({isShow:!1})},4500),console.log("价格数据",this.properties.priceInfo)}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/floating/floating.js'});require("pages/mini_video/components/floating/floating.js");$gwx64_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_6 || [];
function gz$gwx64_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'show']])
Z([3,'onHandle'])
Z([a,[3,'btn common_btn adaption_bg_grad_red '],[[12],[[7],[3,'setBtnWidth']],[[5],[[7],[3,'buttonInfo']]]],[3,' '],[[2,'?:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'available']],[1,''],[1,'disabled']]])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'clickMod']])
Z([[2,'!'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'available']]])
Z([[6],[[7],[3,'domainData']],[3,'data']])
Z([[7],[3,'floorsData']])
Z([[12],[[7],[3,'actionType']],[[5],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']]]])
Z([[7],[3,'itemData']])
Z([[7],[3,'itemIndex']])
Z([[7],[3,'jumpUrl']])
Z([[7],[3,'miniSku']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'toast']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'link']])
Z([a,[3,'background:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'bgColor']],[3,';color:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'textColor']],[3,';']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'info']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_6=true;
var x=['./pages/mini_video/components/go-buy/go-buy.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_6_1()
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
var b3=_mz(z,'view',['catchtap',1,'class',1,'data-action',2,'data-click-mod',3,'data-disabled',4,'data-domain-data',5,'data-floors-data',6,'data-handle-type',7,'data-item-data',8,'data-item-index',9,'data-jump-url',10,'data-mini-sku',11,'data-toast',12,'data-url',13,'style',14],[],e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,16,e,s,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
_(e2,b3)
}
e2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/go-buy/go-buy.wxml'] = [$gwx64_XC_6, './pages/mini_video/components/go-buy/go-buy.wxml'];else __wxAppCode__['pages/mini_video/components/go-buy/go-buy.wxml'] = $gwx64_XC_6( './pages/mini_video/components/go-buy/go-buy.wxml' );
	;__wxRoute = "pages/mini_video/components/go-buy/go-buy";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/go-buy/go-buy.js";define("pages/mini_video/components/go-buy/go-buy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var t=require("../../../../bases/component.js"),n=require("../../../../common/utils");new t.JDComponent({properties:{miniSku:String,buttonInfo:Object,domainData:Object,floorsData:Object,itemData:Object,itemIndex:String},behaviors:[],data:{},observers:{},created:function(){this.onHandle=(0,n.throttle)(this.onHandle,500)},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{onHandle:function(e){var t=Object.keys(e.currentTarget.dataset).length?e.currentTarget.dataset:e.detail.currentTarget.dataset,n=t.disabled,a=t.handleType;n||(console.log("购买",a),this.triggerEvent(a,e))},openSkuLayer:function(){console.log("打开mini商详sku弹层"),this._setLayer("sku",!0)},_setLayer:function(t,n){n?this.setData(e({},"layer."+t+".show",!0)):this.setData(e({},"layer."+t+".show",!1))},onCloseSkuLayer:function(){console.log("关闭mini商详sku弹层"),this._setLayer("sku",!1)}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/go-buy/go-buy.js'});require("pages/mini_video/components/go-buy/go-buy.js");$gwx64_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_7 || [];
function gz$gwx64_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'slideWarp'])
Z([[7],[3,'showVideoId']])
Z([[2,'?:'],[[7],[3,'videoId']],[[2,'+'],[1,'video_'],[[7],[3,'videoId']]],[1,'']])
Z([[6],[[7],[3,'masterVideo']],[3,'show']])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'=='],[[7],[3,'showVideoId']],[[7],[3,'videoId']]],[[7],[3,'autoPlay']]],[[6],[[7],[3,'masterVideo']],[3,'show']]],[[2,'!'],[[7],[3,'offVideo']]]])
Z([[7],[3,'videoToastShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_7=true;
var x=['./pages/mini_video/components/main-video/main-video.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_7_1()
var o6=_mz(z,'view',['class',0,'data-l',1,'id',1],[],e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,3,e,s,gg)){f7.wxVkey=1
}
var c8=_v()
_(o6,c8)
if(_oz(z,4,e,s,gg)){c8.wxVkey=1
}
var h9=_v()
_(o6,h9)
if(_oz(z,5,e,s,gg)){h9.wxVkey=1
}
f7.wxXCkey=1
c8.wxXCkey=1
h9.wxXCkey=1
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/main-video/main-video.wxml'] = [$gwx64_XC_7, './pages/mini_video/components/main-video/main-video.wxml'];else __wxAppCode__['pages/mini_video/components/main-video/main-video.wxml'] = $gwx64_XC_7( './pages/mini_video/components/main-video/main-video.wxml' );
	;__wxRoute = "pages/mini_video/components/main-video/main-video";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/main-video/main-video.js";define("pages/mini_video/components/main-video/main-video.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../common/wxcontext.js")),i=require("../../../../common/utils.js"),o=require("../../common/js/util/util");new t.JDComponent({options:{pureDataPattern:/^_/},properties:{masterVideo:Object,wareImages:Array,videoId:String,showVideoId:String,itemData:Object,itemIndex:String,isActiveSwiper:Boolean,networkType:String,videoRightIcon:Number},data:{videoToastShow:!1,videoToastText:"",defaultImg:"https://img11.360buyimg.com/jdphoto/s200x164_jfs/t15445/293/1935232823/3508/1cbf2bb8/5a65899bN06385d8b.png",_firstPlay:!0,_videolastTime:0,_videoSwipering:!1,mainVideo:{playUrl:"",play:!1,playing:!1,isFullScreen:!1},mainImagePreload:"",hasMainVideo:!1,offVideo:!1,isFail:!1},observers:{"masterVideo.**":function(t){var e=t&&t.show||!1,i=this.properties.wareImages||[],o=t.coverUrl||i[0].big||defaultImg;this.setData({hasMainVideo:e,imageUrl:o}),this._initFoucsSlide()}},created:function(){this.onShowMainVideo=(0,i.throttle)(this.onShowMainVideo,500)},ready:function(){this.data.videoId&&this.setViewportListener()},methods:{setViewportListener:function(t){var e=this,i=this,o=wx.createIntersectionObserver(this),a=wx.getSystemInfoSync().windowHeight;this.observe=o.relativeToViewport({top:-a/3,bottom:-a/2}),this.observe.observe("#video_"+this.data.videoId,function(t){if(t.intersectionRatio>0){if(console.log("进入"),i.onShowMainVideo(),e.properties.videoRightIcon){var o=e.data,a=o.networkType,s=o.videoId;e.triggerEvent("rightIcon",{networkType:a,videoId:s},{bubbles:!0,composed:!0})}}else e.setData({offVideo:!0}),console.log("离开")})},_initFoucsSlide:function(){this.setData({_videolastTime:0,"mainVideo.playUrl":""}),!(0,o.getProp)(this.data,"mainVideo.playUrl")&&(0,o.getProp)(this.data,"masterVideo.playUrl")&&this.setData({"mainVideo.playUrl":(0,o.getProp)(this.data,"masterVideo.playUrl")});var t=this.data.wareImages;t.length&&this.setData({mainImagePreload:t[0].big}),!this._mainVideoCtx&&(this._mainVideoCtx=e.default.createVideoContext("mainVideo",this)),this.videoCtx=this._mainVideoCtx,this._checkoutPauseStatus()},_handleImagePreload:function(t){var e=this.properties.wareImages,i=void 0===e?[]:e,o=this.properties.masterVideo;this.setData({mainImagePreload:""});var a=this.data.defaultImg;a=t?o.coverUrl?i[0].big||this.data.defaultImg:i.splice(0,1)||this.data.defaultImg:o.coverUrl||i[0].big||this.data.defaultImg,this.setData({imageUrl:a})},_switchVideoStatus:function(){1==(arguments.length>0&&void 0!==arguments[0]?arguments[0]:1)?(this.setData({"mainVideo.play":!0}),this.videoCtx&&this.videoCtx.play()):(this.setData({"mainVideo.play":!1}),this.videoCtx&&this.videoCtx.pause())},_checkoutPauseStatus:function(){this.data.mainVideo.play||this._switchVideoStatus(0)},onImagePreload:function(){this.data.isFail||this._handleImagePreload()},onImagePreloadError:function(t){this.setData({isFail:!0}),this._handleImagePreload(!0)},onShowMainVideo:function(t){var e=this;this.data.hasMainVideo&&(!(0,o.getProp)(this.data,"mainVideo.playUrl")&&(0,o.getProp)(this.data,"masterVideo.playUrl")&&this.setData({"mainVideo.playUrl":(0,o.getProp)(this.data,"masterVideo.playUrl")}),this.properties.networkType?this.setVideo(this.properties.networkType,t):this.getNetWork().then(function(i){e.setVideo(i.networkType,t)}).catch(function(){e.setVideo("none",t)}))},getNetWork:function(){return new Promise(function(t,e){wx.getNetworkType({success:function(e){t(e)},fail:function(){e()}})})},setVideo:function(t,e){var i=this;if(console.log("networkType--------\x3e",t,this.data.networkType),"none"==t&&this.data._firstPlay)return this.setData({videoToastShow:!0,videoToastText:"网络异常，请检查网络后播放"}),this.$clearTimeout(this._videoTimeoutId),void(this._videoTimeoutId=this.$setTimeout(function(){i.setData({videoToastShow:!1})},2e3));if("wifi"!=t){if(!this.properties.showVideoId&&!e)return;this.data._firstPlay&&e&&(this.setData({videoToastShow:!0,videoToastText:"当前为非WiFi网络，请注意流量消耗"}),this.$clearTimeout(this._videoTimeoutId),this._videoTimeoutId=this.$setTimeout(function(){i.setData({videoToastShow:!1})},2e3))}this._switchVideoStatus(1),this.setData({_firstPlay:!1,offVideo:!1}),e?this.triggerEvent("changeVideoId",{e:e,item:this.properties.itemData,index:this.properties.itemIndex}):this.setData({autoPlay:!0})},videoClick:(0,i.throttle)(function(t){this.triggerEvent("videoClick",t)},500),onShowCover:function(){this.data.mainVideo.isFullScreen&&this.videoCtx.exitFullScreen(),this.triggerEvent("videoIsPlay",{isPlay:!1,item:this.properties.itemData,index:this.properties.itemIndex},{bubbles:!0,composed:!0}),this._switchVideoStatus(0),this.triggerEvent("videoFinish",{},{bubbles:!0,composed:!0})},onHandleVideoPause:function(){this.setData({"mainVideo.playing":!1}),this.triggerEvent("videoPause",{},{bubbles:!0,composed:!0})},onHandleVideoPlay:function(){this.setData({"mainVideo.playing":!0}),this.triggerEvent("videoIsPlay",{isPlay:!0,item:this.properties.itemData,index:this.properties.itemIndex}),this.triggerEvent("startPlay",{},{bubbles:!0,composed:!0})},loadedmetadata:function(t){this.triggerEvent("loadedmetadata",{e:t,item:this.properties.itemData,index:this.properties.itemIndex})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/main-video/main-video.js'});require("pages/mini_video/components/main-video/main-video.js");$gwx64_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_8 || [];
function gz$gwx64_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'chart_data'])
Z([[6],[[7],[3,'floorData']],[3,'min']])
Z([[6],[[7],[3,'floorData']],[3,'max']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_8=true;
var x=['./pages/mini_video/components/price-chart/price-chart.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_8_1()
var cAB=_n('view')
_rz(z,cAB,'class',0,e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,1,e,s,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(cAB,lCB)
if(_oz(z,2,e,s,gg)){lCB.wxVkey=1
}
oBB.wxXCkey=1
lCB.wxXCkey=1
_(r,cAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/price-chart/price-chart.wxml'] = [$gwx64_XC_8, './pages/mini_video/components/price-chart/price-chart.wxml'];else __wxAppCode__['pages/mini_video/components/price-chart/price-chart.wxml'] = $gwx64_XC_8( './pages/mini_video/components/price-chart/price-chart.wxml' );
	;__wxRoute = "pages/mini_video/components/price-chart/price-chart";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/price-chart/price-chart.js";define("pages/mini_video/components/price-chart/price-chart.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component.js"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../common/js/behaviors/report.js")),r=require("../../common/js/plugin/wxcharts.js"),o=null;new e.JDComponent({properties:{floorData:{type:Object,value:{}},item:{type:Object,value:{}},priceLabel:{type:String,value:""},rec_broker:{type:String,value:""},channel:{type:String,value:""},itemIndex:{type:Number,value:""},source_rd:{type:String,value:""}},behaviors:[t.default],data:{},observers:{floorData:function(e){var t=this;this.observer&&this.observer.disconnect(),this.observer=this.createIntersectionObserver({observeAll:!0}),this.observer.relativeToViewport({bottom:0}).observe(".chart",function(r){var o=t.properties.item;e&&Object.keys(e).length&&(t.createChart(e),t.report({item:o,ptag:"138567.109.17"},1))})}},detached:function(){},attached:function(){},methods:{createChart:function(e){var t=e.min,i=e.max,a=e.dateList,n=e.priceList,s=this.properties.priceLabel,l=Math.floor(.936*getApp().systemInfo.windowWidth),c=Math.floor(170/750*getApp().systemInfo.windowWidth);this.setData({height:c,width:l}),a.length&&n.length&&(o=new r({Id:"#chart",type:"line",animation:!1,enableScroll:!1,background:"#FFF8FA",dataLabel:!1,legend:!1,dataPointShape:!1,categories:a,xAxis:{gridColor:"#FFF8FA",fontColor:"#808080"},series:[{data:n,color:"#F2150C",format:function(e){return console.log("val",e),e.toFixed(2)}}],yAxis:{min:t,max:i,gridColor:"#FFDEE7",fontColor:"#808080",format:function(e){return s+e.toFixed(2)}},extra:{lineStyle:"curve"},width:l,height:c},this))}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/price-chart/price-chart.js'});require("pages/mini_video/components/price-chart/price-chart.js");$gwx64_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_9 || [];
function gz$gwx64_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'price '],[[2,'?:'],[[7],[3,'marginTop']],[1,''],[1,'price_top']]])
Z([[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'tpl']],[1,9041]],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']]],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']]],[[2,'||'],[[2,'=='],[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'price_hide']],[1,'1']],[[2,'=='],[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'presale_price_hide']],[1,'1']]]])
Z([[6],[[7],[3,'couponGuide']],[3,'purchaseOnePrice']])
Z([[2,'&&'],[[6],[[7],[3,'priceInfo']],[3,'subPrice']],[[6],[[7],[3,'priceInfo']],[3,'priceIcon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_9=true;
var x=['./pages/mini_video/components/price/price.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_9_1()
var tEB=_n('view')
_rz(z,tEB,'class',0,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,1,e,s,gg)){eFB.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){eFB.wxVkey=2
}
else{eFB.wxVkey=3
var bGB=_v()
_(eFB,bGB)
if(_oz(z,3,e,s,gg)){bGB.wxVkey=1
}
else{bGB.wxVkey=2
var oHB=_v()
_(bGB,oHB)
if(_oz(z,4,e,s,gg)){oHB.wxVkey=1
}
oHB.wxXCkey=1
}
bGB.wxXCkey=1
}
eFB.wxXCkey=1
_(r,tEB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/price/price.wxml'] = [$gwx64_XC_9, './pages/mini_video/components/price/price.wxml'];else __wxAppCode__['pages/mini_video/components/price/price.wxml'] = $gwx64_XC_9( './pages/mini_video/components/price/price.wxml' );
	;__wxRoute = "pages/mini_video/components/price/price";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/price/price.js";define("pages/mini_video/components/price/price.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{priceLabel:{type:String,value:""},priceInfo:{type:Object,value:{}},couponGuide:{type:Object,value:{}},marginTop:{type:Boolean,value:!0},jdInfo:{type:Object,value:{}},tpl:Number},ready:function(){console.log("价格数据",this.properties)}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/price/price.js'});require("pages/mini_video/components/price/price.js");$gwx64_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_10 || [];
function gz$gwx64_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_10=true;
var x=['./pages/mini_video/components/share-btn/share-btn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/share-btn/share-btn.wxml'] = [$gwx64_XC_10, './pages/mini_video/components/share-btn/share-btn.wxml'];else __wxAppCode__['pages/mini_video/components/share-btn/share-btn.wxml'] = $gwx64_XC_10( './pages/mini_video/components/share-btn/share-btn.wxml' );
	;__wxRoute = "pages/mini_video/components/share-btn/share-btn";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/share-btn/share-btn.js";define("pages/mini_video/components/share-btn/share-btn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component.js"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../common/js/behaviors/report.js"));new e.JDComponent({properties:{shareIcon:{type:Object,value:{}},title:{type:String,value:""},picture:{type:String,value:""},item:{type:Object,value:{}},smallPicture:{type:String,value:""},cover:{type:String,value:""},jdPrice:{type:String,value:""},rec_broker:{type:String,value:""},channel:{type:String,value:""},itemIndex:{type:Number,value:""}},behaviors:[t.default],methods:{share:function(){var e=this.properties,t=e.title,r=e.picture,i=e.item,u=e.smallPicture,a=e.cover,c=e.jdPrice;this.triggerEvent("clickShare",{title:t,picture:r,smallPicture:u,cover:a,jdPrice:c},{bubbles:!0,composed:!0}),this.report({item:i,ptag:"138567.109.9"},0)}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/share-btn/share-btn.js'});require("pages/mini_video/components/share-btn/share-btn.js");$gwx64_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_11 || [];
function gz$gwx64_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_11=true;
var x=['./pages/mini_video/components/shop-btn/shop-btn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/shop-btn/shop-btn.wxml'] = [$gwx64_XC_11, './pages/mini_video/components/shop-btn/shop-btn.wxml'];else __wxAppCode__['pages/mini_video/components/shop-btn/shop-btn.wxml'] = $gwx64_XC_11( './pages/mini_video/components/shop-btn/shop-btn.wxml' );
	;__wxRoute = "pages/mini_video/components/shop-btn/shop-btn";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/shop-btn/shop-btn.js";define("pages/mini_video/components/shop-btn/shop-btn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component.js"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../common/js/behaviors/report.js"));new e.JDComponent({properties:{shopEntry:{type:Object,value:{}},item:{type:Object,value:{}},rec_broker:{type:String,value:""},channel:{type:String,value:""},itemIndex:{type:Number,value:""},source_rd:{type:String,value:""}},behaviors:[t.default],methods:{goShop:function(e){var t=e.currentTarget.dataset.link,r=this.properties.item,o=(r.domain&&r.domain.data&&r.domain.data.shopInfo).shopId;this.report({item:r,ptag:"138567.109.7",shopid:o},0),this.$goto(t)}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/shop-btn/shop-btn.js'});require("pages/mini_video/components/shop-btn/shop-btn.js");$gwx64_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_12 || [];
function gz$gwx64_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_12=true;
var x=['./pages/mini_video/components/shop/shop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/shop/shop.wxml'] = [$gwx64_XC_12, './pages/mini_video/components/shop/shop.wxml'];else __wxAppCode__['pages/mini_video/components/shop/shop.wxml'] = $gwx64_XC_12( './pages/mini_video/components/shop/shop.wxml' );
	;__wxRoute = "pages/mini_video/components/shop/shop";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/shop/shop.js";define("pages/mini_video/components/shop/shop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{shopInfo:{type:Object,value:void 0}},methods:{goShop:function(o){var e=o.currentTarget.dataset.link;this.$goto(e)}},ready:function(){console.log("店铺数据",this.properties.shopInfo)}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/shop/shop.js'});require("pages/mini_video/components/shop/shop.js");$gwx64_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_13 || [];
function gz$gwx64_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'sku-services_wrap '],[[7],[3,'skinStyle']]])
Z([[7],[3,'loading']])
Z([[2,'>'],[[6],[[6],[[7],[3,'addedService']],[3,'originFac']],[3,'length']],[1,0]])
Z([3,'groupIndex'])
Z([3,'group'])
Z([[6],[[7],[3,'addedService']],[3,'originFac']])
Z([3,'title'])
Z([[6],[[7],[3,'group']],[3,'subService']])
Z([3,'sku'])
Z([3,'onCheck'])
Z([a,[3,'services_group_list_item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'checked']],[1,'checked'],[1,'']]])
Z([[7],[3,'groupIndex']])
Z([[6],[[7],[3,'item']],[3,'sku']])
Z([3,'originFac'])
Z([[6],[[7],[3,'item']],[3,'iconText']])
Z([[6],[[7],[3,'item']],[3,'text2']])
Z([[2,'>'],[[6],[[6],[[7],[3,'addedService']],[3,'baozhang']],[3,'length']],[1,0]])
Z(z[3])
Z(z[4])
Z([[6],[[7],[3,'addedService']],[3,'baozhang']])
Z(z[6])
Z([3,'services_group common_module_header'])
Z([[2,'&&'],[[6],[[7],[3,'group']],[3,'linkDesc']],[[6],[[7],[3,'group']],[3,'linkUrl']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z([a,z[10][1],z[10][2]])
Z(z[11])
Z(z[12])
Z([3,'baozhang'])
Z(z[14])
Z(z[15])
Z([[2,'>'],[[6],[[6],[[7],[3,'addedService']],[3,'svcplus']],[3,'length']],[1,0]])
Z(z[3])
Z(z[4])
Z([[6],[[7],[3,'addedService']],[3,'svcplus']])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z([a,z[10][1],z[10][2]])
Z(z[11])
Z(z[12])
Z([3,'svcplus'])
Z([3,'service_header'])
Z([[6],[[7],[3,'item']],[3,'isFavor']])
Z(z[14])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_13=true;
var x=['./pages/mini_video/components/sku-layer/sku-added-service/sku-added-service.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_13_1()
var hMB=_n('view')
_rz(z,hMB,'class',0,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,1,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,2,e,s,gg)){cOB.wxVkey=1
var aRB=_v()
_(cOB,aRB)
var tSB=function(bUB,eTB,oVB,gg){
var oXB=_v()
_(oVB,oXB)
var fYB=function(h1B,cZB,o2B,gg){
var o4B=_mz(z,'view',['bind:tap',9,'class',1,'data-gindex',2,'data-sku',3,'data-type',4],[],h1B,cZB,gg)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,14,h1B,cZB,gg)){l5B.wxVkey=1
}
var a6B=_v()
_(o4B,a6B)
if(_oz(z,15,h1B,cZB,gg)){a6B.wxVkey=1
}
l5B.wxXCkey=1
a6B.wxXCkey=1
_(o2B,o4B)
return o2B
}
oXB.wxXCkey=2
_2z(z,7,fYB,bUB,eTB,gg,oXB,'item','index','sku')
return oVB
}
aRB.wxXCkey=2
_2z(z,5,tSB,e,s,gg,aRB,'group','groupIndex','title')
}
var oPB=_v()
_(hMB,oPB)
if(_oz(z,16,e,s,gg)){oPB.wxVkey=1
var t7B=_v()
_(oPB,t7B)
var e8B=function(o0B,b9B,xAC,gg){
var fCC=_n('view')
_rz(z,fCC,'class',21,o0B,b9B,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,22,o0B,b9B,gg)){cDC.wxVkey=1
}
var hEC=_v()
_(fCC,hEC)
var oFC=function(oHC,cGC,lIC,gg){
var tKC=_mz(z,'view',['bind:tap',25,'class',1,'data-gindex',2,'data-sku',3,'data-type',4],[],oHC,cGC,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,30,oHC,cGC,gg)){eLC.wxVkey=1
}
var bMC=_v()
_(tKC,bMC)
if(_oz(z,31,oHC,cGC,gg)){bMC.wxVkey=1
}
eLC.wxXCkey=1
bMC.wxXCkey=1
_(lIC,tKC)
return lIC
}
hEC.wxXCkey=2
_2z(z,23,oFC,o0B,b9B,gg,hEC,'item','index','sku')
cDC.wxXCkey=1
_(xAC,fCC)
return xAC
}
t7B.wxXCkey=2
_2z(z,19,e8B,e,s,gg,t7B,'group','groupIndex','title')
}
var lQB=_v()
_(hMB,lQB)
if(_oz(z,32,e,s,gg)){lQB.wxVkey=1
var oNC=_v()
_(lQB,oNC)
var xOC=function(fQC,oPC,cRC,gg){
var oTC=_v()
_(cRC,oTC)
var cUC=function(lWC,oVC,aXC,gg){
var eZC=_mz(z,'view',['bind:tap',39,'class',1,'data-gindex',2,'data-sku',3,'data-type',4],[],lWC,oVC,gg)
var o2C=_n('view')
_rz(z,o2C,'class',44,lWC,oVC,gg)
var x3C=_v()
_(o2C,x3C)
if(_oz(z,45,lWC,oVC,gg)){x3C.wxVkey=1
}
var o4C=_v()
_(o2C,o4C)
if(_oz(z,46,lWC,oVC,gg)){o4C.wxVkey=1
}
x3C.wxXCkey=1
o4C.wxXCkey=1
_(eZC,o2C)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,47,lWC,oVC,gg)){b1C.wxVkey=1
}
b1C.wxXCkey=1
_(aXC,eZC)
return aXC
}
oTC.wxXCkey=2
_2z(z,37,cUC,fQC,oPC,gg,oTC,'item','index','sku')
return cRC
}
oNC.wxXCkey=2
_2z(z,35,xOC,e,s,gg,oNC,'group','groupIndex','title')
}
oNB.wxXCkey=1
cOB.wxXCkey=1
oPB.wxXCkey=1
lQB.wxXCkey=1
_(r,hMB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/sku-layer/sku-added-service/sku-added-service.wxml'] = [$gwx64_XC_13, './pages/mini_video/components/sku-layer/sku-added-service/sku-added-service.wxml'];else __wxAppCode__['pages/mini_video/components/sku-layer/sku-added-service/sku-added-service.wxml'] = $gwx64_XC_13( './pages/mini_video/components/sku-layer/sku-added-service/sku-added-service.wxml' );
	;__wxRoute = "pages/mini_video/components/sku-layer/sku-added-service/sku-added-service";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/sku-layer/sku-added-service/sku-added-service.js";define("pages/mini_video/components/sku-layer/sku-added-service/sku-added-service.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),c=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../common/wxcontext.js")),i=require("../../../common/js/util/util.js");new e.JDComponent({properties:{skinStyle:String,skuId:{type:String,observer:function(e,c){c&&"0"!=e&&this._deleteAllChecked()}},addedService:Object},behaviors:[],data:{checkedIdMap:{originFac:[],baozhang:[],svcplus:[]}},ready:function(){var e=this;c.default.JD.events.listen("item.adderss.switch",function(){e._deleteAllChecked()})},methods:{onCheck:function(e){var c=this,i=e.currentTarget.dataset,n=i.sku,s=i.type,t=i.gindex,d=this.data,r=d.checkedIdMap,a=d.addedService;if(r[s]){if(r[s].includes(n))this._deleteCheckedId(r[s],n);else{var o=a[s]||[];(o[t]&&o[t].subService||[]).forEach(function(e){r[s].includes(e.sku)&&c._deleteCheckedId(r[s],e.sku)}),r[s].push(n)}this.triggerEvent("onUpdateAddedServices",{choosedAddedServices:this._organizeServices(a,r)}),this.setData({checkedIdMap:r})}},onGotoServiceIntroduce:function(e){var c=this.data,n=c.skuId,s=c.checkedIdMap,t=void 0===s?{}:s,d=c.addedService,r=void 0===d?{}:d,a=e.currentTarget.dataset,o=a.gindex,u=a.linkUrl,h=[];r&&r.baozhang&&r.baozhang[o]&&r.baozhang[o].subService&&r.baozhang[o].subService.forEach(function(e){h.push(e&&e.sku)});var v=t.baozhang&&h.filter(function(e){if(t.baozhang.includes(e))return e})[0]||h[0];(0,i.gotoUrl)(this,{url:u+"?mainSkuId="+n+"&bindSkuId="+v})},_deleteCheckedId:function(e,c){e.forEach(function(i,n){i===c&&e.splice(n,1)})},_deleteAllChecked:function(){var e=this;this.setData({"checkedIdMap.originFac":[],"checkedIdMap.baozhang":[],"checkedIdMap.svcplus":[]},function(){var c=e.data,i=c.addedService,n=c.checkedIdMap;e.triggerEvent("onUpdateAddedServices",{choosedAddedServices:e._organizeServices(i,n)})})},_organizeServices:function(e,c){var i={ycServices:[],extServices:[],svcplus:[]};return e.originFac&&e.originFac.forEach(function(e){e.subService&&e.subService.forEach(function(e){c.originFac.includes(e.sku)&&i.ycServices.push(e)})}),e.baozhang&&e.baozhang.forEach(function(e){e.subService&&e.subService.forEach(function(e){c.baozhang.includes(e.sku)&&i.extServices.push(e)})}),e.svcplus&&e.svcplus.forEach(function(e){e.subService&&e.subService.forEach(function(e){c.svcplus.includes(e.sku)&&i.svcplus.push(e)})}),i}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/sku-layer/sku-added-service/sku-added-service.js'});require("pages/mini_video/components/sku-layer/sku-added-service/sku-added-service.js");$gwx64_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_14 || [];
function gz$gwx64_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'afterDiscount'])
Z([[6],[[7],[3,'afterDiscount']],[3,'price']])
Z([3,'jdDoublePrice'])
Z([[7],[3,'mainPrice']])
Z([[7],[3,'mainDesc']])
Z([[7],[3,'subPrice']])
Z([[7],[3,'subDesc']])
Z([3,'noscroll'])
Z([3,'sku-layer popup_layer'])
Z([a,[3,'popup__main radius_top '],[[2,'?:'],[[7],[3,'isShowPopup']],[1,'show'],[1,'']]])
Z([[2,'?:'],[[7],[3,'containerHeight']],[[2,'+'],[1,'height: '],[[7],[3,'containerHeight']]],[1,'']])
Z([3,'sku-layer__header-info'])
Z([[2,'&&'],[[6],[[7],[3,'property']],[3,'isPingou']],[[2,'!='],[[6],[[7],[3,'othersData']],[3,'buyType']],[1,1]]])
Z([[6],[[6],[[7],[3,'jxPingou']],[3,'pgBanner']],[3,'layerTag']])
Z([a,[3,'sku-layer__header-price price-area pingou '],[[7],[3,'headerClass']]])
Z([[6],[[7],[3,'jxSpecPrice']],[3,'newerPrice']])
Z([[6],[[7],[3,'layerRender']],[3,'pretext']])
Z([[6],[[7],[3,'jxPingou']],[3,'pgPrice']])
Z([[7],[3,'hasSetData']])
Z([[2,'!=='],[[6],[[7],[3,'couponGuide']],[3,'showInLayer']],[1,false]])
Z([[9],[[8],'afterDiscount',[[7],[3,'afterDiscount']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]])
Z(z[0])
Z([[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'layerTag']])
Z([a,[3,'sku-layer__header-price '],z[14][2],[3,' price-area jd-area '],[[2,'?:'],[[7],[3,'skinStyle']],[1,'pingou'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'afterDiscount']],[3,'price']],[1,'with_after_discount_price'],[1,'']]])
Z([[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'price_origin']])
Z([[2,'=='],[[6],[[7],[3,'othersData']],[3,'btnType']],[1,'subscribe']])
Z([[2,'=='],[[6],[[7],[3,'othersData']],[3,'btnType']],[1,'buy']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[1,'预约价：']]],[[8],'mainPrice',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'price_presell']]]],[[8],'subLabel',[1,'京东价：']]],[[8],'subPrice',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'price_origin']]]])
Z(z[2])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'price_hide']],[1,1]])
Z([[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'bannerType']],[1,3]],[[2,'=='],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'bannerType']],[1,18]]])
Z([[2,'=='],[[6],[[7],[3,'othersData']],[3,'btnType']],[1,'addToCart']])
Z([[7],[3,'isPingouXcx']])
Z([[9],[[9],[[9],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[1,'现货价']]],[[8],'mainPrice',[[6],[[7],[3,'priceInfo']],[3,'jdPrice']]]])
Z(z[2])
Z(z[32])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[1,'预售价：']]],[[8],'mainPrice',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_price']]]],[[8],'subLabel',[1,'定金：']]],[[8],'subPrice',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_earnest']]]],[[8],'subDesc',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_earnest_desc']]]])
Z(z[2])
Z([[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_earnest']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'type',[1,'justify']],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[1,'定金']]],[[8],'mainPrice',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_earnest']]]],[[8],'mainDesc',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_earnest_desc']]]],[[8],'subLabel',[1,'预售价']]],[[8],'subPrice',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_price']]]])
Z(z[2])
Z([[9],[[9],[[9],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[1,'预售价']]],[[8],'mainPrice',[[6],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'ext']],[3,'yushou_price']]]])
Z(z[2])
Z([[2,'&&'],[[6],[[7],[3,'property']],[3,'isPingou']],[[2,'!'],[[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'jxPingou']],[3,'singlePrice']]]]]])
Z([3,'price_main'])
Z([3,'price_main-content adaption_color_red'])
Z(z[15])
Z([[2,'&&'],[[7],[3,'hasSetData']],[[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']]]]])
Z([[2,'||'],[[6],[[6],[[7],[3,'jdInfo']],[3,'jdBanner']],[3,'layerPriceDesc']],[[6],[[6],[[7],[3,'jxPingou']],[3,'pgBanner']],[3,'layerPriceDesc']]])
Z(z[19])
Z(z[20])
Z(z[0])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'!'],[[7],[3,'isPingouXcx']]],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'jxSpecPrice']],[3,'newerPrice']]],[[2,'!'],[[6],[[7],[3,'afterDiscount']],[3,'price']]]]],[[6],[[7],[3,'priceInfo']],[3,'priceIcon']]],[[2,'!'],[[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'subPrice']]]]]],[[2,'>'],[[2,'-'],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']],[[6],[[7],[3,'priceInfo']],[3,'subPrice']]],[1,0]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isPingouXcx']]],[[2,'!'],[[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'linePrice']]]]]],[[2,'>'],[[2,'-'],[[6],[[7],[3,'priceInfo']],[3,'linePrice']],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']]],[1,0]]]])
Z([[2,'&&'],[[7],[3,'baitiaoFfk']],[[6],[[7],[3,'baitiaoFfk']],[3,'doc']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'property']],[3,'isPingou']]],[[2,'!'],[[7],[3,'isPingouXcx']]]])
Z([3,'common_padding_left common_padding_right'])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[6],[[6],[[7],[3,'jxPingou']],[3,'pgBanner']],[3,'layerTxt']],[3,'length']],[1,0]],[[2,'!='],[[6],[[7],[3,'othersData']],[3,'buyType']],[1,1]]],[[2,'!='],[[6],[[7],[3,'othersData']],[3,'buyType']],[[2,'-'],[1,1]]]])
Z([3,'sku-layer__panel'])
Z([3,'index'])
Z([3,'skuProp'])
Z([[6],[[7],[3,'colorSizeInfo']],[3,'colorSize']])
Z([3,'name'])
Z([[2,'>='],[[6],[[6],[[7],[3,'skuProp']],[3,'buttons']],[3,'length']],[1,1]])
Z([3,'idx'])
Z([[6],[[7],[3,'skuProp']],[3,'buttons']])
Z(z[63])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'carSkuLocShop']],[3,'show']])
Z([[6],[[7],[3,'carSkuLocShop']],[3,'serviceList']])
Z(z[58])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'carSkuLocShop']],[3,'forceSetUp']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,1]]])
Z([[2,'=='],[[6],[[7],[3,'carSkuLocShop']],[3,'locShopSetupStatus']],[1,'1']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSuit']]],[[6],[[6],[[7],[3,'promo3cGift']],[3,'pool']],[3,'length']]])
Z([3,'onGotoGiftList'])
Z([3,'gift-pool__list'])
Z([[2,'=='],[[6],[[7],[3,'promo3cGift']],[3,'type']],[1,1]])
Z(z[63])
Z([[6],[[6],[[6],[[7],[3,'promo3cGift']],[3,'pool']],[1,0]],[3,'selectedArr']])
Z([[2,'<'],[[7],[3,'idx']],[1,4]])
Z([3,'gift-pool__images'])
Z(z[63])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'num']],[1,1]])
Z([[2,'=='],[[7],[3,'idx']],[1,4]])
Z([[2,'>'],[[6],[[6],[[7],[3,'promo3cGift']],[3,'pool']],[3,'length']],[1,4]])
Z([[7],[3,'isLoading']])
Z([[2,'&&'],[[7],[3,'addedService']],[[6],[[7],[3,'addedService']],[3,'tip']]])
Z([[7],[3,'addedService']])
Z([3,'onUpdateAddedServices'])
Z([[7],[3,'skinStyle']])
Z([[6],[[7],[3,'skuInfo']],[3,'skuId']])
Z([[2,'&&'],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[[2,'||'],[[2,'!'],[[6],[[7],[3,'property']],[3,'isPingou']]],[[2,'!='],[[6],[[7],[3,'othersData']],[3,'buyType']],[1,1]]]])
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'canBuy']],[[6],[[7],[3,'afterDiscount']],[3,'price']]])
Z([[2,'=='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'type']],[1,1]])
Z([[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'type']],[1,3]],[[2,'=='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'type']],[1,7]]])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'othersData']],[3,'buyType']],[1,3]],[[7],[3,'showJoinTuan']]])
Z([3,'onHandle'])
Z([a,[3,'sku-layer__tips pintuan '],[[2,'?:'],[[2,'=='],[[7],[3,'xintuan']],[1,3]],[1,'new'],[1,'']]])
Z([3,'joinTuan'])
Z([[6],[[7],[3,'tuanInfo']],[3,'activeId']])
Z([3,'1'])
Z([[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'type']],[1,9]],[1,'onHandleKlDownload'],[1,'onJoinTuan']])
Z([[6],[[7],[3,'tuanInfo']],[3,'tuanOwnerUrl']])
Z([[6],[[7],[3,'tuanInfo']],[3,'tuanOwnerNickname']])
Z([[6],[[7],[3,'tuanInfo']],[3,'tuanId']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isTuanOfFriend']]],[[2,'!='],[[7],[3,'xintuan']],[1,3]]])
Z([[2,'=='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'type']],[1,8]])
Z([[2,'=='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'type']],[1,12]])
Z(z[95])
Z([3,'sku-layer__tips guide'])
Z([3,'onJump'])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'link']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'tips']],[3,'linkDesc']])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'othersData']],[3,'buyType']],[1,0]],[[2,'=='],[[6],[[7],[3,'othersData']],[3,'buyType']],[1,'']]])
Z([3,'sku-layer__btn'])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'addCart']],[3,'show']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'show']])
Z(z[95])
Z([a,[3,'btn common_btn adaption_bg_grad_yellow '],[[2,'?:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'available']],[1,''],[1,'disabled']]])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'action']])
Z([[2,'!'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'available']]])
Z([[12],[[7],[3,'actionType']],[[5],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'action']]]])
Z([[7],[3,'jumpUrl']])
Z([a,[3,'background-image:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'bgColor']],[3,';color:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'textColor']],[3,';']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'main']],[3,'info']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'show']])
Z(z[95])
Z([a,[3,'btn common_btn adaption_bg_grad_red '],[[12],[[7],[3,'setBtnWidth']],[[5],[[7],[3,'buttonInfo']]]],z[23][5],[[2,'?:'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'available']],[1,''],[1,'disabled']]])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']],[1,'friend_tuan']],[[7],[3,'isTuanOfFriend']]],[[6],[[7],[3,'tuanInfo']],[3,'activeId']],[1,'']])
Z([[2,'!'],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'available']]])
Z([[12],[[7],[3,'actionType']],[[5],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']]]])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']],[1,'friend_tuan']],[[7],[3,'isTuanOfFriend']]],[[6],[[7],[3,'tuanInfo']],[3,'tuanOwnerUrl']],[1,'']])
Z(z[121])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']],[1,'friend_tuan']],[[7],[3,'isTuanOfFriend']]],[[6],[[7],[3,'tuanInfo']],[3,'tuanOwnerNickname']],[1,'']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'toast']])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'action']],[1,'friend_tuan']],[[7],[3,'isTuanOfFriend']]],[[6],[[7],[3,'tuanInfo']],[3,'tuanId']],[1,'']])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'link']])
Z([a,z[122][1],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'bgColor']],z[122][3],[[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'textColor']],z[122][5]])
Z([[6],[[6],[[7],[3,'buttonInfo']],[3,'second']],[3,'info']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_14=true;
var x=['./pages/mini_video/components/sku-layer/sku-layer.wxml','../../../../common/toast/toast.wxml'];d_[x[0]]={}
d_[x[0]]["afterDiscount"]=function(e,s,r,gg){
var z=gz$gwx64_XC_14_1()
var b=x[0]+':afterDiscount'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mini_video/components/sku-layer/sku-layer.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["jdDoublePrice"]=function(e,s,r,gg){
var z=gz$gwx64_XC_14_1()
var b=x[0]+':jdDoublePrice'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mini_video/components/sku-layer/sku-layer.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,3,e,s,gg)){oB.wxVkey=1
var oD=_v()
_(oB,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
var fE=_v()
_(xC,fE)
if(_oz(z,6,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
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
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_14_1()
var c6C=e_[x[0]].i
var h7C=_mz(z,'view',['catchtouchmove',7,'class',1],[],e,s,gg)
var o8C=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var lAD=_n('view')
_rz(z,lAD,'class',11,e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,12,e,s,gg)){aBD.wxVkey=1
var bED=_v()
_(aBD,bED)
if(_oz(z,13,e,s,gg)){bED.wxVkey=1
}
var oFD=_n('view')
_rz(z,oFD,'class',14,e,s,gg)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,15,e,s,gg)){xGD.wxVkey=1
}
else{xGD.wxVkey=2
var fID=_v()
_(xGD,fID)
if(_oz(z,16,e,s,gg)){fID.wxVkey=1
}
var cJD=_v()
_(xGD,cJD)
if(_oz(z,17,e,s,gg)){cJD.wxVkey=1
}
else{cJD.wxVkey=2
var hKD=_v()
_(cJD,hKD)
if(_oz(z,18,e,s,gg)){hKD.wxVkey=1
}
hKD.wxXCkey=1
}
fID.wxXCkey=1
cJD.wxXCkey=1
}
var oHD=_v()
_(oFD,oHD)
if(_oz(z,19,e,s,gg)){oHD.wxVkey=1
var oLD=_v()
_(oHD,oLD)
var cMD=_oz(z,21,e,s,gg)
var oND=_gd(x[0],cMD,e_,d_)
if(oND){
var lOD=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
oLD.wxXCkey=3
oND(lOD,lOD,oLD,gg)
gg.f=cur_globalf
}
else _w(cMD,x[0],72,42)
}
xGD.wxXCkey=1
oHD.wxXCkey=1
_(aBD,oFD)
bED.wxXCkey=1
}
else{aBD.wxVkey=2
var aPD=_v()
_(aBD,aPD)
if(_oz(z,22,e,s,gg)){aPD.wxVkey=1
}
var tQD=_n('view')
_rz(z,tQD,'class',23,e,s,gg)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,24,e,s,gg)){eRD.wxVkey=1
var bSD=_n('view')
var oTD=_v()
_(bSD,oTD)
if(_oz(z,25,e,s,gg)){oTD.wxVkey=1
}
else if(_oz(z,26,e,s,gg)){oTD.wxVkey=2
}
else{oTD.wxVkey=3
var xUD=_v()
_(oTD,xUD)
var oVD=_oz(z,28,e,s,gg)
var fWD=_gd(x[0],oVD,e_,d_)
if(fWD){
var cXD=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
xUD.wxXCkey=3
fWD(cXD,cXD,xUD,gg)
gg.f=cur_globalf
}
else _w(oVD,x[0],104,46)
}
oTD.wxXCkey=1
_(eRD,bSD)
}
else if(_oz(z,29,e,s,gg)){eRD.wxVkey=2
}
else if(_oz(z,30,e,s,gg)){eRD.wxVkey=3
var hYD=_n('view')
var oZD=_v()
_(hYD,oZD)
if(_oz(z,31,e,s,gg)){oZD.wxVkey=1
var c1D=_v()
_(oZD,c1D)
if(_oz(z,32,e,s,gg)){c1D.wxVkey=1
}
else{c1D.wxVkey=2
var o2D=_v()
_(c1D,o2D)
var l3D=_oz(z,34,e,s,gg)
var a4D=_gd(x[0],l3D,e_,d_)
if(a4D){
var t5D=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
o2D.wxXCkey=3
a4D(t5D,t5D,o2D,gg)
gg.f=cur_globalf
}
else _w(l3D,x[0],120,50)
}
c1D.wxXCkey=1
}
else{oZD.wxVkey=2
var e6D=_v()
_(oZD,e6D)
if(_oz(z,35,e,s,gg)){e6D.wxVkey=1
var b7D=_v()
_(e6D,b7D)
var o8D=_oz(z,37,e,s,gg)
var x9D=_gd(x[0],o8D,e_,d_)
if(x9D){
var o0D=_1z(z,36,e,s,gg) || {}
var cur_globalf=gg.f
b7D.wxXCkey=3
x9D(o0D,o0D,b7D,gg)
gg.f=cur_globalf
}
else _w(o8D,x[0],125,50)
}
else if(_oz(z,38,e,s,gg)){e6D.wxVkey=2
var fAE=_v()
_(e6D,fAE)
var cBE=_oz(z,40,e,s,gg)
var hCE=_gd(x[0],cBE,e_,d_)
if(hCE){
var oDE=_1z(z,39,e,s,gg) || {}
var cur_globalf=gg.f
fAE.wxXCkey=3
hCE(oDE,oDE,fAE,gg)
gg.f=cur_globalf
}
else _w(cBE,x[0],128,50)
}
else{e6D.wxVkey=3
var cEE=_v()
_(e6D,cEE)
var oFE=_oz(z,42,e,s,gg)
var lGE=_gd(x[0],oFE,e_,d_)
if(lGE){
var aHE=_1z(z,41,e,s,gg) || {}
var cur_globalf=gg.f
cEE.wxXCkey=3
lGE(aHE,aHE,cEE,gg)
gg.f=cur_globalf
}
else _w(oFE,x[0],131,50)
}
e6D.wxXCkey=1
}
oZD.wxXCkey=1
_(eRD,hYD)
}
else if(_oz(z,43,e,s,gg)){eRD.wxVkey=4
}
else{eRD.wxVkey=5
var eJE=_n('view')
_rz(z,eJE,'class',44,e,s,gg)
var oLE=_n('view')
_rz(z,oLE,'class',45,e,s,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,46,e,s,gg)){xME.wxVkey=1
}
else{xME.wxVkey=2
var oNE=_v()
_(xME,oNE)
if(_oz(z,47,e,s,gg)){oNE.wxVkey=1
}
else{oNE.wxVkey=2
var fOE=_v()
_(oNE,fOE)
if(_oz(z,48,e,s,gg)){fOE.wxVkey=1
}
fOE.wxXCkey=1
}
oNE.wxXCkey=1
}
xME.wxXCkey=1
_(eJE,oLE)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,49,e,s,gg)){bKE.wxVkey=1
var cPE=_v()
_(bKE,cPE)
var hQE=_oz(z,51,e,s,gg)
var oRE=_gd(x[0],hQE,e_,d_)
if(oRE){
var cSE=_1z(z,50,e,s,gg) || {}
var cur_globalf=gg.f
cPE.wxXCkey=3
oRE(cSE,cSE,cPE,gg)
gg.f=cur_globalf
}
else _w(hQE,x[0],154,50)
}
bKE.wxXCkey=1
_(eRD,eJE)
var tIE=_v()
_(eRD,tIE)
if(_oz(z,52,e,s,gg)){tIE.wxVkey=1
}
tIE.wxXCkey=1
}
eRD.wxXCkey=1
_(aBD,tQD)
aPD.wxXCkey=1
}
var tCD=_v()
_(lAD,tCD)
if(_oz(z,53,e,s,gg)){tCD.wxVkey=1
}
var eDD=_v()
_(lAD,eDD)
if(_oz(z,54,e,s,gg)){eDD.wxVkey=1
}
aBD.wxXCkey=1
tCD.wxXCkey=1
eDD.wxXCkey=1
_(o8C,lAD)
var oTE=_n('view')
_rz(z,oTE,'class',55,e,s,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,56,e,s,gg)){lUE.wxVkey=1
}
var tWE=_n('view')
_rz(z,tWE,'class',57,e,s,gg)
var x1E=_v()
_(tWE,x1E)
var o2E=function(c4E,f3E,h5E,gg){
var c7E=_v()
_(h5E,c7E)
if(_oz(z,62,c4E,f3E,gg)){c7E.wxVkey=1
var o8E=_v()
_(c7E,o8E)
var l9E=function(tAF,a0E,eBF,gg){
var oDF=_v()
_(eBF,oDF)
if(_oz(z,66,tAF,a0E,gg)){oDF.wxVkey=1
}
oDF.wxXCkey=1
return eBF
}
o8E.wxXCkey=2
_2z(z,64,l9E,c4E,f3E,gg,o8E,'item','idx','idx')
}
c7E.wxXCkey=1
return h5E
}
x1E.wxXCkey=2
_2z(z,60,o2E,e,s,gg,x1E,'skuProp','index','name')
var eXE=_v()
_(tWE,eXE)
if(_oz(z,67,e,s,gg)){eXE.wxVkey=1
var oFF=_v()
_(eXE,oFF)
var fGF=function(hIF,cHF,oJF,gg){
var oLF=_v()
_(oJF,oLF)
if(_oz(z,70,hIF,cHF,gg)){oLF.wxVkey=1
}
oLF.wxXCkey=1
return oJF
}
oFF.wxXCkey=2
_2z(z,68,fGF,e,s,gg,oFF,'item','index','index')
var xEF=_v()
_(eXE,xEF)
if(_oz(z,71,e,s,gg)){xEF.wxVkey=1
}
xEF.wxXCkey=1
}
var bYE=_v()
_(tWE,bYE)
if(_oz(z,72,e,s,gg)){bYE.wxVkey=1
var lMF=_mz(z,'view',['bindtap',73,'class',1],[],e,s,gg)
var aNF=_v()
_(lMF,aNF)
if(_oz(z,75,e,s,gg)){aNF.wxVkey=1
var tOF=_v()
_(aNF,tOF)
var ePF=function(oRF,bQF,xSF,gg){
var fUF=_v()
_(xSF,fUF)
if(_oz(z,78,oRF,bQF,gg)){fUF.wxVkey=1
var hWF=_n('view')
_rz(z,hWF,'class',79,oRF,bQF,gg)
var oXF=_v()
_(hWF,oXF)
if(_oz(z,81,oRF,bQF,gg)){oXF.wxVkey=1
}
oXF.wxXCkey=1
_(fUF,hWF)
}
var cVF=_v()
_(xSF,cVF)
if(_oz(z,82,oRF,bQF,gg)){cVF.wxVkey=1
}
fUF.wxXCkey=1
cVF.wxXCkey=1
return xSF
}
tOF.wxXCkey=2
_2z(z,77,ePF,e,s,gg,tOF,'item','idx','')
}
else{aNF.wxVkey=2
var cYF=_v()
_(aNF,cYF)
if(_oz(z,83,e,s,gg)){cYF.wxVkey=1
}
cYF.wxXCkey=1
}
aNF.wxXCkey=1
_(bYE,lMF)
}
var oZE=_v()
_(tWE,oZE)
if(_oz(z,84,e,s,gg)){oZE.wxVkey=1
}
eXE.wxXCkey=1
bYE.wxXCkey=1
oZE.wxXCkey=1
_(oTE,tWE)
var aVE=_v()
_(oTE,aVE)
if(_oz(z,85,e,s,gg)){aVE.wxVkey=1
var oZF=_mz(z,'sku-added-service',['addedService',86,'bind:onUpdateAddedServices',1,'skinStyle',2,'skuId',3],[],e,s,gg)
_(aVE,oZF)
}
lUE.wxXCkey=1
aVE.wxXCkey=1
aVE.wxXCkey=3
_(o8C,oTE)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,90,e,s,gg)){c9C.wxVkey=1
var l1F=_v()
_(c9C,l1F)
if(_oz(z,91,e,s,gg)){l1F.wxVkey=1
}
var a2F=_v()
_(c9C,a2F)
if(_oz(z,92,e,s,gg)){a2F.wxVkey=1
}
var t3F=_v()
_(c9C,t3F)
if(_oz(z,93,e,s,gg)){t3F.wxVkey=1
}
else{t3F.wxVkey=2
var e4F=_v()
_(t3F,e4F)
if(_oz(z,94,e,s,gg)){e4F.wxVkey=1
var x7F=_mz(z,'view',['bindtap',95,'class',1,'data-action',2,'data-activeid',3,'data-bottom',4,'data-handle-type',5,'data-headurl',6,'data-masternickname',7,'data-tuanid',8],[],e,s,gg)
var o8F=_v()
_(x7F,o8F)
if(_oz(z,104,e,s,gg)){o8F.wxVkey=1
}
o8F.wxXCkey=1
_(e4F,x7F)
}
var b5F=_v()
_(t3F,b5F)
if(_oz(z,105,e,s,gg)){b5F.wxVkey=1
}
var o6F=_v()
_(t3F,o6F)
if(_oz(z,106,e,s,gg)){o6F.wxVkey=1
var f9F=_mz(z,'view',['bindtap',107,'class',1,'data-handle-type',2,'data-url',3],[],e,s,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,111,e,s,gg)){c0F.wxVkey=1
}
c0F.wxXCkey=1
_(o6F,f9F)
}
e4F.wxXCkey=1
b5F.wxXCkey=1
o6F.wxXCkey=1
}
l1F.wxXCkey=1
a2F.wxXCkey=1
t3F.wxXCkey=1
}
var o0C=_v()
_(o8C,o0C)
if(_oz(z,112,e,s,gg)){o0C.wxVkey=1
var hAG=_n('view')
_rz(z,hAG,'class',113,e,s,gg)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,114,e,s,gg)){oBG.wxVkey=1
}
var cCG=_v()
_(hAG,cCG)
if(_oz(z,115,e,s,gg)){cCG.wxVkey=1
var lEG=_mz(z,'view',['bindtap',116,'class',1,'data-action',2,'data-disabled',3,'data-handle-type',4,'data-jump-url',5,'style',6],[],e,s,gg)
var aFG=_v()
_(lEG,aFG)
if(_oz(z,123,e,s,gg)){aFG.wxVkey=1
}
aFG.wxXCkey=1
_(cCG,lEG)
}
var oDG=_v()
_(hAG,oDG)
if(_oz(z,124,e,s,gg)){oDG.wxVkey=1
var tGG=_mz(z,'view',['bindtap',125,'class',1,'data-action',2,'data-activeid',3,'data-disabled',4,'data-handle-type',5,'data-headurl',6,'data-jump-url',7,'data-masternickname',8,'data-toast',9,'data-tuanid',10,'data-url',11,'style',12],[],e,s,gg)
var eHG=_v()
_(tGG,eHG)
if(_oz(z,138,e,s,gg)){eHG.wxVkey=1
}
eHG.wxXCkey=1
_(oDG,tGG)
}
oBG.wxXCkey=1
cCG.wxXCkey=1
oDG.wxXCkey=1
_(o0C,hAG)
}
else{o0C.wxVkey=2
}
c9C.wxXCkey=1
o0C.wxXCkey=1
_(h7C,o8C)
_(r,h7C)
_ai(c6C,x[1],e_,x[0],466,2)
var bIG=_v()
_(r,bIG)
var oJG=_oz(z,140,e,s,gg)
var xKG=_gd(x[0],oJG,e_,d_)
if(xKG){
var oLG=_1z(z,139,e,s,gg) || {}
var cur_globalf=gg.f
bIG.wxXCkey=3
xKG(oLG,oLG,bIG,gg)
gg.f=cur_globalf
}
else _w(oJG,x[0],467,14)
c6C.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/sku-layer/sku-layer.wxml'] = [$gwx64_XC_14, './pages/mini_video/components/sku-layer/sku-layer.wxml'];else __wxAppCode__['pages/mini_video/components/sku-layer/sku-layer.wxml'] = $gwx64_XC_14( './pages/mini_video/components/sku-layer/sku-layer.wxml' );
	;__wxRoute = "pages/mini_video/components/sku-layer/sku-layer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/sku-layer/sku-layer.js";define("pages/mini_video/components/sku-layer/sku-layer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){if(Array.isArray(e)){for(var t=0,o=Array(e.length);t<e.length;t++)o[t]=e[t];return o}return Array.from(e)}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var n in o)Object.prototype.hasOwnProperty.call(o,n)&&(e[n]=o[n])}return e},i=require("../../../../bases/component.js"),a=require("../../../../common/fe_helper.js"),r=e(require("../../../../common/wxcontext.js")),s=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}(require("../../../../common/toast/toast.js")),u=require("../../../../common/user_info.js"),c=require("../../../../common/utils"),d=e(require("../../common/js/behaviors/popup.js")),l=require("../../common/js/util/util.js"),p=require("../../common/js/handler/organize.js"),h=require("../../common/js/model/base-model.js");new i.JDComponent({properties:{skuId:String,popupLayerObj:Object,othersData:Object,shopDetail:Object,launchAppParameter:String,isTuanOfFriend:Boolean,wantuanUseNewShare:Boolean,isSuit:{type:Boolean,value:!1}},behaviors:[d.default],data:{windowWidth:375,shareFromJxapp:getApp()&&getApp().isAppShare&&getApp().isAppShare.fromJxapp,isPingouXcx:l.ENV.isPingouXcx,isLoading:!1,hasSetData:!1,showJoinTuan:!1,skuInfo:{},property:{},spattr:{},colorSizeInfo:{},priceLabel:"",priceInfo:{},jdInfo:{},baitiaoFfk:{},jxPingou:{},tuanInfo:{},wTuan:{},jumpUrl:"",firstImage:{},couponGuide:{},buttonInfo:{},carSkuLocShop:{},promo3cGift:{},info:{skuId:"",skuName:"",jdPrice:"",otherPrice:"",cover:"",text:"",canBuy:!0},goodsNum:{value:1,limit:1,maxLimit:200,subEnabled:!1,addEnabled:!0},afterDiscount:{price:"",prevText:""},jxSpecPrice:{newerPrice:""},addedService:{},choosedAddedServices:{},layerRender:{headerClass:"",headerStyle:"",pretext:""},containerHeight:"",xintuan:""},observers:{},created:function(){this._loadListen();var e=wx.getSystemInfoSync();this.setData({windowWidth:e.windowWidth})},ready:function(){this.onHandle=(0,c.throttle)(this.onHandle,500),this.onConfirm=(0,c.throttle)(this.onConfirm,500),this.onChangeSku=(0,c.throttle)(this.onChangeSku,500,{trailing:!0})},moved:function(){},detached:function(){this._removeListen()},methods:{_loadListen:function(){var e=this;r.default.JD.events.listen("skuLayer.giftPool.update",function(t){t.length&&(t.forEach(function(e){e.skuList=e.list,delete e.list,e.skuList.forEach(function(e){e.skuId=e.sid,e.skuName=e.nm,e.imgPath=e.mp,delete e.sid,delete e.nm,delete e.mp})}),t[0].selectedArr=t[0].skuList.filter(function(e){return e.selected}),e.setData({"promo3cGift.pool":t}))}),r.default.JD.events.listen("skuLayer.canGetCoupon.draw",function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=t.sku,n=t.couponkeys,i=void 0===n?[]:n,a=(0,c.deepExtend)((0,l.getProp)(e.data,"couponGuide.canJoinCoupon.couponList")||[]),r=(0,c.deepExtend)((0,l.getProp)(e.data,"couponGuide.canUseCoupon.couponList")||[]);o&&o==(0,l.getProp)(e.data,"info.skuId")&&i.length&&a.length&&(i.forEach(function(e){var t=a.findIndex(function(t){return t.encryptedKey===e});a[t]&&(r.unshift(a[t]),a.splice(t,1))}),e.setData({"couponGuide.canJoinCoupon.couponList":a,"couponGuide.canUseCoupon.couponList":r}))})},_removeListen:function(){r.default.JD.events.remove("skuLayer.giftPool.update"),r.default.JD.events.remove("skuLayer.canGetCoupon.draw")},_handleLayerBg:function(e,t,o){var n=e&&(5==e.bannerType||10==e.bannerType),i=!1,a=void 0;if(o&&o.layerBg?(i=!0,a=o.layerBg):!e||!e.layerBg||1==t&&n||(i=!0,a=e.layerBg),i){var r=5==e.bannerType?"秒杀价":"补贴价";this.setData({"layerRender.headerClass":"has_layer_bg","layerRender.headerStyle":"background-image: url('"+a+"')","layerRender.pretext":n?r:""})}else this.setData({"layerRender.headerClass":"","layerRender.headerStyle":"","layerRender.pretext":""})},_getParams:function(){var e=this.data,t=e.info,o=e.goodsNum,n=e.choosedAddedServices,i=e.promo3cGift,a=e.jxPingou,r=e.property,s=void 0===r?{}:r,u=e.spattr,c=void 0===u?{}:u,d=e.buttonInfo,p=void 0===d?{}:d,h=e.couponGuide,f=void 0===h?{}:h,m=e.itemData,v=void 0===m?{}:m,g=t.skuId,y=t.skuName,k=t.jdPrice,S=t.cover,b=v.floors,I=v.domain,P="";i&&i.pool&&i.pool.length&&(P=1==i.type?i.pool[0].selectedArr&&i.pool[0].selectedArr.map(function(e){return e.skuId+"|"+e.num}).join("_")||"":i.pool.reduce(function(e,t){return e.concat(t.skuList.filter(function(e){return e.selected}))},[]).map(function(e){return e.skuId+"|"+o.value}).join("_")||"");var L=p.main,x=void 0===L?{}:L,j=p.second,D=void 0===j?{}:j,T=[];return x&&x.show&&x.action&&T.push(x.action),D&&D.show&&D.action&&T.push(D.action),{from:"skuLayer",sku:g,name:y,price:k,cover:S,num:o.value,choosedAddedServices:n,choosedPromo3cGift:P,eCard:s.isECard,xnzt:c.isXnzt,overseaPurchase:c.isOverseaPurchase,wTuanId:(0,l.getProp)(a,"wTuan.tuanId"),virtualTuanId:(0,l.getProp)(a,"virtualTuanId"),canGetCouponList:(0,l.getProp)(f,"canJoinCoupon.couponList")||[],actions:T,floors:b,domain:I}},_handleCarLocShopAction:function(){var e=this.data,t=e.carSkuLocShop,o=void 0===t?{}:t,n=e.goodsNum,i=void 0===n?{}:n,a=e.info,r=void 0===a?{}:a;if("1"==o.locShopSetupStatus){var s=r.skuId,c=i.value||1,d=(0,u.getUserAddressID)(),p="https://wq.jd.com/pinbind/pintokenredirect?biz=carbrand&url="+encodeURIComponent("https://fcar.jd.com/carService/m/index.html#index/skuId:"+s+"/num:"+c+"/area:"+d+"/wechat:1");(0,l.gotoUrl)(this,{url:p})}else"2"==o.locShopSetupStatus&&this.triggerEvent("onAddToCart",this._getParams())},onHandle:function(e){var t=Object.keys(e.currentTarget.dataset).length?e.currentTarget.dataset:e.detail.currentTarget.dataset,o=t.disabled,i=t.handleType;console.log(this.data);var a=this.data,r=a.buttonInfo,s=void 0===r?{}:r,u=a.carSkuLocShop,c=void 0===u?{}:u,d=s.second;if(!o){if("dingjin"==d.action&&2==c.locShopSetupStatus)console.log();else if(c.show)return this._handleCarLocShopAction();this.triggerEvent(i,n({},this._getParams(),e))}},onConfirm:function(e){if(!(Object.keys(e.currentTarget.dataset).length?e.currentTarget.dataset:e.detail.currentTarget.dataset).disabled){var t=this.data,o=t.othersData,n=void 0===o?{}:o,i=t.carSkuLocShop,a=void 0===i?{}:i,r=n.btnType;if("book"==r&&2==a.locShopSetupStatus)console.log();else if(a.show)return this._handleCarLocShopAction();var s=this._getHandleTypeByBtnType(r);return s?this.triggerEvent(s,this._getParams()):void 0}},_getHandleTypeByBtnType:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(!e)return"";var o=[].concat(t(e)),n=o[0],i=o.slice(1);return["on",n.toUpperCase()].concat(t(i)).join("")},onCloseSkuLayer:function(e,t){var o=this._getParams();t||o.sku?this.triggerEvent("onCloseSkuLayer",o):this.triggerEvent("onCloseSkuLayer")},onPreviewImage:function(){var e=this.data,t=e.info,o=e.isSuit,n=t.cover;n&&!o&&(n=n.replace(/(\/)(?:s\d+x\d+_)?(jfs\/)/,"$1$2").replace("n1/","img/"),r.default.previewImage({current:n,urls:[n]}))},onGotoGiftList:function(){var e=this.data,t=e.info,o=e.skuInfo,n=e.priceInfo,i=(t||{}).cover,a=this.data.promo3cGift,r=a.pool,s=void 0===r?[]:r,u=a.type,d=this.data.goodsNum.value,p=(0,c.deepExtend)(s);p.forEach(function(e){e.list=e.skuList,delete e.skuList,e.list.forEach(function(e){e.sid=e.skuId,e.mp=e.imgPath,e.nm=e.skuName,delete e.skuId,delete e.imgPath,delete e.skuName})}),getApp().itemPoolList=p,(0,l.gotoUrl)(this,{url:"/pages/item_v2/subPackages/pages/giftPool/giftPool",params:{name:o&&o.skuName,price:n&&n.jdPrice,cover:i,num:d,flag:1==u}})},onAddNum:function(){var e=this.data.goodsNum||{};e.addEnabled&&this._setNum(parseInt(e.value)+1)},onSubNum:function(){var e=this.data.goodsNum||{};e.subEnabled&&this._setNum(parseInt(e.value)-1)},onInputNum:function(e){var t=e.detail.value;this._setNum(parseInt(t)||1)},onChangeSku:function(e){var t=e.currentTarget.dataset,o=t.pidx,i=t.idx,r=t.val,s=t.disabled,u=this.data,c=u.colorSizeInfo,d=void 0===c?{}:c,l=u.info,h=void 0===l?{}:l,f=u.isSuit,m=h.skuId,v=h.current,g=d.colorSize;if(!s&&g[o]){if(!f&&r==v[o])return v[o]="",void this.setData({"info.current":v,"info.text":v.join("，")});if(this.setData({choosedAddedServices:{}}),g[o].buttons){v[o]=r,this.setData({"info.current":v,"info.text":v.join("，")}),this._propSkuMap=(0,p.getPropSkuMap)(g);var y=this._propSkuMap[v.join("，")];if(!y)return;y!=m&&(this._isInit=!1,this._initSkuPanelInfo(y))}else{var k=this.skuProps,S=this.suitPackData,b=this.pool,I=b.saleNames,P=b.colorList,L=k[o].value[i],x={},j=[],D=void 0;k[o].current=L,k.forEach(function(e){x[e.name]=e.current,j.push(e.current)});for(var T=P.length-1;T>=0;T--)for(var N=0,_=I.length-1;_>=0;_--){var w=I[_];x[w]==P[T][w]&&++N==I.length&&(D=P[T])}if(!D)return;var C=S.suit,A=S.iIndex,E=C.item[A].finalPrice,B={price:C.price,dis:C.dis,mprice:C.mprice},G=n({},this.info,{skuId:D.skuId,skuName:D.skuName,sku:D.skuId,name:D.skuName,price:E.toFixed(2),cover:(0,a.getImg)(D.skuPicUrl,160),text:[x.color,x.size,x.spec].join(" "),choose:j.join(" "),canBuy:!!D.stock});C.suitPrice=B,this.info=G,this.skuProps=k,this.suitPackData.suit=C}}},init:function(e,t){this._isInit=!0,this._initSkuPanelInfo(e,!1,!0,t)},_initSkuPanelInfo:function(e){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],o=this,n=arguments.length>2&&void 0!==arguments[2]&&arguments[2],i=arguments[3];console.log("【mini商详】【sku-layer组件】渲染sku弹层"),this.setData({isLoading:!0});var a=this.data.shopDetail,r=void 0===a?{}:a;n?this.initData(i):(0,h.getItemInfo)({isFromSkuLayer:!0,isInit:!1,readCache:this._isInit,sku:e,locShopId:r&&r.id}).then(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};o.initData(e)}).catch(function(e){console.error("mini skulayer主接口数据处理出错:"+e),t&&s.show({icon:s.ICON.WARNING,content:"网络错误，请稍后重试"}),o.setData({isLoading:!1})})},initData:function(e,t){console.log("itemData",e),this.setData({itemData:e,isLoading:!1});var o="";(0,l.getProp)(this.data,"skinStyle")&&["sdnp","nup","qynp"].includes((0,l.getProp)(e,"domain.data.priceInfo.priceType"))&&(0,l.getProp)(e,"domain.data.priceInfo.subPrice")>0&&(o=(0,l.getProp)(e,"domain.data.priceInfo.subPrice"));var n=e.domain.data,i=n.skuInfo,r=void 0===i?{}:i,s=n.property,u=void 0===s?{}:s,c=n.spattr,d=void 0===c?{}:c,h=n.colorSizeInfo,f=void 0===h?{}:h,m=n.priceLabel,v=n.priceInfo,g=void 0===v?{}:v,y=n.jdInfo,k=void 0===y?{}:y,S=n.baitiaoFfk,b=void 0===S?{}:S,I=n.jxPingou,P=void 0===I?{}:I,L=n.wareImage,x=void 0===L?[]:L,j=n.couponGuide,D=void 0===j?{}:j,T=n.buttonInfo,N=void 0===T?{}:T,_=n.carSkuLocShop,w=void 0===_?{}:_,C=n.addedService,A=void 0===C?{}:C,E=n.promo3cGift,B=void 0===E?{}:E,G=x[0]&&x[0].small&&(0,a.getImg)(x[0].small,160)||"",O=r.skuId,q=void 0===O?"":O,z=r.hasStock,J=(0,p.getCurrentSelect)(q,f.colorSize);(0,p.handlePropsDisabled)(f.colorSize,J),this._setLimitBuy(e.domain.data);var U=P&&P.quickTuan&&P.quickTuan.tuanInfo&&P.quickTuan.tuanInfo[0]||{},R=P&&P.wTuan||{};if(this._setAfterDiscount(D),w&&w.show&&(w.locShopSetupStatus="1",z&&"1"==w.locShopSetupStatus&&(N.main&&N.main.show&&N.main.available&&(N.main.name="选择门店"),N.second&&N.second.show&&N.second.available&&(N.second.name="选择门店"))),B&&B.pool&&B.pool.length>0){var W=this.data.goodsNum.value||1,H=B.pool;H.forEach(function(e){e.skuList.forEach(function(e){e.img=(0,a.getImg)(e.imgPath,150),e.num=W,e.selected=!1})}),1==B.type?(H[0].skuList[0].selected=!0,H[0].selectedArr=[H[0].skuList[0]]):H.forEach(function(e){e.skuList[0].selected=!0,e.selectedIndex=0,e.selectedNum=1})}var F=(r.hasStock||N.second.available&&"yuyue"===N.second.action)&&(N.main.available||N.second.available),M=!(![0,4,5,9].includes((0,l.getProp)(N,"tips.type"))||!(0,l.getProp)(U,"activeId")),X=(0,l.getProp)(this.data,"othersData.btnAction");if((0,l.getProp)(this.data,"othersData.buyType")&&0!=(0,l.getProp)(this.data,"othersData.buyType")&&X){var V=function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).action===X};(["joinTuan"].includes(X)?!M:!(V((0,l.getProp)(N,"main"))||V((0,l.getProp)(N,"second"))))?this.setData({"othersData.btnType":"","othersData.buyType":0,"othersData.btnAction":""}):V((0,l.getProp)(N,"main"))&&!N.main.available?F=!1:V((0,l.getProp)(N,"second"))&&!N.second.available&&(F=!1)}var $=this.data.containerHeight;if(!$){$="60vh";var K=!1;(0,l.getProp)(P,"pgBanner.layerTxt.length")>0&&(K=!0),A&&A.tip&&(K=!0);var Q=0;f&&f.colorSize&&f.colorSize.forEach(function(e){Q+=e.buttons&&e.buttons.length||0}),Q>10&&(K=!0),K&&($="80vh")}this.setData({hasSetData:!0,showJoinTuan:M,skuInfo:r,property:u,spattr:d,colorSizeInfo:f,priceLabel:m,priceInfo:g,jdInfo:k,baitiaoFfk:b,jxPingou:P,tuanInfo:U,wTuan:R,firstImage:G,couponGuide:D,buttonInfo:N,carSkuLocShop:w,addedService:A,promo3cGift:B,"jxSpecPrice.newerPrice":o,"info.skuId":q,"info.current":J.text,"info.text":J.text.join("，"),"info.cover":G,"info.canBuy":F,containerHeight:$,xintuan:(0,l.getProp)(e,"domain.ext.xintuan")||""})},_setAfterDiscount:function(e){if(e){var t=e.purchaseOnePrice,o=void 0===t?"":t,n=e.benefitDesc,i=void 0===n?"":n,a=e.canJoinCoupon,r=void 0===a?{}:a,s=e.canUseCoupon,u=void 0===s?{}:s,c=e.promotion,d=void 0===c?{}:c,l=r.couponList||[],p=u.couponList||[],h=(d.promotionList||[]).filter(function(e){return e.subTitle}),f=[],m=[],v=[],g=[].concat(l,p);if(g.length){var y=g.map(function(e){return e.couponValue}).filter(function(e){return!!e});y.length&&(v.push({text:y.join("、"),type:"1"}),v.push({text:"优惠券"}),h.length&&v.push({text:"及"}))}if(h.length){var k=h.map(function(e){return e.subTitle}).filter(function(e){return!!e});k.length&&(v.push({text:k.join("、"),type:"1"}),v.push({text:"促销"}))}v.length&&(f=[{text:r.length?"购买时会自动领取并使用":"购买时会自动使用"}].concat(v),m=[{text:"当前商品可使用"}].concat(v)),this.setData({"afterDiscount.price":o,"afterDiscount.prevText":i,"afterDiscount.skuMainTips":f,"afterDiscount.skuBenfitTips":m})}},_wrapErr:function(e){var t="";return"object"==(void 0===e?"undefined":o(e))?t=e.message:"string"==typeof e&&(t=e),t},_setLimitBuy:function(e){var t=this.data,o=t.othersData,n=void 0===o?{}:o,i=t.goodsNum,a=this.data,r=a.jdInfo,s=void 0===r?{}:r,u=a.jxPingou,c=void 0===u?{}:u,d=a.property,l=void 0===d?{}:d;e&&(s=e.jdInfo,c=e.jxPingou,l=e.property);var p=s,h=p.minBuyNum,f=p.maxBuyNum,m=p.limitText,v=void 0===m?"":m,g=l.isPingou,y=h||1,k=f||200,S=v;if(g){var b=n.buyType,I=c,P=I.maxTuanBuyNum,L=I.maxSingleBuyNum,x=I.raiseTuanTxt,j=void 0===x?"":x,D=I.joinTuanTxt,T=void 0===D?"":D,N=I.singleBuyTxt,_=void 0===N?"":N;switch(b){case 0:case 2:y=1,P>0&&(k=P),S=""+j;break;case 3:y=1,P>0&&(k=P),S=""+T;break;case 1:L>0&&(k=L),S=""+_}}var w=void 0;w=this._isInit?i.value<y?y:i.value>k?k:i.value:y>1?y:1,this.setData({"goodsNum.value":w,"goodsNum.limit":y,"goodsNum.maxLimit":k,"goodsNum.limitText":S,"goodsNum.subEnabled":w>y,"goodsNum.addEnabled":w<k})},_setNum:function(e){var t=this.data,o=t.goodsNum,n=void 0===o?{}:o,i=t.promo3cGift,a=void 0===i?{}:i,r=n.limit,u=n.maxLimit,c="";e<r?(e=r,r>1&&(c="该商品最少需购买"+r+"件")):e>u&&(e=u,c=200==u?"单款最多可买200件":"该商品最多可买"+u+"件"),c&&s.show({icon:s.ICON.WARNING,content:c});var d=a.pool&&Array.from(a.pool);if(d&&d.length)if(1==a.type){if(d[0].skuList&&d[0].skuList.length){d[0].num=e,d[0].selectedArr=d[0].skuList.filter(function(e){return e.selected});var l=d[0].selectedArr.reduce(function(e,t){return e+t.num},0);if(d[0].selectedArr[0].num+=e-l,d[0].selectedArr[0].num<=0){var p=d[0].skuList.find(function(e){return e.selected});p.selected=!1,p.num=1,d[0].selectedArr.shift()}}}else d.forEach(function(t){e<=t.skuList.length&&(t.num=e)});this.setData({"goodsNum.value":e-0,"goodsNum.subEnabled":e-0>r,"goodsNum.addEnabled":e-0<u,"promo3cGift.pool":d})},onUpdateAddedServices:function(e){var t=this,o=e.detail.choosedAddedServices;(0,l.nextTick)(function(){t.setData({choosedAddedServices:o})})},onChooseLocShopService:function(e){var t=e.currentTarget.dataset.type,o=this.data.buttonInfo;this.setData({"carSkuLocShop.locShopSetupStatus":t}),console.log("11111111:",t,o),(0,l.getProp)(this.data,"skuInfo.hasStock")&&(o.main&&o.main.show&&o.main.available&&this.setData({"buttonInfo.main.name":"1"==t?"选择门店":"加入购物车"}),"dingjin"==o.second.action?o.second&&o.second.show&&o.second.available&&this.setData({"buttonInfo.second.name":"1"==t?"选择门店":"支付定金"}):o.second&&o.second.show&&o.second.available&&this.setData({"buttonInfo.second.name":"1"==t?"选择门店":"加入购物车"}))},onWantuanShareClick:function(){this.onCloseSkuLayer(),this.triggerEvent("onWantuanShareClick")},onWantuanSecondConfirm:function(){this.onCloseSkuLayer(),this.triggerEvent("onWantuanSecondConfirm")},noscroll:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/sku-layer/sku-layer.js'});require("pages/mini_video/components/sku-layer/sku-layer.js");$gwx64_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_15 || [];
function gz$gwx64_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cover'])
Z([[6],[[7],[3,'slideImages']],[3,'length']])
Z([[2,'&&'],[[6],[[7],[3,'swiperData']],[3,'autoplay']],[[7],[3,'autoPlay']]])
Z([3,'onSwiperChange'])
Z([[2,'&&'],[[6],[[7],[3,'swiperData']],[3,'circular']],[[7],[3,'circular']]])
Z([3,'mod_slider'])
Z([[6],[[7],[3,'swiperData']],[3,'duration']])
Z([[6],[[7],[3,'swiperData']],[3,'indicatorActiveColor']])
Z([[6],[[7],[3,'swiperData']],[3,'indicatorColor']])
Z([[2,'&&'],[[6],[[7],[3,'swiperData']],[3,'indicatorDots']],[[2,'>'],[[6],[[7],[3,'slideImages']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'swiperData']],[3,'interval']])
Z([3,'index'])
Z([[7],[3,'slideImages']])
Z(z[11])
Z([3,'touchmove'])
Z([3,'touchend'])
Z([3,'touchstart'])
Z([a,[[2,'?:'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'showSrc']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'showSrc']],[[7],[3,'defaultImg']]]],[1,'default_cover'],[1,'']],[3,' swiper-item']])
Z([[7],[3,'itemIndex']])
Z([[7],[3,'itemData']])
Z([[2,'!=='],[[2,'-'],[[6],[[7],[3,'slideImages']],[3,'length']],[1,1]],[[7],[3,'index']]])
Z([[2,'!'],[[7],[3,'isTouchend']]])
Z([[7],[3,'defaultImg']])
Z([[2,'&&'],[[7],[3,'isShowFloating']],[[2,'=='],[[7],[3,'current']],[[2,'-'],[[6],[[7],[3,'slideImages']],[3,'length']],[1,1]]]])
Z([3,'floatingClick'])
Z([3,'floating'])
Z([[7],[3,'floating']])
Z([[7],[3,'mainImagePreload']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_15=true;
var x=['./pages/mini_video/components/swiper-image/swiper-image.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_15_1()
var cNG=_n('view')
_rz(z,cNG,'class',0,e,s,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,1,e,s,gg)){hOG.wxVkey=1
var oRG=_mz(z,'swiper',['autoplay',2,'bindchange',1,'circular',2,'class',3,'duration',4,'indicatorActiveColor',5,'indicatorColor',6,'indicatorDots',7,'interval',8],[],e,s,gg)
var lSG=_v()
_(oRG,lSG)
var aTG=function(eVG,tUG,bWG,gg){
var xYG=_mz(z,'swiper-item',['bind:touchmove',14,'bindtouchend',1,'bindtouchstart',2,'class',3,'data-index',4,'data-item',5],[],eVG,tUG,gg)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,20,eVG,tUG,gg)){oZG.wxVkey=1
}
else{oZG.wxVkey=2
var f1G=_v()
_(oZG,f1G)
if(_oz(z,21,eVG,tUG,gg)){f1G.wxVkey=1
}
f1G.wxXCkey=1
}
oZG.wxXCkey=1
_(bWG,xYG)
return bWG
}
lSG.wxXCkey=2
_2z(z,12,aTG,e,s,gg,lSG,'item','index','index')
_(hOG,oRG)
}
else if(_oz(z,22,e,s,gg)){hOG.wxVkey=2
}
var oPG=_v()
_(cNG,oPG)
if(_oz(z,23,e,s,gg)){oPG.wxVkey=1
var c2G=_mz(z,'floating',['bindtap',24,'class',1,'floating',2],[],e,s,gg)
_(oPG,c2G)
}
var cQG=_v()
_(cNG,cQG)
if(_oz(z,27,e,s,gg)){cQG.wxVkey=1
}
hOG.wxXCkey=1
oPG.wxXCkey=1
oPG.wxXCkey=3
cQG.wxXCkey=1
_(r,cNG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/swiper-image/swiper-image.wxml'] = [$gwx64_XC_15, './pages/mini_video/components/swiper-image/swiper-image.wxml'];else __wxAppCode__['pages/mini_video/components/swiper-image/swiper-image.wxml'] = $gwx64_XC_15( './pages/mini_video/components/swiper-image/swiper-image.wxml' );
	;__wxRoute = "pages/mini_video/components/swiper-image/swiper-image";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/swiper-image/swiper-image.js";define("pages/mini_video/components/swiper-image/swiper-image.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}var e=require("../../../../bases/component.js"),i=require("../../../../common/utils"),a=require("../../common/js/util/util");new e.JDComponent({options:{pureDataPattern:/^_/},properties:{wareImages:Array,itemData:Object,itemIndex:String,swiperData:Object,isActiveSwiper:Boolean},observers:{wareImages:function(t){if(t&&t.length){var e=t.map(function(t){return{showSrc:t.big||""}});this.setData({slideImages:e}),this._initFoucsSlide()}}},data:{videoToastShow:!1,videoToastText:"",defaultImg:"https://img11.360buyimg.com/jdphoto/s200x164_jfs/t15445/293/1935232823/3508/1cbf2bb8/5a65899bN06385d8b.png",_firstPlay:!0,_videolastTime:0,_videoSwipering:!1,slideImages:[],slideHeight:0,slideIdx:0,mainVideo:{playUrl:"",play:!1,playing:!1,isFullScreen:!1},mainImagePreload:"",hasMainVideo:!1,offVideo:!1,isShowFloating:!0,hasTouchmove:!1,floating:{},autoPlay:!0,circular:!0,isTouchend:!1,current:0,scrollLeft:0},methods:{_initFoucsSlide:function(){var t=this.data.wareImages;t.length&&this.setData({mainImagePreload:t[0].big});var e=void 0,i=void 0;this.properties.itemData&&this.properties.itemData.domain&&this.properties.itemData.domain.data&&(e=this.properties.itemData.domain.data.priceLabel,i=this.properties.itemData.domain.data.priceInfo),this.setData({slideHeight:(0,a.getClientInfo)().windowWidth,"floating.imgUrl":t[0].big,"floating.priceLabel":e,"floating.priceInfo":i})},onSwiperChange:function(t){this.setData({current:t.detail.current}),this.data.hasTouchmove&&this.triggerEvent("onSwiperChange",{e:t,item:this.properties.itemData,index:this.properties.itemIndex})},onImagePreload:function(){this._handleImagePreload()},onImagePreloadError:function(t){this._handleImagePreload(!0)},_handleImagePreload:function(t){var e=this.data.wareImages,i=void 0===e?[]:e;console.log(i,"wareImageswareImages"),this.setData({mainImagePreload:""}),t&&i.splice(0,1);var a=i.map(function(t){return{showSrc:t.big||""}});this.setData({slideImages:a})},swiperImageError:function(e){var i=e.target.dataset.index;this.setData(t({},"slideImages["+i+"].showSrc",this.data.defaultImg))},touchstart:function(t){var e=t.touches[0];this.clientStartX=e.clientX,this.clientStartY=e.clientY},touchendtrigger:(0,i.throttle)(function(t){var e=t.index,i=t.item;this.triggerEvent("istouchend",{index:e,item:i})},500),touchend:function(t){var e=this;if(this.isTouchToleft&&this.data.slideImages.length-1==this.data.current){this.setData({isTouchend:!0}),setTimeout(function(){e.setData({isTouchend:!1,scrollLeft:0})},300);var i=t.currentTarget.dataset,a=i.index,s=i.item;this.data.isGoToDetail||(this.data.isGoToDetail=!0,this.touchendtrigger({index:a,item:s}))}},touchmove:function(t){var e=t.touches[0],i=e.clientX-this.clientStartX,a=e.clientY-this.clientStartY;if(Math.abs(i)>Math.abs(a)){if(this.isTouchToleft=i<0,this.data.hasTouchmove)return;this.setData({hasTouchmove:!0,isShowFloating:!1,autoPlay:!1,circular:!1})}else this.isTouchToleft=!1},floatingClick:(0,i.throttle)(function(){this.triggerEvent("floatingClick",{item:this.properties.itemData,index:this.properties.itemIndex})},500)},ready:function(){},pageLifetimes:{hide:function(){this.setData({scrollLeft:0,isTouchend:!1})},show:function(){this.data.isGoToDetail=!1}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/swiper-image/swiper-image.js'});require("pages/mini_video/components/swiper-image/swiper-image.js");$gwx64_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_16 || [];
function gz$gwx64_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_16=true;
var x=['./pages/mini_video/components/title/title.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_16_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/title/title.wxml'] = [$gwx64_XC_16, './pages/mini_video/components/title/title.wxml'];else __wxAppCode__['pages/mini_video/components/title/title.wxml'] = $gwx64_XC_16( './pages/mini_video/components/title/title.wxml' );
	;__wxRoute = "pages/mini_video/components/title/title";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/title/title.js";define("pages/mini_video/components/title/title.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{floorData:{type:Object,value:{}},item:{type:Object,value:{}},index:{type:Number,value:""}},ready:function(){console.log("标题数据",this.properties.floorData)},methods:{jumpDetail:function(){var e=this.properties,t=e.item,i=e.index;this.triggerEvent("jumpDetail",{item:t,index:i})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/title/title.js'});require("pages/mini_video/components/title/title.js");$gwx64_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_17 || [];
function gz$gwx64_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'item'])
Z([[4],[[5],[[7],[3,'videoData']]]])
Z([3,'index'])
Z([3,'idx'])
Z([3,'floor'])
Z([[6],[[7],[3,'item']],[3,'floors']])
Z([3,'fId'])
Z([[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fMainImage']])
Z([3,'mainImage'])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'masterVideo']],[3,'show']],[[2,'=='],[[7],[3,'btnType']],[1,'video']]])
Z([3,'videoIdChange'])
Z([3,'loadedmetadata'])
Z([3,'videoClick'])
Z([3,'videoIsPlay'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'masterVideo']],[1,'mini_video'],[1,'']])
Z([[7],[3,'item']])
Z([[7],[3,'itemIndex']])
Z([[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'masterVideo']])
Z([[7],[3,'networkType']])
Z([[7],[3,'showVideoId']])
Z([[6],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'masterVideo']],[3,'videoId']])
Z([[7],[3,'videoRightIcon']])
Z([[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'wareImage']])
Z([3,'floatingClick'])
Z([3,'istouchend'])
Z([3,'onImageSwiperChange'])
Z([[7],[3,'isActiveSwiper']])
Z(z[15])
Z(z[16])
Z([[7],[3,'swiperData']])
Z(z[22])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fPriceHistory']],[[2,'=='],[[7],[3,'btnType']],[1,'video']]])
Z([3,'clickComment'])
Z([3,'comment'])
Z(z[15])
Z(z[16])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'productComments']])
Z([[7],[3,'commentSwiper']])
Z([1,0])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fComment']],[[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fShop']]],[[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fPriceHistory']]])
Z([a,[3,'mini-content '],[[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fShop']],[3,' '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fPriceHistory']],[1,'base_top'],[1,'']]])
Z([[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fComment']])
Z(z[32])
Z([3,'commentFloor'])
Z(z[15])
Z(z[16])
Z(z[36])
Z(z[37])
Z([1,1])
Z(z[40][2])
Z([3,'shopFloor'])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'shopInfo']])
Z([[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fPriceHistory']])
Z([[7],[3,'channel']])
Z([[6],[[7],[3,'floor']],[3,'fData']])
Z(z[15])
Z(z[16])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'domain']],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'priceLabel']]])
Z([[7],[3,'rec_broker']])
Z([[7],[3,'source_rd']])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fJdPrice']],[[6],[[7],[3,'item']],[3,'domain']]],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']]])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'couponGuide']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'jdInfo']])
Z([[2,'?:'],[[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'floors']],[1,2]],[[2,'=='],[[6],[[6],[[6],[[7],[3,'item']],[3,'floors']],[1,2]],[3,'fId']],[1,'fPriceHistory']]],[1,true],[1,false]])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'priceInfo']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'priceLabel']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'tpl']])
Z([[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fName']])
Z([3,'jumpDetail'])
Z(z[54])
Z(z[16])
Z(z[15])
Z([[2,'=='],[[6],[[7],[3,'floor']],[3,'fId']],[1,'fBottomBar']])
Z([3,'bottom'])
Z(z[54])
Z([3,'bottom_left'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'shopEntry']],[[6],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'shopEntry']],[3,'show']]])
Z(z[53])
Z(z[15])
Z(z[16])
Z(z[58])
Z([[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'shopEntry']])
Z(z[59])
Z([[2,'&&'],[[6],[[7],[3,'floor']],[3,'fData']],[[6],[[6],[[7],[3,'floor']],[3,'fData']],[3,'showFav']]])
Z(z[53])
Z(z[54])
Z(z[15])
Z(z[16])
Z(z[58])
Z(z[59])
Z([3,'bottom_right'])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'buttonInfo']],[3,'main']],[3,'show']])
Z([3,'onAddToCart'])
Z([3,'onArrivalNotice'])
Z([3,'onGotoBuy'])
Z([3,'onLookLike'])
Z([3,'onPlusZxGouOpenPlus'])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'buttonInfo']])
Z([3,'wyw-cart'])
Z([[7],[3,'index']])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'domain']])
Z(z[5])
Z(z[15])
Z(z[99])
Z([[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'skuInfo']],[3,'skuId']])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'item']],[3,'domain']],[3,'data']],[3,'buttonInfo']],[3,'second']],[3,'show']])
Z(z[92])
Z(z[93])
Z([3,'onGoDetail'])
Z(z[94])
Z(z[95])
Z(z[96])
Z(z[97])
Z([3,'wyw-buy'])
Z(z[99])
Z(z[15])
Z(z[101])
Z(z[5])
Z(z[15])
Z(z[99])
Z(z[105])
Z(z[92])
Z(z[93])
Z([3,'onBook'])
Z([3,'onChooseShop'])
Z([3,'onCloseSkuLayer'])
Z(z[109])
Z(z[94])
Z([3,'onGotoChongyin'])
Z([3,'onGotoCustom'])
Z([3,'onGotoJdhealth'])
Z([3,'onHandleKlDownload'])
Z([3,'onJoinTuan'])
Z([3,'onJump'])
Z([3,'onLiveSeckill'])
Z(z[95])
Z(z[96])
Z([3,'onRegularBuy'])
Z([3,'onStartTuan'])
Z([3,'onSubscribe'])
Z([3,'onSubscribeAddr'])
Z([3,'onSubscribeCar'])
Z([3,'onWantuanSecondConfirm'])
Z([3,'onWantuanShareClick'])
Z([3,'onWtuanInvite'])
Z([3,'skuLayer'])
Z([[7],[3,'skuLayerData']])
Z([[6],[[7],[3,'layer']],[3,'sku']])
Z([[7],[3,'shopDetail']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_17=true;
var x=['./pages/mini_video/components/video-list/video-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_17_1()
var c5G=_v()
_(r,c5G)
var o6G=function(a8G,l7G,t9G,gg){
var bAH=_v()
_(t9G,bAH)
var oBH=function(oDH,xCH,fEH,gg){
var hGH=_v()
_(fEH,hGH)
if(_oz(z,7,oDH,xCH,gg)){hGH.wxVkey=1
var tMH=_n('view')
_rz(z,tMH,'class',8,oDH,xCH,gg)
var eNH=_v()
_(tMH,eNH)
if(_oz(z,9,oDH,xCH,gg)){eNH.wxVkey=1
var bOH=_mz(z,'main-video',['bind:changeVideoId',10,'bind:loadedmetadata',1,'bind:videoClick',2,'bind:videoIsPlay',3,'class',4,'itemData',5,'itemIndex',6,'masterVideo',7,'networkType',8,'showVideoId',9,'videoId',10,'videoRightIcon',11,'wareImages',12],[],oDH,xCH,gg)
_(eNH,bOH)
}
else{eNH.wxVkey=2
var oPH=_mz(z,'swiper-image',['bind:floatingClick',23,'bind:istouchend',1,'bind:onSwiperChange',2,'isActiveSwiper',3,'itemData',4,'itemIndex',5,'swiperData',6,'wareImages',7],[],oDH,xCH,gg)
_(eNH,oPH)
}
eNH.wxXCkey=1
eNH.wxXCkey=3
eNH.wxXCkey=3
_(hGH,tMH)
}
var oHH=_v()
_(fEH,oHH)
if(_oz(z,31,oDH,xCH,gg)){oHH.wxVkey=1
var xQH=_mz(z,'comment-swiper',['bind:clickComment',32,'class',1,'itemData',2,'itemIndex',3,'productComments',4,'swiperData',5,'type',6],[],oDH,xCH,gg)
_(oHH,xQH)
}
var cIH=_v()
_(fEH,cIH)
if(_oz(z,39,oDH,xCH,gg)){cIH.wxVkey=1
var oRH=_n('view')
_rz(z,oRH,'class',40,oDH,xCH,gg)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,41,oDH,xCH,gg)){fSH.wxVkey=1
var oVH=_mz(z,'comment-swiper',['bind:clickComment',42,'class',1,'itemData',2,'itemIndex',3,'productComments',4,'swiperData',5,'type',6],[],oDH,xCH,gg)
_(fSH,oVH)
}
var cTH=_v()
_(oRH,cTH)
if(_oz(z,49,oDH,xCH,gg)){cTH.wxVkey=1
var cWH=_mz(z,'shop',['class',50,'shopInfo',1],[],oDH,xCH,gg)
_(cTH,cWH)
}
var hUH=_v()
_(oRH,hUH)
if(_oz(z,52,oDH,xCH,gg)){hUH.wxVkey=1
var oXH=_mz(z,'price-chart',['channel',53,'floorData',1,'item',2,'itemIndex',3,'priceLabel',4,'rec_broker',5,'source_rd',6],[],oDH,xCH,gg)
_(hUH,oXH)
}
fSH.wxXCkey=1
fSH.wxXCkey=3
cTH.wxXCkey=1
cTH.wxXCkey=3
hUH.wxXCkey=1
hUH.wxXCkey=3
_(cIH,oRH)
}
var oJH=_v()
_(fEH,oJH)
if(_oz(z,60,oDH,xCH,gg)){oJH.wxVkey=1
var lYH=_mz(z,'price',['couponGuide',61,'jdInfo',1,'marginTop',2,'priceInfo',3,'priceLabel',4,'tpl',5],[],oDH,xCH,gg)
_(oJH,lYH)
}
var lKH=_v()
_(fEH,lKH)
if(_oz(z,67,oDH,xCH,gg)){lKH.wxVkey=1
var aZH=_mz(z,'title',['bind:jumpDetail',68,'floorData',1,'index',2,'item',3],[],oDH,xCH,gg)
_(lKH,aZH)
}
var aLH=_v()
_(fEH,aLH)
if(_oz(z,72,oDH,xCH,gg)){aLH.wxVkey=1
var t1H=_n('view')
_rz(z,t1H,'class',73,oDH,xCH,gg)
var e2H=_v()
_(t1H,e2H)
if(_oz(z,74,oDH,xCH,gg)){e2H.wxVkey=1
var b3H=_n('view')
_rz(z,b3H,'class',75,oDH,xCH,gg)
var o4H=_v()
_(b3H,o4H)
if(_oz(z,76,oDH,xCH,gg)){o4H.wxVkey=1
var o6H=_mz(z,'shop-btn',['channel',77,'item',1,'itemIndex',2,'rec_broker',3,'shopEntry',4,'source_rd',5],[],oDH,xCH,gg)
_(o4H,o6H)
}
var x5H=_v()
_(b3H,x5H)
if(_oz(z,83,oDH,xCH,gg)){x5H.wxVkey=1
var f7H=_mz(z,'collectBtn',['channel',84,'fData',1,'item',2,'itemIndex',3,'rec_broker',4,'source_rd',5],[],oDH,xCH,gg)
_(x5H,f7H)
}
o4H.wxXCkey=1
o4H.wxXCkey=3
x5H.wxXCkey=1
x5H.wxXCkey=3
_(e2H,b3H)
}
var c8H=_n('view')
_rz(z,c8H,'class',90,oDH,xCH,gg)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,91,oDH,xCH,gg)){h9H.wxVkey=1
var cAI=_mz(z,'add-cart',['bind:onAddToCart',92,'bind:onArrivalNotice',1,'bind:onGotoBuy',2,'bind:onLookLike',3,'bind:onPlusZxGouOpenPlus',4,'buttonInfo',5,'class',6,'data-index',7,'data-item',8,'domainData',9,'floorsData',10,'itemData',11,'itemIndex',12,'miniSku',13],[],oDH,xCH,gg)
_(h9H,cAI)
}
var o0H=_v()
_(c8H,o0H)
if(_oz(z,106,oDH,xCH,gg)){o0H.wxVkey=1
var oBI=_mz(z,'go-buy',['bind:onAddToCart',107,'bind:onArrivalNotice',1,'bind:onGoDetail',2,'bind:onGotoBuy',3,'bind:onLookLike',4,'bind:onPlusZxGouOpenPlus',5,'buttonInfo',6,'class',7,'data-index',8,'data-item',9,'domainData',10,'floorsData',11,'itemData',12,'itemIndex',13,'miniSku',14],[],oDH,xCH,gg)
_(o0H,oBI)
}
h9H.wxXCkey=1
h9H.wxXCkey=3
o0H.wxXCkey=1
o0H.wxXCkey=3
_(t1H,c8H)
e2H.wxXCkey=1
e2H.wxXCkey=3
_(aLH,t1H)
}
hGH.wxXCkey=1
hGH.wxXCkey=3
oHH.wxXCkey=1
oHH.wxXCkey=3
cIH.wxXCkey=1
cIH.wxXCkey=3
oJH.wxXCkey=1
oJH.wxXCkey=3
lKH.wxXCkey=1
lKH.wxXCkey=3
aLH.wxXCkey=1
aLH.wxXCkey=3
return fEH
}
bAH.wxXCkey=4
_2z(z,5,oBH,a8G,l7G,gg,bAH,'floor','idx','fId')
return t9G
}
c5G.wxXCkey=4
_2z(z,1,o6G,e,s,gg,c5G,'item','index','index')
var lCI=_mz(z,'sku-layer',['bind:onAddToCart',122,'bind:onArrivalNotice',1,'bind:onBook',2,'bind:onChooseShop',3,'bind:onCloseSkuLayer',4,'bind:onGoDetail',5,'bind:onGotoBuy',6,'bind:onGotoChongyin',7,'bind:onGotoCustom',8,'bind:onGotoJdhealth',9,'bind:onHandleKlDownload',10,'bind:onJoinTuan',11,'bind:onJump',12,'bind:onLiveSeckill',13,'bind:onLookLike',14,'bind:onPlusZxGouOpenPlus',15,'bind:onRegularBuy',16,'bind:onStartTuan',17,'bind:onSubscribe',18,'bind:onSubscribeAddr',19,'bind:onSubscribeCar',20,'bind:onWantuanSecondConfirm',21,'bind:onWantuanShareClick',22,'bind:onWtuanInvite',23,'id',24,'othersData',25,'popupLayerObj',26,'shopDetail',27],[],e,s,gg)
_(r,lCI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/video-list/video-list.wxml'] = [$gwx64_XC_17, './pages/mini_video/components/video-list/video-list.wxml'];else __wxAppCode__['pages/mini_video/components/video-list/video-list.wxml'] = $gwx64_XC_17( './pages/mini_video/components/video-list/video-list.wxml' );
	;__wxRoute = "pages/mini_video/components/video-list/video-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/video-list/video-list.js";define("pages/mini_video/components/video-list/video-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function e(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e.default=t,e}function o(t,e,o){return e in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}function i(t){if(Array.isArray(t)){for(var e=0,o=Array(t.length);e<t.length;e++)o[e]=t[e];return o}return Array.from(t)}var a=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(t[i]=o[i])}return t},n=require("../../../../bases/component.js"),r=e(require("../../../../common/toast/toast.js")),s=e(require("../../common/js/handler/action.js")),u=t(require("../../../../common/wxcontext.js")),c=e(require("../../common/js/handler/user-info-action.js")),d=e(require("../../../../common/user_info")),p=require("../../common/js/util/util.js"),l=require("../../../../common/utils"),m=require("../../common/js/model/base-model.js"),h=require("../../../../common/utils.js"),g=t(require("../../common/js/behaviors/report"));new n.JDComponent({properties:{videoData:{type:Object,value:{}},showVideoId:String,isActiveSwiper:Boolean,btnType:String,rec_broker:{type:String,value:""},channel:String,itemIndex:String,current:Number,source_rd:String,videoRightIcon:Number},behaviors:[g.default],data:{isShow:!1,swiperData:{autoplay:!0,interval:2e3,duration:250,indicatorDots:!0,indicatorColor:"rgba(0,0,0,0.3)",indicatorActiveColor:"rgba(242,31,12,1)",circular:!0},buttonList:void 0,commentSwiper:{autoplay:!0,interval:2e3,vertical:!0,circular:!0},shortComments:void 0},observers:{isActiveSwiper:function(t){t&&this.mainAndcommentReport(),this.setData({"swiperData.autoplay":t,"commentSwiper.autoplay":t})}},ready:function(){this.observer&&this.observer.disconnect(),this.observer=this.createIntersectionObserver({observeAll:!0}),this.observer.relativeToViewport({bottom:0}).observe(".video_floor",function(t){console.log("floor楼层",t)}),this.getNetWork()},methods:{update:function(t){this.setData({"commentSwiper.autoplay":t,"swiperData.autoplay":t})},getNetWork:function(){var t=this;return new Promise(function(e,o){wx.getNetworkType({success:function(o){t.setData({networkType:o.networkType}),e(o)},fail:function(){o()}})})},baseDetail:function(t,e){var o=t.domain.data.skuInfo||{},i=o.skuId,a=o.skuName,n=(t.domain.data.priceInfo||{}).jdPrice,r="";"fMainImage"==t.floors[0].fId&&(r=t.floors[0].fData.wareImage[0].big);var s={sku:i,name:a,price:n,cover:r,ptag:e};this.$goto("/pages/item/detail/detail",s),console.log("跳转商详参数",s)},goDetail:(0,h.throttle)(function(t){var e=t.item,o=t.index;this.report({item:e,index:o,ptag:"138567.109.3"},0),this.baseDetail(e,"138567.109.3")},300),videoClick:function(t){var e=t.detail.currentTarget.dataset,o=e.item,i=e.index;this.report({item:o,index:i,ptag:"138567.109.4"},0),this.goDetail({item:o,index:i})},mainAndcommentReport:function(){var t=!1,e=!1,o=!1,i=this.properties.videoData||{};i.floors&&i.floors.map(function(a){"fMainImage"==a.fId&&(0,p.getProp)(a,"fData.masterVideo.show")&&(t=!0),"fComment"==a.fId&&(0,p.getProp)(i,"domain.data.productComments.comments")&&(0,p.getProp)(i,"domain.data.productComments.comments").length>3&&(e=!0),"fPriceHistory"==a.fId&&(0,p.getProp)(i,"domain.data.productComments.hotCommentTagStatistics")&&(0,p.getProp)(i,"domain.data.productComments.hotCommentTagStatistics").length>3&&(o=!0)}),t&&this.report({item:i,index:this.properties.itemIndex,ptag:"138567.109.15"},1),(e||o)&&this.report({item:i,index:this.properties.itemIndex,type:e?1:0,ptag:"138567.109.16"},1)},onImageSwiperChange:function(t){var e=t.detail,o=e.item,i=e.index;this.report({item:o,index:i,ptag:"138567.109.6"},0)},clickComment:function(t){var e=t.detail,o=e.item,i=e.index,a=e.type;this.report({item:o,type:a,index:i,ptag:"138567.109.5"},0),this.goDetail({item:o,index:i})},videoIdChange:function(t){var e=t.detail,o=e.e,i=e.item,a=e.index,n=o.currentTarget.dataset.videoId;this.report({item:i,index:a,ptag:"138567.109.4"},0),this.triggerEvent("changeVideoId",n)},videoIsPlay:function(t){var e=t.detail,o=e.item,i=e.index,a=e.isPlay;this.report({item:o,index:i,ptag:a?"138567.109.18":"138567.109.19"},1)},loadedmetadata:function(t){var e=t.detail,o=e.e,i=e.item,a=e.index,n=o.detail.duration;this.report({item:i,index:a,ptag:"138567.109.20",play_time:n},1)},floatingClick:function(t){var e=t.detail,o=e.item,i=e.index;this.goDetail({item:o,index:i}),this.report({item:o,index:i,ptag:"138567.109.12"},0)},istouchend:function(t){var e=t.detail,o=e.item,i=e.index;console.log("istouchend"),this.goDetail({item:o,index:i})},onGoDetail:function(t){var e=t.detail.sku;e||(e=t.detail.currentTarget.dataset.miniSku),(0,p.gotoUrl)(this,{url:"/pages/item/detail/detail",params:{sku:e}})},onCloseSkuLayer:function(t,e){this.triggerEvent("skuLayerClose"),this._setLayer("sku",!1);var o={};e&&"skuLayer"==e.from?o=e:t&&(o=t.detail||t);var a=o,n=a.sku,r=a.num,s=a.choosedAddedServices,u=a.choosedPromo3cGift;s&&s.extServices&&this.setData({_addedServices:s,checkedServiceList:[].concat(i(s.ycServices),i(s.extServices),i(s.svcplus))}),u&&this.setData({promo3cGift:u}),r&&this.setData({goodsNum:r}),n&&this.data.skuId!=n&&this.setData({skuId:n})},onAddToCart:function(t,e){var o=this;console.log("点击加购",e);var i={},a=i=t.detail.currentTarget?t.detail.currentTarget.dataset:(0,p.getEventDataset)(t),n=a.clickMod,d=a.action,l=a.miniSku,h=a.domainData,g=a.itemData,f=(a.itemIndex,this.data),v=f.skuId,y=f.goodsNum,D=void 0===y?1:y,k=f._addedServices,C=f.promo3cGift,x=h||{},S=x.property,I=void 0===S?{}:S,b=x.spattr,P=void 0===b?{}:b,w=I.isECard,T=P.isXnzt;t.detail.currentTarget&&(0,p.getProp)(g,"domain.data.skuInfo.category")&&this.report({item:g,ptag:"138567.109.10"},0);if(1==n)return this.triggerEvent("skuLayerShow"),this.selectComponent("#skuLayer").init(l,g),this._openSkuLayer("addToCart",-1,d),void this._setLayer("sku",!0);var j=t&&t.detail||{},_=j.sku,L=j.num,E=j.choosedAddedServices,A=j.choosedPromo3cGift,N=j.eCard,O=j.xnzt;_&&(v=_,D=L||1,k=E,C=A,w=N,T=O);var R=D||1;w?c.checkPinStatus({loginText:"您当前登录的是临时账号，为了您的资产安全，购买礼品卡前请先登录京东账号",switchText:"您当前登录的是临时账号，为了您的资产安全，购买礼品卡前请先切换至您的京东账号",skuId:v,instance:this}).then(function(e){(0,m.addCardList)({pin:e.pin||"",skuId:v,num:R}).then(function(){r.show({icon:r.ICON.SUCCESS,content:"加入卡清单成功",page:o}),o._updateCartNum(null,!0),o.onCloseSkuLayer(null,t.detail)}).catch(function(t){console.error(t),o.us.report(o.us.OP_ITEM_ADD_CART,1,t),r.show({icon:r.ICON.ERROR,content:t&&t.code&&"加入卡清单失败("+t.code+")"||"加入卡清单失败",page:o})})}).catch(function(){r.show({icon:r.ICON.ERROR,content:"加入卡清单失败",page:o})}):s.addCart({buyNum:R,type:1==T?3:0,sku:l||v,str:C,services:k},this.data).then(function(i){"chooseShop"==e?u.default.JD.events.trigger("item.main.addShopCartRes",1):(o.triggerEvent("toastEvent"),o.onCloseSkuLayer(null,t.detail)),u.default.JD.events.trigger("cartrefresh")}).catch(function(i){console.log("error",i),"chooseShop"==e?u.default.JD.events.trigger("item.main.addShopCartRes"):(i&&"8969"==i.code?r.show({icon:r.ICON.ERROR,content:i.message||"添加购物车失败，请稍后再试"}):i&&"13"==i.code?console.log(i):r.show({icon:r.ICON.ERROR,content:"添加购物车失败，请稍后再试"}),o.onCloseSkuLayer(null,t.detail))})},onGotoBuy:function(t){var e=this,o={},i=o=t.detail.currentTarget?t.detail.currentTarget.dataset:(0,p.getEventDataset)(t),n=i.clickMod,l=i.action,h=i.miniSku,g=i.domainData,f=i.floorsData,v=i.itemData;i.itemIndex;this._setAfterDiscountData(f,(0,p.getProp)(g,"couponGuide"));var y=this.data,D=y.shopDetail,k=void 0===D?{}:D,C=y.afterDiscount,x=void 0===C?{}:C,S=this.data,I=S.skuId,b=S.goodsNum,P=void 0===b?1:b,w=S._addedServices,T=S.promo3cGift,j=(g&&g.property||{}).isECard,_=x.canGetCoupons,L=void 0===_?[]:_,E=t.detail.sku;if(t.detail.currentTarget&&(0,p.getProp)(v,"domain.data.skuInfo.category")&&this.report({item:v,ptag:"138567.109.11"},0),1==n)return this.triggerEvent("skuLayerShow"),this.selectComponent("#skuLayer").init(h,v),this._openSkuLayer("gotoBuy",1,l),void this._setLayer("sku",!0);var A=k&&k.id,N=g||{},O=N.jxPingou,R=void 0===O?{}:O,G=N.property,q=void 0===G?{}:G,U=N.spattr,M=void 0===U?{}:U,V=R.maxSingleBuyNum,z=q.isPingou,J=q.isPingouShop,B=p.ENV.isPingouXcx&&J,W=M.isOverseaPurchase,X=M.isXnzt,$=t.detail,K=$.num,F=$.choosedAddedServices,H=$.choosedPromo3cGift,Z=$.eCard,Q=$.canGetCouponList,Y=$.xnzt,tt=$.overseaPurchase,et=$.floors,ot=$.domain;E&&(I=E,P=K||1,w=F,T=H,j=Z,L=Q,X=Y,W=tt);var it=P||1,at=function(){var o=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).length>0;if(j){var i=d.getAddress().addressId;c.checkPinStatus({loginText:"您当前登录的是临时账号，为了您的资产安全，购买礼品卡前请先登录京东账号",switchText:"您当前登录的是临时账号，为了您的资产安全，购买礼品卡前请先切换至您的京东账号",skuId:I,instance:e}).then(function(){var t="https://wq.jd.com/pinbind/pintokenredirect?biz=ecard&url="+encodeURIComponent("https://giftcard.jd.com/giftcardpurchase/mIndex?skuNumInfo="+I+","+it+"&clientType=1&addressId="+i)+(B?"&pingouchannel=1":"");(0,p.gotoUrl)(e,{url:t})}).catch(function(t){r.show({icon:r.ICON.ERROR,content:t&&t.message})})}else if(A){var n={commlist:[I,A,it,I,"1,0,0"].join(",")};B&&(n.pingouchannel=1),(0,p.gotoUrl)(e,{url:"/pages/pay/index/index",params:n})}else{var u=s.getServicesCommList({skuId:h,buyNum:it},w),l=a({sku:h||E,num:it,ptag:"138567.98.4",zp:T,type:1==X?3:0,sourcedata:h},u);W>0&&(l.category="global"),1==V&&(l.fixednum=1),B&&(l.pingouchannel=1),z&&(l.bizkey="pingou",l.bizval=0),o&&(l.messageKeyWithPay="storage.drawCouponParamsMiniVideo"),(0,p.gotoUrl)(e,{url:"/pages/pay/index/index",params:l})}e.onCloseSkuLayer(null,t.detail)},nt=this.simplifyCoupons2Detail(L,f||et).filter(function(t){return!t.forbidBtn});if(!z&&nt.length)if(console.log("我要领券了"),(0,p.getProp)(ot,"data.property.balanceWapAB")||(0,p.getProp)(g,"property.balanceWapAB")){var rt=(0,p.getDrawCoupon)(nt);rt.length>0?u.default.JD.cookie.set("drawCouponParamsMiniVideo",rt):u.default.JD.cookie.remove("drawCouponParamsMiniVideo"),at(rt)}else(0,m.batchDrawCoupons)(nt,h||E).then(function(t){e._handleGuideCouponsDrawResult(t,at)});else at()},onLookLike:function(t){var e={},o=e=t.detail.currentTarget?t.detail.currentTarget.dataset:(0,p.getEventDataset)(t),i=o.miniSku,a=o.domainData,n=(o.itemData,o.itemIndex,a||{}),r=n.priceInfo,s=n.property,u=void 0===s?{}:s,c=(r||{}).jdPrice,d=i,l=t.detail.sku;l&&(d=l);var m="https://wqs.jd.com/search/searchsimilar.shtml?sceneid=18&sku="+d+"&jp="+c;(u.isPingouShop||u.isPingou)&&(m="https://wqs.jd.com/wxsq_item_search/jxsimilar.html?sku="+d+"&scene="+(p.ENV.isPingouXcx?"1":"5")),(0,p.gotoUrl)(this,{url:m,params:{ptag:"138567.98.12"}})},onArrivalNotice:function(t){var e={},o=e=t.detail.currentTarget?t.detail.currentTarget.dataset:(0,p.getEventDataset)(t),i=o.miniSku,a=(o.domainData||{}).property,n=void 0===a?{}:a,r=i,s=t.detail.sku;s&&(r=s),(0,p.gotoUrl)(this,{url:"/pages/item_v2/subPackages/pages/arriveNotice/index",params:{sku:r,itemType:n.isPingou&&n.isPingouShop?"2":n.isPingou&&!n.isPingouShop?"1":""}}),this.onCloseSkuLayer(null,t.detail)},onPlusZxGouOpenPlus:function(t){t.detail.currentTarget?t.detail.currentTarget.dataset:(0,p.getEventDataset)(t),(0,p.gotoUrl)(this,{url:"https://plus.m.jd.com/open/accountPage#/classic/",params:{ptag:"138567.98.14"}})},simplifyCoupons2Detail:function(t,e){var o=this;return t.map(function(t){return o._getCouponDetail(t.batchId,e)||t})},_getCouponDetail:function(t,e){var o=(0,p.getProp)(e,"fPromoComb")||{},i=((0,p.getProp)(o,"coupon")||{}).couponInfo;return(void 0===i?[]:i).find(function(e){return e.batchId==t})},_setAfterDiscountData:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=(t.find(function(t){return"fPromoComb"===t.fId})||{}).fData||{},i=o.parallelPromotion&&o.parallelPromotion.activity&&o.parallelPromotion.activity[0]||{},n=o.coupon||{},r=o.promotion||{},s=o.guide||{},u=o.appOnly||{},c=u.duoDanFan||{},d=u.ext||{};c.title=u.title||"领红包";var p=a({},c,d);p.show=!!(p.title&&p.highLight&&p.txt);var m=n.couponInfo,h=void 0===m?[]:m,g=r.activity,f=void 0===g?[]:g,v=e||{},y=v.purchaseOnePrice,D=void 0===y?"":y,k=v.benefitDesc,C=void 0===k?"":k,x=v.canJoinCoupon,S=void 0===x?{}:x,I=v.canUseCoupon,b=void 0===I?{}:I,P=v.promotion,w=void 0===P?{}:P,T=(S.couponList||[]).map(function(t){return t.batchId}),j=(b.couponList||[]).map(function(t){return t.batchId+"_"+(t.couponId||"")}),_=(w.promotionList||[]).map(function(t){return t.promoId}),L=[],E=[],A=[],N=[],O=[];(0,l.deepExtend)(h).forEach(function(t){t.jxSpecial=0,t.jSubsidy?t.jxSpecial=1:"limit_jxapp"===t.from?t.jxSpecial=2:"xinren618"===t.from?t.jxSpecial=3:1!==t.vipCard&&2!==t.vipCard||(t.jxSpecial=4),T.includes(t.batchId)&&t.applicability?A.push(t):j.includes(t.batchId+"_"+(t.couponId||""))&&!t.applicability?N.push(t):L.push(t)}),(0,l.deepExtend)(f).forEach(function(t){_.includes(1*t.promoId)?O.push(t):E.push(t)}),this.setData({"discount.parallelPromotion":i,"discount.coupons":L,"discount.tipPromotion":o.tipPromotion||{},"discount.couponTitle":n.title||"领券","discount.promotes":E,"discount.promoteTitle":r.title||"促销","discount.promoteInfo":r.desc||[],"discount.hasData":!!(i.tips||p.show||h.length||f.length),"discount.duodan":p,"discount.guideTitle":s.title||"优惠方案","discount.guideSummary":s.summary||"","discount.guidePrice":s.price||"","afterDiscount.price":D,"afterDiscount.prevText":C,"afterDiscount.canGetCoupons":A,"afterDiscount.canUseCoupons":N,"afterDiscount.canUsePromotes":O})},_updateAfterDiscountCouponsData:function(t){var e=this.data.afterDiscount,o=void 0===e?{}:e,i=(0,l.deepExtend)(o.canGetCoupons||[]),a=(0,l.deepExtend)(o.canUseCoupons||[]),n=[];t.sort(function(t,e){return e-t}).forEach(function(t){i[t]&&(i[t].applicability=!1,n.push(i[t].encryptedKey),a.unshift(i[t]),i.splice(t,1))}),this.setData({"afterDiscount.canGetCoupons":i,"afterDiscount.canUseCoupons":a}),u.default.JD.events.trigger("skuLayer.canGetCoupon.draw",{sku:this.data.skuId,couponkeys:n})},_updateCouponsData:function(t,e){if(this.data.discount&&this.data.discount.coupons){var i=this.data.discount.coupons.length;t<0||t>=i||this.setData(o({},"discount.coupons["+t+"].applicability",!!e))}},_handleGuideCouponsDrawResult:function(t,e){if(t){var o=0;t.successList.length?(o=1500,this.triggerEvent("toastCouponEvent"),this.$setTimeout(function(){e&&e()},o)):this.$setTimeout(function(){e&&e()},o)}else e&&e()},_openSkuLayer:function(t,e){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",i=e-0;this.setData({skuLayerData:{btnType:t,buyType:i,btnAction:o}})},_setLayer:function(t,e){e?this.setData(o({},"layer."+t+".show",!0)):this.setData(o({},"layer."+t+".show",!1))},jumpDetail:function(t){var e=t.detail,o=e.item,i=e.index;this.goDetail({item:o,index:i})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/video-list/video-list.js'});require("pages/mini_video/components/video-list/video-list.js");$gwx64_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_18 || [];
function gz$gwx64_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setNavInfo'])
Z([[7],[3,'navBarData']])
Z([3,'nav_title'])
Z([a,[3,'margin-top:'],[[7],[3,'capsuleMarginTop']],[3,'px']])
Z([[6],[[7],[3,'cartBtnInfo']],[3,'show']])
Z([[2,'&&'],[[7],[3,'buttonList']],[[2,'>'],[[6],[[7],[3,'buttonList']],[3,'length']],[1,0]]])
Z([[7],[3,'mainLoading']])
Z([3,'video'])
Z([[2,'||'],[[7],[3,'emptyData']],[[7],[3,'failData']]])
Z([3,'reload'])
Z([[7],[3,'emptyData']])
Z([[7],[3,'emptyUrl']])
Z([[7],[3,'failData']])
Z([[7],[3,'revealLoading']])
Z([[6],[[7],[3,'renderData']],[3,'length']])
Z([3,'animationFinish'])
Z([[7],[3,'circular']])
Z(z[7])
Z([[7],[3,'current']])
Z([1,true])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'renderData']])
Z(z[20])
Z([[6],[[7],[3,'item']],[3,'floors']])
Z([3,'videoIdChange'])
Z([3,'clickShare'])
Z([3,'rightIcon'])
Z([3,'skuLayerClose'])
Z([3,'skuLayerShow'])
Z([3,'startPlay'])
Z([3,'toastCouponEvent'])
Z([3,'toastEvent'])
Z([3,'videoFinish'])
Z([3,'videoPause'])
Z([[7],[3,'btnType']])
Z([[7],[3,'source']])
Z(z[18])
Z([[7],[3,'item']])
Z([[2,'=='],[[7],[3,'idx']],[[7],[3,'current']]])
Z([[2,'+'],[[6],[[7],[3,'item']],[3,'index']],[1,1]])
Z([[7],[3,'rec_broker']])
Z([[7],[3,'showVideoId']])
Z([[7],[3,'source_rd']])
Z(z[38])
Z([[7],[3,'videoRightIcon']])
Z([[10],[[7],[3,'toastCoupon']]])
Z([3,'toast-coupon'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[7],[3,'isNew']])
Z([[2,'&&'],[[7],[3,'videoRightIcon']],[[2,'!'],[[7],[3,'showSku']]]])
Z([[7],[3,'propData']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_18=true;
var x=['./pages/mini_video/mini_video.wxml','./common/toast-coupon/toast-coupon.wxml','../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_18_1()
var eFI=_mz(z,'nav-bar',['bindgetnavinfo',0,'navBarData',1],[],e,s,gg)
var bGI=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var oHI=_v()
_(bGI,oHI)
if(_oz(z,4,e,s,gg)){oHI.wxVkey=1
}
var xII=_v()
_(bGI,xII)
if(_oz(z,5,e,s,gg)){xII.wxVkey=1
}
oHI.wxXCkey=1
xII.wxXCkey=1
_(eFI,bGI)
_(r,eFI)
var tEI=_v()
_(r,tEI)
if(_oz(z,6,e,s,gg)){tEI.wxVkey=1
var oJI=_n('loading')
_(tEI,oJI)
}
else{tEI.wxVkey=2
var fKI=_n('view')
_rz(z,fKI,'class',7,e,s,gg)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,8,e,s,gg)){cLI.wxVkey=1
var hMI=_mz(z,'empty',['bindreload',9,'emptyData',1,'emptyUrl',2,'failData',3,'revealLoading',4],[],e,s,gg)
_(cLI,hMI)
}
else{cLI.wxVkey=2
var oNI=e_[x[0]].i
var cOI=_v()
_(cLI,cOI)
if(_oz(z,14,e,s,gg)){cOI.wxVkey=1
var lQI=_mz(z,'swiper',['bindchange',15,'circular',1,'class',2,'current',3,'vertical',4],[],e,s,gg)
var aRI=_v()
_(lQI,aRI)
var tSI=function(bUI,eTI,oVI,gg){
var oXI=_v()
_(oVI,oXI)
if(_oz(z,24,bUI,eTI,gg)){oXI.wxVkey=1
var fYI=_mz(z,'video-list',['bind:changeVideoId',25,'bind:clickShare',1,'bind:rightIcon',2,'bind:skuLayerClose',3,'bind:skuLayerShow',4,'bind:startPlay',5,'bind:toastCouponEvent',6,'bind:toastEvent',7,'bind:videoFinish',8,'bind:videoPause',9,'btnType',10,'channel',11,'current',12,'data-item',13,'isActiveSwiper',14,'itemIndex',15,'rec_broker',16,'showVideoId',17,'source_rd',18,'videoData',19,'videoRightIcon',20],[],bUI,eTI,gg)
_(oXI,fYI)
}
oXI.wxXCkey=1
oXI.wxXCkey=3
return oVI
}
aRI.wxXCkey=4
_2z(z,22,tSI,e,s,gg,aRI,'item','idx','idx')
_(cOI,lQI)
}
_ai(oNI,x[1],e_,x[0],53,10)
var cZI=_v()
_(cLI,cZI)
var h1I=_oz(z,47,e,s,gg)
var o2I=_gd(x[0],h1I,e_,d_)
if(o2I){
var c3I=_1z(z,46,e,s,gg) || {}
var cur_globalf=gg.f
cZI.wxXCkey=3
o2I(c3I,c3I,cZI,gg)
gg.f=cur_globalf
}
else _w(h1I,x[0],54,22)
_ai(oNI,x[2],e_,x[0],55,10)
var o4I=_v()
_(cLI,o4I)
var l5I=_oz(z,49,e,s,gg)
var a6I=_gd(x[0],l5I,e_,d_)
if(a6I){
var t7I=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
o4I.wxXCkey=3
a6I(t7I,t7I,o4I,gg)
gg.f=cur_globalf
}
else _w(l5I,x[0],56,22)
var e8I=_n('first-guide')
_rz(z,e8I,'isNew',50,e,s,gg)
_(cLI,e8I)
var oPI=_v()
_(cLI,oPI)
if(_oz(z,51,e,s,gg)){oPI.wxVkey=1
var b9I=_n('instant-reward-flot-icon')
_rz(z,b9I,'props',52,e,s,gg)
_(oPI,b9I)
}
var o0I=_n('privacy-popup')
_(cLI,o0I)
cOI.wxXCkey=1
cOI.wxXCkey=3
oPI.wxXCkey=1
oPI.wxXCkey=3
oNI.pop()
oNI.pop()
}
cLI.wxXCkey=1
cLI.wxXCkey=3
cLI.wxXCkey=3
_(tEI,fKI)
}
tEI.wxXCkey=1
tEI.wxXCkey=3
tEI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/mini_video.wxml'] = [$gwx64_XC_18, './pages/mini_video/mini_video.wxml'];else __wxAppCode__['pages/mini_video/mini_video.wxml'] = $gwx64_XC_18( './pages/mini_video/mini_video.wxml' );
	;__wxRoute = "pages/mini_video/mini_video";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/mini_video.js";define("pages/mini_video/mini_video.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(a[e]=t[e]);return a.default=t,a}function a(t,a,e){return a in t?Object.defineProperty(t,a,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[a]=e,t}function e(t){if(Array.isArray(t)){for(var a=0,e=Array(t.length);a<t.length;a++)e[a]=t[a];return e}return Array.from(t)}var i=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i])}return t},o=require("../../bases/page.js"),r=require("./common/js/base/index.js"),s=t(require("../../common/toast/toast.js")),n=require("../../common/navigator.js"),d=t(require("../../common/localStorage")),c=t(require("./common/toast-coupon/toast-coupon.js")),g=(require("../../common/utils.js"),require("../../api/Ptag/Ptag_utils")),u=require("../../api/Ptag/report_manager"),h=require("./common/js/util/util"),l=require("./common/constants/ump-helper"),p=require("./common/js/util/util.js"),m=void 0;new o.JDPage({isLoading:!1,totalNum:0,stopNum:1,videoData:[],addIndexData:[],currentIndex:0,residueList:[],slideupIndex:0,data:{isOver:!1,page:1,pageSize:5,mainData:[],renderData:[],current:0,circular:!1,lastPage:!1,emptyData:!1,failData:!1,navBarData:{isCustom:!0,capsuleType:"none",isCustomNavBack:!0,backgroundValue:"transparent",isCustomCapsuleLeft:!0},emptyUrl:"https://img12.360buyimg.com/img/s560x560_jfs/t1/119669/9/25808/35518/627b2871E260fd736/8a6df3d6dead3edb.png",showVideoId:"",mainLoading:!0,revealLoading:!1,showLoading:!1,isNew:!1,cartBtnInfo:{},btnType:"",buttonList:[],navBack:"https://img12.360buyimg.com/img/s128x128_jfs/t1/28105/21/16628/4461/629446aeEb6a2f4f4/cbdbf7c912e0fce7.png",navHome:"https://img12.360buyimg.com/img/s128x128_jfs/t1/200401/13/23885/5480/629446aeEb7f25ba5/ec395017d3cc158d.png",propData:{source:"videoMiniDetail",businessId:"",progressType:"",pageShow:!1,top:""},showSku:!1},onNavigate:function(t){var a=t.params;a.matId&&a.matId.trim?this.matId=a.matId.trim():this.matId=a.matId;var e=this.data,i={page:e.page,pageSize:e.pageSize,matId:this.matId,type:a.type,videoId:a.videoId,skuId:a.skuId,recBroker:a.rec_broker};m=(0,r.detail)(i).then(function(t){return Promise.resolve(t)}).catch(function(t){return Promise.reject(t)}),console.log(2222222)},preMainData:function(){var t=this;if(m){if(this.data.lastPage)return;m.then(function(a){t.successLogic(a),console.log("预加载成功数据",a)}).catch(function(a){console.log("预加载失败数据",a),t.failLogic(a)})}},successLogic:function(t){var a=this.data.page;if(0==t.code){if(1===a&&t.body&&t.body[0]&&t.body[0].domain&&t.body[0].domain.data){var i=[].concat(e(this.videoData),e(t.body));this.navBarButton(i[0]),this.setData({cartBtnInfo:t.body[0].domain.data.cartButton})}if(this.setData({mainLoading:!1,page:a+1,lastPage:!1,emptyData:!1,failData:!1,revealLoading:!1}),this.videoData=[].concat(e(this.videoData),e(t.body)),console.log("this.videoData",this.videoData),this.data.page>24&&(console.log("拉取接口数据9809"),this.setData({lastPage:!0})),this.videoData.length<3&&t.body.length<3){if(3==this.data.page&&0==this.videoData.length)return void this.setData({emptyData:!0});this.getData()}var o=this.formArrayList(this.videoData,3);this.formateData(o.list),this.residueList=o.residueList,this.loadList()}else 800==t.code&&(this.setData({mainLoading:!1,lastPage:!0,revealLoading:!1}),1==a&&this.setData({emptyData:!0}),console.log("最后一页"))},failLogic:function(t){1==this.data.page&&this.setData({mainLoading:!1,failData:!0,revealLoading:!1})},animationFinish:function(t){if("touch"==t.detail.source){var a=t.detail,e=a.current,i=a.currentItemId;if(this.navBarButton(this.videoData[+i]),this.data.current==e)return;this.setData({current:e}),console.log("event",i,t),this.currentIndex<+i?(console.log("向上滑"),this.slideupIndex=+i,this.reportData({item:this.videoData[+i-1],ptag:"138567.109.13"})):(this.reportData({item:this.videoData[this.currentIndex],ptag:"138567.109.14"}),console.log("向下滑")),this.currentIndex=+i,this.addIndexData.length>=3?this.loadList():this.currentIndex==this.addIndexData.length-1&&this.lastPageToast()}},reportData:function(t){var a=t.item,e=t.ptag,i=this.data,o=i.rec_broker,r=i.source,s=i.source_rd,n=(0,h.getProp)(a,"domain.data.tpl"),d=(0,h.getProp)(a,"domain.data.skuInfo.skuId"),c=(0,h.getProp)(a,"domain.data.matId"),u={skuid:d,index:parseInt(Number(this.currentIndex)+1),itemid:9041==n?d:c,cid3:(0,h.getProp)(a,"domain.data.skuInfo.category")?(0,h.getProp)(a,"domain.data.skuInfo.category")[2]:"",broker_info:(0,h.getProp)(a,"domain.data.brokerInfo")||"",rec_broker:o||"",page:(0,h.getProp)(a,"domain.data.page"),source:(0,h.getProp)(a,"domain.data.source"),card_type:(0,h.getProp)(a,"domain.data.tpl"),channel:r,source_rd:s};g.PtagUtils.addPtag(e,u)},setNavInfo:function(t){var a=t.detail,e=a.capsuleHeight,i=a.capsuleMarginTop,o=a.statusBarHeight,r=a.navHeight;this.setData({capsuleHeight:e,capsuleMarginTop:i,statusBarHeight:o,navHeight:r})},getData:function(){var t=this;console.log("拉取接口数据124");var a=this.data,e=a.page,i=a.pageSize,o=a.matId,s=a.lastPage,n={page:e,pageSize:i,matId:o,type:a.type,videoId:a.videoId,skuId:a.skuId,recBroker:a.rec_broker};s||((0,p.dottingTest)("开始请求主接口",this),(0,r.detail)(n).then(function(a){(0,p.dottingTest)("主接口响应",t),t.speedMark(4),t.speedReport({isReportPerformance:!0}),t.successLogic(a),onsole.log("页面渲染王浩楠------")}).catch(function(a){t.failLogic(a)}))},videoIdChange:function(t){this.setData({showVideoId:t.detail})},goCart:function(){g.PtagUtils.addPtag("138567.109.2");var t=this.data.cartBtnInfo&&this.data.cartBtnInfo.link;(0,n.goto)(t,{ptag:"138567.109.2"})},goBack:function(){var t=this.data.hasReturn;console.log("hasReturn",t),t?wx.navigateBack():(0,n.goto)("/pages/index/index")},formateData:function(t){t&&(this.addIndexData=t.map(function(t,a){return i({},t,{index:a})}),console.log("this.addIndexData",this.addIndexData))},lastPageToast:function(){s.show({icon:s.ICON.NONE,content:"已到最后一页",page:this})},navBarButton:function(t){var a=[],e="video";t.floors.map(function(t){"fMainImage"===t.fId&&!(a=t.fData.buttonList||[]).length>0&&(t.fData&&t.fData.wareImage&&t.fData.wareImage.length>0?e="image":t.fData&&t.fData.masterVideo&&t.fData.masterVideo.show&&(e="video"))}),this.setData({buttonList:a,btnType:e})},setShareContent:function(t){t&&t.domain&&t.domain.data&&(this.shareTitle=(0,h.getProp)(t.domain.data,"skuInfo.skuName"),this.sharePicture=t.domain.data.wareImage&&t.domain.data.wareImage[0]&&t.domain.data.wareImage[0].share,this.smallPicture=t.domain.data.wareImage&&t.domain.data.wareImage[0]&&t.domain.data.wareImage[0].small,this.cover=t.domain.data.wareImage&&t.domain.data.wareImage[0]&&t.domain.data.wareImage[0].big,this.jdPrice=(0,h.getProp)(t.domain.data,"priceInfo.jdPrice"))},loadList:function(){var t=this.addIndexData,e=this.currentIndex,i=this.data.current,o=t[e-1]||{},r=t[e-2]||{},s=t[e]||{},n=t[e+1]||{},d=t[e+2]||{},c=this.data.lastPage;if(console.log("滑块区域lastPage",e,i,t),0==e){var g;console.log("滑块区域初次0",e),this.setData((g={circular:!1},a(g,"renderData[0]",s),a(g,"renderData[1]",n),a(g,"renderData[2]",d),g)),this.data.page>24&&1==t.length&&this.lastPageToast()}else if(e==t.length-2){var u;this.setData((u={circular:!0},a(u,"renderData[0]",o),a(u,"renderData[1]",s),a(u,"renderData[2]",n),u)),this.getData()}else if(e==t.length-1){var h;console.log("滑块区域滑动到了最后一页",e),this.setData((h={circular:!1},a(h,"renderData[0]",r),a(h,"renderData[1]",o),a(h,"renderData[2]",s),h)),c&&this.lastPageToast()}else{if(0==i){var l;this.setData((l={circular:!0},a(l,"renderData[0]",s),a(l,"renderData[1]",n),a(l,"renderData[2]",o),l)),console.log("滑块区域0",e,n)}if(1==i){var p;this.setData((p={circular:!0},a(p,"renderData[0]",o),a(p,"renderData[1]",s),a(p,"renderData[2]",n),p)),console.log("滑块区域1",e,n)}if(2==i){var m;this.setData((m={circular:!0},a(m,"renderData[0]",n),a(m,"renderData[1]",o),a(m,"renderData[2]",s),m)),console.log("滑块区域2",e,n)}}this.setShareContent(s),console.log("滑块最终数据",i,e,this.data.renderData,s)},formArrayList:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:3,e=Math.floor(t.length/a),i=t.slice(0,e*a)||[],o=t.slice(e*a,t.length)||[];return i.length<1?{list:t,residueList:[]}:{list:i,residueList:o}},clickShare:function(t){var a=t&&t.detail,e=a.title,i=a.picture,o=a.smallPicture,r=a.cover,s=a.jdPrice;this.shareTitle=e,this.sharePicture=i,this.smallPicture=o,this.cover=r,this.jdPrice=s},toastEvent:function(){s.show({icon:s.ICON.SUCCESS,content:"加入购物车成功",page:this})},toastCouponEvent:function(){c.show({icon:c.ICON.NONE,content:"领券成功",page:this})},btnClick:function(t){var a=t.currentTarget.dataset.type;this.setData({btnType:a})},listData:function(){var t=this;if(this.addIndexData.length){var a=this.addIndexData.slice(0,this.slideupIndex+1),e=[];a.length&&(a.map(function(a){var i=t.data,o=i.rec_broker,r=i.source,s=i.source_rd,n=(0,h.getProp)(a,"domain.data.tpl"),d=(0,h.getProp)(a,"domain.data.skuInfo.skuId"),c=(0,h.getProp)(a,"domain.data.matId"),g={skuid:d,index:a.index+1,itemid:9041==n?d:c,cid3:(0,h.getProp)(a,"domain.data.skuInfo.category")?(0,h.getProp)(a,"domain.data.skuInfo.category")[2]:"",broker_info:(0,h.getProp)(a,"domain.data.brokerInfo")||"",rec_broker:o||"",page:(0,h.getProp)(a,"domain.data.page"),source:(0,h.getProp)(a,"domain.data.source"),card_type:(0,h.getProp)(a,"domain.data.tpl"),channel:r,source_rd:s};e.push(g)}),u.ReportManager.addPtagExposure("138567.109.1",{mboxExpo:JSON.stringify(e)}))}},rightIcon:function(t){var a=t.detail,e=a.networkType,i=a.videoId,o=Math.floor(.208*getApp().systemInfo.windowWidth);"wifi"==e?this.setData({"propData.businessId":i,"propData.progressType":"start","propData.pageShow":!0,"propData.top":this.data.navHeight+o}):this.setData({"propData.businessId":i,"propData.progressType":"stop","propData.pageShow":!0,"propData.top":this.data.navHeight+o}),console.log("即发即得组件videoid",t.detail,this.data.propData)},updateRedStatus:function(){this.setData({"propData.pageShow":!1}),console.log("即发即得组件隐藏",this.data.propData)},videoPause:function(){this.setData({"propData.progressType":"stop"})},startPlay:function(){this.setData({"propData.progressType":"start"})},videoFinish:function(){this.setData({"propData.progressType":"stop"})},skuLayerShow:function(){this.setData({showSku:!0})},skuLayerClose:function(){this.setData({showSku:!1})},onLoad:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.matId&&t.matId.trim?t.matId=t.matId.trim():(console.log("必传参数错误"),l.umpHelper.pageViewReport(l.umpHelper.pageIds.miniDetailViewed,{pageQuery:{options:t},message:"mini商详必传参数错误参数"}));var a=getCurrentPages().length>1;this.setData({hasReturn:a,matId:t.matId,type:t.type,source:t.source,rec_broker:t.rec_broker,skuId:t.skuId,videoId:t.videoId,source_rd:t.source_rd,videoRightIcon:t.videoRightIcon}),!m&&(m=!1),m?(this.preMainData(),console.log("预加载请求数据")):(this.getData(),console.log("异步请求数据"))},onShow:function(){var t=this;d.get("isMiniFirst","").then(function(a){a?t.setData({isNew:!1}):(t.setData({isNew:!0}),d.set("isMiniFirst",!0,{expire:"30d"}))})},onReady:function(){},onHide:function(){this.listData(),this.data.videoRightIcon&&this.updateRedStatus()},onUnload:function(){m=!1,this.listData(),this.data.videoRightIcon&&this.updateRedStatus()},reload:function(){this.setData({revealLoading:!0,lastPage:!1,page:1}),this.getData()}});
},{isPage:true,isComponent:true,currentFile:'pages/mini_video/mini_video.js'});require("pages/mini_video/mini_video.js");
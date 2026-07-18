var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-basemodal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-card/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-fail/index',{"component":true,"usingComponents":{"com-divide-basemodal":"../com-divide-basemodal/index"}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-join/index',{"component":true,"usingComponents":{"com-divide-basemodal":"../com-divide-basemodal/index"}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-joinfail/index',{"component":true,"usingComponents":{"com-divide-basemodal":"../com-divide-basemodal/index"}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-jointask/index',{"component":true,"usingComponents":{"com-divide-basemodal":"../com-divide-basemodal/index"}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-layer/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-record/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-subscribe/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-success/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-taskresult/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-divide-tip/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-home-pigcoins-v3/index',{"usingComponents":{"com-pgy-noticebar-v3":"../com-pgy-noticebar-v3/index","com-pgy-protocolModal-v3":"../com-pgy-protocolModal-v3/index","com-pgy-protocol-layer":"../com-pgy-protocol-layer/index","com-home-setting-modal-v3":"../com-home-setting-modal-v3/index","com-pgy-square-v3":"../com-pgy-square-v3/index"}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-home-setting-modal-v3/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-modal/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-cube/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-diamond/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-independent-v3/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-infobannertab-v3/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-noticebar-v3/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-protocol-layer/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-protocolModal-v3/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-square-v3/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/com-pgy-summary-modal-v3/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('fup-cashback/pages/index-v3/index',{"usingComponents":{"com-home-pigcoins-v3":"../../com-home-pigcoins-v3/index","com-pgy-independent-v3":"../../com-pgy-independent-v3/index","com-pgy-infobannertab-v3":"../../com-pgy-infobannertab-v3/index","com-pgy-diamond":"../../com-pgy-diamond/index","com-pgy-cube":"../../com-pgy-cube/index","com-divide-card":"../../com-divide-card/index","com-divide-subscribe":"../../com-divide-subscribe/index","com-divide-tip":"../../com-divide-tip/index","com-divide-record":"../../com-divide-record/index","com-divide-join":"../../com-divide-join/index","com-divide-joinfail":"../../com-divide-joinfail/index","com-divide-jointask":"../../com-divide-jointask/index","com-divide-taskresult":"../../com-divide-taskresult/index","com-divide-fail":"../../com-divide-fail/index","com-divide-success":"../../com-divide-success/index","com-pgy-summary-modal-v3":"../../com-pgy-summary-modal-v3/index","com-divide-layer":"../../com-divide-layer/index","mt-daily-earn-coin-browse-task":"../../../lancer-async/components/daily-earn-coin-browse-task/index","com-modal":"../../com-modal/index"},"componentPlaceholder":{"mt-daily-earn-coin-browse-task":"view"}});var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx87=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87 || [];
__WXML_GLOBAL__.ops_set.$gwx87=z;
__WXML_GLOBAL__.ops_init.$gwx87=true;
var nv_require=function(){var nnm={"m_./fup-cashback/com-pgy-independent-v3/index.wxml:utils":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./fup-cashback/com-pgy-independent-v3/index.wxml']={};
f_['./fup-cashback/com-pgy-independent-v3/index.wxml']['utils'] =nv_require("m_./fup-cashback/com-pgy-independent-v3/index.wxml:utils");
function np_0(){var nv_module={nv_exports:{}};var nv_sliceStr = (function (nv_str,nv_num){return(nv_str.nv_slice(0,nv_num || nv_num.nv_length))});nv_module.nv_exports.nv_sliceStr = nv_sliceStr;return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx87();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22components/badge-img/index\x22]{width:100%}\n[is\x3d\x22components/badge/badge\x22]{width:100%}\n[is\x3d\x22food/pages/mt/npm/_hfe/max-lifecycle_5.0.1/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food/pages/mt/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_hfe/max-image_4.0.5-beta.12/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22food2/pages/npm/_max/leez-invalid-state_2.3.37/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-pan-view_1.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_meishi/filter_0.1.35/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/smart-tag_0.1.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/star_1.0.7/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gcpoi-skyline/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@max/mbc-animate-view/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-scrollpicker/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22max-base/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22max-base/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22mc-one-base/react-native/MRNComponents/ActivityIndicator/index\x22]{align-items:center;display:flex;justify-content:center}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22pepper/components/loading/loading\x22]{width:100%}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/parser\x22]{-webkit-overflow-scrolling:touch;display:block;overflow:auto}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/trees/trees\x22]{display:inline}\n[is\x3d\x22shangou/npm/r2x/module-container/lib/container/index\x22]{position:relative}\n[is\x3d\x22shangou/sub-trade/restaurant/sg-scroll-view/sg-scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22sub_medicine2/medicine2/pages/wmp/drug-poi/scroll-view/scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22ticketMaxLanding/components/calendar/Components/CalendarCell\x22]{height:100%;width:100%}\n[is\x3d\x22ticketMaxLanding/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-image_4.1.0/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketOrderDetail/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-image_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-loading-icon_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22waimai-mt-sub-1/packages/restaurant/restaurant/mach_pro_waimai_restaurant_food_list_page/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_combo_page_general/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_shop_cart_main/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22waimai-mt/npm/r2x/module-container1_5_2/lib/container/index\x22]{position:relative}\n[is\x3d\x22waimai-mt/pages/index/components/mt-back/mt-back\x22]{-webkit-box-flex:0;-webkit-flex:0 0 auto;flex:0 0 auto}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/cities\x22]{height:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/keyword\x22]{height:100%}\n",])();setCssToHead([],undefined,{path:"./fup-cashback/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/fup-cashback/');$gwx87_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_0 || [];
function gz$gwx87_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_k _l _Ab _n _o _j'])
Z([3,'onClickBg'])
Z([3,'_s _l _m _n _o _p'])
Z([a,[3,'_xa _T _ga _bh _dh _kd _c _dd _R _X divbase-bg-'],[[7],[3,'bgType']]])
Z([3,'_xh _kd _fb _yh _s _zh _fa _Gb'])
Z([3,'onClose'])
Z([3,'_Si _kd _Md _Nd _s _Ti _u'])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_0=true;
var x=['./fup-cashback/com-divide-basemodal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
_(oB,xC)
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
_(oD,fE)
var cF=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
_(oD,cF)
var hG=_n('slot')
_(oD,hG)
_(oB,oD)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-basemodal/index.wxml'] = [$gwx87_XC_0, './fup-cashback/com-divide-basemodal/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-basemodal/index.wxml'] = $gwx87_XC_0( './fup-cashback/com-divide-basemodal/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-divide-basemodal/index.wxss'] = setCssToHead([".",[1],"_k{position:fixed}\n.",[1],"_l{top:0}\n.",[1],"_Ab{bottom:0}\n.",[1],"_n{width:100%}\n.",[1],"_o{height:100%}\n.",[1],"_j{z-index:10}\n.",[1],"_s{position:absolute}\n.",[1],"_m{left:0}\n.",[1],"_p{background:rgba(0,0,0,.8)}\n.",[1],"_xa{margin:0 auto}\n.",[1],"_T{position:relative}\n.",[1],"_ga{top:50%}\n.",[1],"_bh{transform:translateY(-50%)}\n.",[1],"_dh{width:",[0,624],"}\n.",[1],"_kd{background-size:100% 100%}\n.",[1],"_c{display:flex}\n.",[1],"_dd{flex-direction:column}\n.",[1],"_R{align-items:center}\n.",[1],"_X{box-sizing:border-box}\n.",[1],"_xh{background-image:url(https://p0.meituan.net/ingee/1b1763b533f7ad22ed4b171b87430de2223164.png)}\n.",[1],"_fb{width:",[0,500],"}\n.",[1],"_yh{height:",[0,176],"}\n.",[1],"_zh{top:",[0,-146],"}\n.",[1],"_fa{left:50%}\n.",[1],"_Gb{transform:translateX(-50%)}\n.",[1],"_Si{background-image:url(https://p0.meituan.net/ingee/12748429fa5ccb01bef4d9baa3e376fe4810.png)}\n.",[1],"_Md{width:",[0,56],"}\n.",[1],"_Nd{height:",[0,56],"}\n.",[1],"_Ti{top:",[0,-156],"}\n.",[1],"_u{right:0}\n.",[1],"divbase-bg-1{background-image:url(https://p0.meituan.net/ingee/695499a38aa1c9055cecb8683593680c121001.png)}\n.",[1],"divbase-bg-2{background-image:url(https://p0.meituan.net/ingee/db5011c721302f3da7dfa39e7e1ba2d1991445.png)}\n",],undefined,{path:"./fup-cashback/com-divide-basemodal/index.wxss"});
}$gwx87_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_1 || [];
function gz$gwx87_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([a,[3,'divide-card _se _X _n _te _W _la _ue '],[[2,'?:'],[[7],[3,'subCard']],[1,'divide-card-more'],[1,'']]])
Z([3,'_c _Q _ve _R _d _we _X'])
Z([3,'_xe _md _ye _kd'])
Z([3,'_c _R'])
Z([3,'onClickRule'])
Z([3,'_E _bb _A _J _ab _va _ze _X'])
Z([3,'规则'])
Z([3,'_Ae _xd _Be _Ce _De'])
Z([3,'onClickRecord'])
Z(z[6])
Z([3,'明细'])
Z(z[8])
Z(z[6])
Z([3,'提醒明天来'])
Z([3,'onClickSwitch'])
Z([a,[3,'_Ee _lc _td _Fe _kd _X '],[[2,'?:'],[[7],[3,'subscribed']],[1,'s-yes'],[1,'s-no']]])
Z([3,'_Ge _He _Ie _X _Je _Ke _c _dd _Le _T'])
Z([3,'_c _R _E _A _ta _C _Me _D'])
Z([[2,'==='],[[6],[[7],[3,'mainCard']],[3,'status']],[1,'un-divide']])
Z([3,'昨日奖池'])
Z([a,[3,'今日报名，明日 '],[[6],[[6],[[7],[3,'info']],[3,'basicInfo']],[3,'visitDuration']],[3,' 回访可瓜分']])
Z([3,'onClickTip'])
Z([3,'_Ne _Oe _Pe _Qe _kd'])
Z([3,'_Re _Se _Te _X _Ue'])
Z([3,'_Ve _Te _We _Xe _la _c _Ye _Ze _M _wb _af'])
Z([3,'_cf _Wd'])
Z([a,[[7],[3,'awardPoolAmount']]])
Z([3,'_bf'])
Z([3,'个'])
Z([3,'_c _R _Ue _na _oa _Vd'])
Z([[2,'==='],[[6],[[7],[3,'mainCard']],[3,'status']],[1,'un-join']])
Z([3,'_df _ef _ff _gf _Ca _kd _Zc _X _c _R _S'])
Z([3,'未报名'])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'mainCard']],[3,'status']],[1,'joined']],[[2,'==='],[[6],[[7],[3,'mainCard']],[3,'status']],[1,'multiplied']]],[[2,'==='],[[6],[[7],[3,'mainCard']],[3,'status']],[1,'un-multiplied']]])
Z([3,'_ff _ef _gf _Ze _hf _if _Zc _X _c _R _S'])
Z([3,'已报名'])
Z([[2,'==='],[[6],[[7],[3,'mainCard']],[3,'status']],[1,'multiplied']])
Z(z[35])
Z([a,[3,'奖励x'],[[6],[[7],[3,'mainCard']],[3,'multipliedCount']]])
Z(z[19])
Z([3,'_ff _jf _gf _ef _kf _if _Zc _X _c _R _S'])
Z([a,[[2,'?:'],[[7],[3,'subCardCountDown']],[[2,'+'],[[7],[3,'subCardCountDown']],[1,' 后自动发奖']],[1,'瓜分中']]])
Z(z[41])
Z([a,[3,'回访成功'],[[6],[[6],[[7],[3,'info']],[3,'basicInfo']],[3,'divideUpTime']],[3,'自动发奖']])
Z([3,'onClickButton'])
Z([a,[3,'_nf _r _s _pf _mf _kd _c _R _S _of _Ba _Jb _B _Ca _y '],[[2,'?:'],[[7],[3,'mainBtnEnable']],[1,'divide-btn-yes'],[1,'divide-btn-no']]])
Z([a,[[6],[[7],[3,'mainCard']],[3,'buttonText']]])
Z([[6],[[7],[3,'mainCard']],[3,'subText']])
Z([3,'_bb _A _Vd _ab _va _E _s _lf _mf _nf _y _of'])
Z([a,[[6],[[7],[3,'mainCard']],[3,'subText']]])
Z([[7],[3,'subCard']])
Z([3,'_qf _rf _sf _He _X _T _tf'])
Z([3,'_E _Da _A _ta _uf _Me _D _vf _wf'])
Z([a,[3,'昨日 '],[[7],[3,'subJoinDate']],[3,' 奖池']])
Z([3,'_c _Q _Ye _zd _X _xf _od'])
Z([3,'_je _yf _zf _Ze'])
Z([a,[[7],[3,'subAwardPoolAmount']]])
Z([3,'_je _yf _pa _Ze'])
Z(z[29])
Z([[2,'==='],[[6],[[7],[3,'subCard']],[3,'status']],[1,'un-divide']])
Z([3,'_na _oa _Vd _y _fe _Af _ef _Bf _Cf _df _Df _Ca _Zc _X'])
Z([a,[[2,'?:'],[[7],[3,'subCardCountDown']],[[2,'+'],[[7],[3,'subCardCountDown']],[1,' 后瓜分']],[1,'瓜分中']]])
Z([3,'_s _Ld _Ef _c _Q'])
Z([3,'-O _na _oa _Vd _Af _y _jf _ef _fe _Ff _if _Zc'])
Z([3,'已获得瓜分资格'])
Z([[2,'>'],[[6],[[7],[3,'subCard']],[3,'multipliedCount']],[1,1]])
Z(z[64])
Z([a,z[39][1],[[6],[[7],[3,'subCard']],[3,'multipliedCount']]])
Z([3,'_Gf _c _R _Hf _Q _E _ta _If _Jf _A _of'])
Z([3,'_na _oa _Sf _gf'])
Z([3,'三步瓜分:'])
Z([3,'d-step-1'])
Z([3,'①今日报名'])
Z([3,'_Kf _Lf _Mf _Nf _Of _Pf _Qf _Rf'])
Z([3,'d-step-2'])
Z([3,'②'])
Z([3,'d-step-2 _na _oa'])
Z([a,[3,'明日'],z[44][2]])
Z(z[75])
Z([3,'前回访'])
Z(z[74])
Z([3,'d-step-3'])
Z([3,'③'])
Z([3,'d-step-3 _na _oa'])
Z([a,z[44][2]])
Z(z[82])
Z(z[44][3])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_1=true;
var x=['./fup-cashback/com-divide-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_1_1()
var cI=_v()
_(r,cI)
if(_oz(z,0,e,s,gg)){cI.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',1,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',2,e,s,gg)
var tM=_n('view')
_rz(z,tM,'class',3,e,s,gg)
_(aL,tM)
var eN=_n('view')
_rz(z,eN,'class',4,e,s,gg)
var bO=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var oP=_oz(z,7,e,s,gg)
_(bO,oP)
_(eN,bO)
var xQ=_n('view')
_rz(z,xQ,'class',8,e,s,gg)
_(eN,xQ)
var oR=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var fS=_oz(z,11,e,s,gg)
_(oR,fS)
_(eN,oR)
var cT=_n('view')
_rz(z,cT,'class',12,e,s,gg)
_(eN,cT)
var hU=_n('view')
_rz(z,hU,'class',13,e,s,gg)
var oV=_oz(z,14,e,s,gg)
_(hU,oV)
_(eN,hU)
var cW=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
_(eN,cW)
_(aL,eN)
_(oJ,aL)
var oX=_n('view')
_rz(z,oX,'class',17,e,s,gg)
var aZ=_n('view')
_rz(z,aZ,'class',18,e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,19,e,s,gg)){t1.wxVkey=1
var e2=_n('text')
var b3=_oz(z,20,e,s,gg)
_(e2,b3)
_(t1,e2)
}
else{t1.wxVkey=2
var o4=_n('text')
var x5=_oz(z,21,e,s,gg)
_(o4,x5)
_(t1,o4)
}
var o6=_mz(z,'view',['bindtap',22,'class',1],[],e,s,gg)
_(aZ,o6)
t1.wxXCkey=1
_(oX,aZ)
var f7=_n('view')
_rz(z,f7,'class',24,e,s,gg)
var c8=_n('view')
_rz(z,c8,'class',25,e,s,gg)
var h9=_n('text')
_rz(z,h9,'class',26,e,s,gg)
var o0=_oz(z,27,e,s,gg)
_(h9,o0)
_(c8,h9)
var cAB=_n('text')
_rz(z,cAB,'class',28,e,s,gg)
var oBB=_oz(z,29,e,s,gg)
_(cAB,oBB)
_(c8,cAB)
_(f7,c8)
_(oX,f7)
var lCB=_n('view')
_rz(z,lCB,'class',30,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,31,e,s,gg)){aDB.wxVkey=1
var oHB=_n('view')
_rz(z,oHB,'class',32,e,s,gg)
var xIB=_oz(z,33,e,s,gg)
_(oHB,xIB)
_(aDB,oHB)
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,34,e,s,gg)){tEB.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',35,e,s,gg)
var fKB=_oz(z,36,e,s,gg)
_(oJB,fKB)
_(tEB,oJB)
}
var eFB=_v()
_(lCB,eFB)
if(_oz(z,37,e,s,gg)){eFB.wxVkey=1
var cLB=_n('view')
_rz(z,cLB,'class',38,e,s,gg)
var hMB=_oz(z,39,e,s,gg)
_(cLB,hMB)
_(eFB,cLB)
}
var bGB=_v()
_(lCB,bGB)
if(_oz(z,40,e,s,gg)){bGB.wxVkey=1
var oNB=_n('view')
_rz(z,oNB,'class',41,e,s,gg)
var cOB=_oz(z,42,e,s,gg)
_(oNB,cOB)
_(bGB,oNB)
}
else{bGB.wxVkey=2
var oPB=_n('view')
_rz(z,oPB,'class',43,e,s,gg)
var lQB=_oz(z,44,e,s,gg)
_(oPB,lQB)
_(bGB,oPB)
}
aDB.wxXCkey=1
tEB.wxXCkey=1
eFB.wxXCkey=1
bGB.wxXCkey=1
_(oX,lCB)
var aRB=_mz(z,'view',['bindtap',45,'class',1],[],e,s,gg)
var tSB=_oz(z,47,e,s,gg)
_(aRB,tSB)
_(oX,aRB)
var lY=_v()
_(oX,lY)
if(_oz(z,48,e,s,gg)){lY.wxVkey=1
var eTB=_n('view')
_rz(z,eTB,'class',49,e,s,gg)
var bUB=_oz(z,50,e,s,gg)
_(eTB,bUB)
_(lY,eTB)
}
lY.wxXCkey=1
_(oJ,oX)
var lK=_v()
_(oJ,lK)
if(_oz(z,51,e,s,gg)){lK.wxVkey=1
var oVB=_n('view')
_rz(z,oVB,'class',52,e,s,gg)
var xWB=_n('view')
_rz(z,xWB,'class',53,e,s,gg)
var oXB=_oz(z,54,e,s,gg)
_(xWB,oXB)
_(oVB,xWB)
var fYB=_n('view')
_rz(z,fYB,'class',55,e,s,gg)
var h1B=_n('view')
_rz(z,h1B,'class',56,e,s,gg)
var o2B=_oz(z,57,e,s,gg)
_(h1B,o2B)
_(fYB,h1B)
var c3B=_n('view')
_rz(z,c3B,'class',58,e,s,gg)
var o4B=_oz(z,59,e,s,gg)
_(c3B,o4B)
_(fYB,c3B)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,60,e,s,gg)){cZB.wxVkey=1
var l5B=_n('view')
_rz(z,l5B,'class',61,e,s,gg)
var a6B=_oz(z,62,e,s,gg)
_(l5B,a6B)
_(cZB,l5B)
}
cZB.wxXCkey=1
_(oVB,fYB)
var t7B=_n('view')
_rz(z,t7B,'class',63,e,s,gg)
var b9B=_n('view')
_rz(z,b9B,'class',64,e,s,gg)
var o0B=_oz(z,65,e,s,gg)
_(b9B,o0B)
_(t7B,b9B)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,66,e,s,gg)){e8B.wxVkey=1
var xAC=_n('view')
_rz(z,xAC,'class',67,e,s,gg)
var oBC=_oz(z,68,e,s,gg)
_(xAC,oBC)
_(e8B,xAC)
}
e8B.wxXCkey=1
_(oVB,t7B)
_(lK,oVB)
}
var fCC=_n('view')
_rz(z,fCC,'class',69,e,s,gg)
var cDC=_n('text')
_rz(z,cDC,'class',70,e,s,gg)
var hEC=_oz(z,71,e,s,gg)
_(cDC,hEC)
_(fCC,cDC)
var oFC=_n('text')
_rz(z,oFC,'class',72,e,s,gg)
var cGC=_oz(z,73,e,s,gg)
_(oFC,cGC)
_(fCC,oFC)
var oHC=_n('view')
_rz(z,oHC,'class',74,e,s,gg)
_(fCC,oHC)
var lIC=_n('text')
_rz(z,lIC,'class',75,e,s,gg)
var aJC=_oz(z,76,e,s,gg)
_(lIC,aJC)
_(fCC,lIC)
var tKC=_n('text')
_rz(z,tKC,'class',77,e,s,gg)
var eLC=_oz(z,78,e,s,gg)
_(tKC,eLC)
_(fCC,tKC)
var bMC=_n('text')
_rz(z,bMC,'class',79,e,s,gg)
var oNC=_oz(z,80,e,s,gg)
_(bMC,oNC)
_(fCC,bMC)
var xOC=_n('view')
_rz(z,xOC,'class',81,e,s,gg)
_(fCC,xOC)
var oPC=_n('text')
_rz(z,oPC,'class',82,e,s,gg)
var fQC=_oz(z,83,e,s,gg)
_(oPC,fQC)
_(fCC,oPC)
var cRC=_n('text')
_rz(z,cRC,'class',84,e,s,gg)
var hSC=_oz(z,85,e,s,gg)
_(cRC,hSC)
_(fCC,cRC)
var oTC=_n('text')
_rz(z,oTC,'class',86,e,s,gg)
var cUC=_oz(z,87,e,s,gg)
_(oTC,cUC)
_(fCC,oTC)
_(oJ,fCC)
lK.wxXCkey=1
_(cI,oJ)
}
cI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-card/index.wxml'] = [$gwx87_XC_1, './fup-cashback/com-divide-card/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-card/index.wxml'] = $gwx87_XC_1( './fup-cashback/com-divide-card/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-divide-card/index.wxss'] = setCssToHead([".",[1],"_se{margin-bottom:",[0,60],"}\n.",[1],"_X{box-sizing:border-box}\n.",[1],"_n{width:100%}\n.",[1],"_te{height:",[0,406],"}\n.",[1],"_W{border-radius:",[0,30],"}\n.",[1],"_la{overflow:hidden}\n.",[1],"_ue{background-image:linear-gradient(180deg,#ffe1d6 5%,#ffe0d6 64%)}\n.",[1],"_c{display:flex}\n.",[1],"_Q{flex-direction:row}\n.",[1],"_ve{height:",[0,93],"}\n.",[1],"_R{align-items:center}\n.",[1],"_d{justify-content:space-between}\n.",[1],"_we{padding:0 ",[0,30]," 0 ",[0,35],"}\n.",[1],"_xe{width:",[0,224],"}\n.",[1],"_md{height:",[0,32],"}\n.",[1],"_ye{background-image:url(https://p0.meituan.net/travelcube/08e92d1a18ea6c82cf6e6270f51bf84026511.png)}\n.",[1],"_kd{background-size:100% 100%}\n.",[1],"_E{font-weight:400}\n.",[1],"_bb{opacity:.6}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_J{font-size:",[0,20],"}\n.",[1],"_ab{color:#9b2600}\n.",[1],"_va{line-height:",[0,22],"}\n.",[1],"_ze{padding:0 ",[0,18],"}\n.",[1],"_Ae{width:",[0,3],"}\n.",[1],"_xd{height:",[0,18],"}\n.",[1],"_Be{opacity:.5}\n.",[1],"_Ce{background:#9b2600}\n.",[1],"_De{border-radius:",[0,1.5],"}\n.",[1],"_Ee{margin-left:",[0,-5],"}\n.",[1],"_lc{width:",[0,44],"}\n.",[1],"_td{height:",[0,26],"}\n.",[1],"_Fe{flex-shrink:0}\n.",[1],"_Ge{background:#fff}\n.",[1],"_He{border-radius:",[0,24],"}\n.",[1],"_Ie{height:",[0,233],"}\n.",[1],"_Je{margin:0 ",[0,12],"}\n.",[1],"_Ke{padding:",[0,24]," ",[0,17]," ",[0,20]," ",[0,23],"}\n.",[1],"_dd{flex-direction:column}\n.",[1],"_Le{align-items:flex-start}\n.",[1],"_T{position:relative}\n.",[1],"_ta{font-size:",[0,22],"}\n.",[1],"_C{color:#222}\n.",[1],"_Me{letter-spacing:",[0,-.18],"}\n.",[1],"_D{line-height:",[0,24],"}\n.",[1],"_Ne{margin-left:",[0,11],"}\n.",[1],"_Oe{width:",[0,24],"}\n.",[1],"_Pe{height:",[0,24],"}\n.",[1],"_Qe{background-image:url(https://p0.meituan.net/ingee/c0a944ef572e7e4e4446ebd07dc19c841300.png)}\n.",[1],"_Re{background-image:linear-gradient(133deg,#fff6f2,#ffe9e0)}\n.",[1],"_Se{padding:",[0,5],"}\n.",[1],"_Te{border-radius:",[0,18],"}\n.",[1],"_Ue{margin-top:",[0,18],"}\n.",[1],"_Ve{border:",[0,1]," solid #fed9ca}\n.",[1],"_We{height:",[0,90],"}\n.",[1],"_Xe{line-height:",[0,90],"}\n.",[1],"_Ye{align-items:baseline}\n.",[1],"_Ze{color:#ff3357}\n.",[1],"_M{font-weight:700}\n.",[1],"_wb{font-family:MEITUANTYPE-BOLD}\n.",[1],"_af{padding:0 ",[0,22],"}\n.",[1],"_bf{font-size:",[0,38],"}\n.",[1],"_cf{font-size:",[0,64],"}\n.",[1],"_Wd{letter-spacing:0}\n.",[1],"_na{font-weight:500}\n.",[1],"_oa{font-family:PingFangSC-Medium}\n.",[1],"_Vd{font-size:",[0,18],"}\n.",[1],"_S{justify-content:center}\n.",[1],"_df{background-image:linear-gradient(111deg,rgba(255,115,66,.85),rgba(255,86,144,.85))}\n.",[1],"_ef{padding:0 ",[0,8],"}\n.",[1],"_ff{height:",[0,28],"}\n.",[1],"_gf{margin-right:",[0,8],"}\n.",[1],"_Ca{color:#fff}\n.",[1],"_Zc{border-radius:",[0,4],"}\n.",[1],"_hf{background:#fbe7ed}\n.",[1],"_if{border:",[0,.8]," solid #ffb8c4}\n.",[1],"_jf{color:rgba(255,51,87,.8)}\n.",[1],"_kf{background-size:100% 100%;background:rgba(255,245,240,.75)}\n.",[1],"_s{position:absolute}\n.",[1],"_lf{top:",[0,154],"}\n.",[1],"_mf{right:",[0,17],"}\n.",[1],"_nf{width:",[0,178],"}\n.",[1],"_y{text-align:center}\n.",[1],"_of{word-break:keep-all}\n.",[1],"_r{height:",[0,60],"}\n.",[1],"_pf{top:",[0,86],"}\n.",[1],"_Ba{font-weight:600}\n.",[1],"_Jb{font-family:PingFangSC-Semibold}\n.",[1],"_B{font-size:",[0,24],"}\n.",[1],"_qf{height:",[0,138],"}\n.",[1],"_rf{background:hsla(0,0%,100%,.45)}\n.",[1],"_sf{border:",[0,1]," solid rgba(255,184,196,.45)}\n.",[1],"_tf{margin:",[0,12]," ",[0,8]," 0 ",[0,12],"}\n.",[1],"_Da{opacity:.9}\n.",[1],"_uf{color:#000}\n.",[1],"_vf{margin-top:",[0,25.6],"}\n.",[1],"_wf{margin-left:",[0,23],"}\n.",[1],"_zd{flex:1}\n.",[1],"_xf{padding-left:",[0,23],"}\n.",[1],"_od{margin-top:",[0,12],"}\n.",[1],"_je{opacity:.8}\n.",[1],"_yf{font-family:MEITUANDIGITALTYPE-MEDIUM}\n.",[1],"_pa{font-size:",[0,28],"}\n.",[1],"_zf{font-size:",[0,44],"}\n.",[1],"_fe{height:",[0,25],"}\n.",[1],"_Af{line-height:",[0,25],"}\n.",[1],"_Bf{margin-top:",[0,8],"}\n.",[1],"_Cf{align-self:center}\n.",[1],"_Df{margin-left:",[0,14],"}\n.",[1],"_Ld{top:",[0,24],"}\n.",[1],"_Ef{right:",[0,24],"}\n.",[1],"_Ff{background:rgba(255,245,240,.75)}\n.",[1],"_Gf{height:",[0,84],"}\n.",[1],"_Hf{justify-content:space-evenly}\n.",[1],"_If{color:rgba(155,38,0,.5)}\n.",[1],"_Jf{padding:0 ",[0,35],"}\n.",[1],"_Kf{display:block}\n.",[1],"_Lf{width:0}\n.",[1],"_Mf{height:0}\n.",[1],"_Nf{margin:",[0,4]," ",[0,8]," 0}\n.",[1],"_Of{border-style:solid}\n.",[1],"_Pf{border-width:",[0,6]," 0 ",[0,6]," ",[0,8],"}\n.",[1],"_Qf{border-color:transparent transparent transparent #9b2700}\n.",[1],"_Rf{opacity:.2}\n.",[1],"_Sf{color:rgba(155,38,0,.6)}\n.",[1],"divide-card-more{height:",[0,558],"}\n.",[1],"s-no{background-image:url(https://p0.meituan.net/ingee/1318c9f45bbc756293d7e1d89916e2942785.png)}\n.",[1],"s-yes{background-image:url(https://p0.meituan.net/ingee/c30185a487f764e976fd452ddd5a42a76745.png)}\n.",[1],"divide-btn-yes{background-image:url(https://p0.meituan.net/ingee/52b2ecc180045fd4c8d944a0ac54cc9637623.png)}\n.",[1],"divide-btn-no{background-image:url(https://p0.meituan.net/ingee/3d2c6d4b90528134604b1ae4e80f951116591.png);font-size:",[0,18],"}\n.",[1],"-O+.",[1],"-O{margin-left:",[0,8],"}\n",],undefined,{path:"./fup-cashback/com-divide-card/index.wxss"});
}$gwx87_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_2 || [];
function gz$gwx87_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'2'])
Z([3,'onClose'])
Z(z[2])
Z([3,'_ak _kd _bk _ck _dk'])
Z([3,'_Ue _E _A _B _Yi _Wd _y _ra _ek'])
Z([a,[[7],[3,'desc']]])
Z([3,'_fk _gk _hk _ik _kd'])
Z([3,'_lh _E _A _J _Yi _y _Xb _ek'])
Z([a,[[7],[3,'failTip']]])
Z([3,'onConfirm'])
Z([3,'_jh _Db _Sh _dj _kd _na _oa _i _Ca _y _c _R _S _se'])
Z([a,[[7],[3,'btnName']]])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_2=true;
var x=['./fup-cashback/com-divide-fail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_2_1()
var lWC=_v()
_(r,lWC)
if(_oz(z,0,e,s,gg)){lWC.wxVkey=1
var aXC=_mz(z,'com-divide-basemodal',['bgType',1,'bind:clickbg',1,'bind:close',2],[],e,s,gg)
var tYC=_n('view')
_rz(z,tYC,'class',4,e,s,gg)
_(aXC,tYC)
var eZC=_n('view')
_rz(z,eZC,'class',5,e,s,gg)
var b1C=_oz(z,6,e,s,gg)
_(eZC,b1C)
_(aXC,eZC)
var o2C=_n('view')
_rz(z,o2C,'class',7,e,s,gg)
_(aXC,o2C)
var x3C=_n('view')
_rz(z,x3C,'class',8,e,s,gg)
var o4C=_oz(z,9,e,s,gg)
_(x3C,o4C)
_(aXC,x3C)
var f5C=_mz(z,'view',['catchtap',10,'class',1],[],e,s,gg)
var c6C=_oz(z,12,e,s,gg)
_(f5C,c6C)
_(aXC,f5C)
_(lWC,aXC)
}
lWC.wxXCkey=1
lWC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-fail/index.wxml'] = [$gwx87_XC_2, './fup-cashback/com-divide-fail/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-fail/index.wxml'] = $gwx87_XC_2( './fup-cashback/com-divide-fail/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-divide-fail/index.wxss'] = setCssToHead([".",[1],"_ak{background-image:url(https://p0.meituan.net/ingee/76bd97720ccf0bc51531522c543fc12a23456.png)}\n.",[1],"_kd{background-size:100% 100%}\n.",[1],"_bk{margin-top:",[0,40],"}\n.",[1],"_ck{height:",[0,36.4],"}\n.",[1],"_dk{width:",[0,280],"}\n.",[1],"_Ue{margin-top:",[0,18],"}\n.",[1],"_E{font-weight:400}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_B{font-size:",[0,24],"}\n.",[1],"_Yi{color:rgba(159,46,10,.6)}\n.",[1],"_Wd{letter-spacing:0}\n.",[1],"_y{text-align:center}\n.",[1],"_ra{line-height:",[0,28],"}\n.",[1],"_ek{width:",[0,504],"}\n.",[1],"_fk{margin-top:",[0,97],"}\n.",[1],"_gk{width:",[0,295],"}\n.",[1],"_hk{height:",[0,231],"}\n.",[1],"_ik{background-image:url(https://p0.meituan.net/ingee/9c454cb6da52f19f08e24814e41ae9fb142610.png)}\n.",[1],"_lh{margin-top:",[0,16],"}\n.",[1],"_J{font-size:",[0,20],"}\n.",[1],"_Xb{line-height:",[0,33],"}\n.",[1],"_jh{margin-top:",[0,48],"}\n.",[1],"_Db{width:",[0,400],"}\n.",[1],"_Sh{height:",[0,96],"}\n.",[1],"_dj{background-image:url(https://p0.meituan.net/ingee/351bc2dae372d6a77965578c224feac979185.png)}\n.",[1],"_na{font-weight:500}\n.",[1],"_oa{font-family:PingFangSC-Medium}\n.",[1],"_i{font-size:",[0,32],"}\n.",[1],"_Ca{color:#fff}\n.",[1],"_c{display:flex}\n.",[1],"_R{align-items:center}\n.",[1],"_S{justify-content:center}\n.",[1],"_se{margin-bottom:",[0,60],"}\n",],undefined,{path:"./fup-cashback/com-divide-fail/index.wxss"});
}$gwx87_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_3 || [];
function gz$gwx87_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'onClose'])
Z(z[1])
Z([3,'_Gi _kd _Hi _Ii _ng'])
Z([3,'_Ue _E _bb _A _B _ab _Wd _y _Ji'])
Z([3,'瓜分美团币 稳赚不赔'])
Z([3,'_Ki _Li _jh _kd'])
Z([a,[3,'background-image: url('],[[7],[3,'middleImg']],[3,');']])
Z([[7],[3,'showAd']])
Z([3,'_c _Mi _y _A _J _ab'])
Z([3,'_Ni _Oi'])
Z([3,'投入美团币'])
Z([3,'_zd'])
Z([a,[3,'明日'],[[6],[[7],[3,'basicInfo']],[3,'visitDuration']]])
Z([3,'_Pi'])
Z([a,z[13][1],[[6],[[7],[3,'basicInfo']],[3,'divideUpTime']],[3,'后自动发奖']])
Z([3,'_kh _E _A _J _Sf _Wd _y _Ji'])
Z([a,[[2,'||'],[[7],[3,'tip']],[[7],[3,'defaultTip']]]])
Z([3,'onConfirm'])
Z([[2,'?:'],[[7],[3,'subscribed']],[1,'divjoin-btn mgb-60'],[1,'divjoin-btn mgb-32']])
Z([a,[[7],[3,'btnName']]])
Z([[2,'!'],[[7],[3,'subscribed']]])
Z([3,'_c _R _E _A _ta _Qi _va _Ri'])
Z([3,'onCheckChange'])
Z([a,[3,'divjoin-sub-'],[[2,'?:'],[[7],[3,'curSubscribe']],[1,'yes'],[1,'no']]])
Z([3,'提醒来瓜分美团币'])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_3=true;
var x=['./fup-cashback/com-divide-join/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_3_1()
var o8C=_v()
_(r,o8C)
if(_oz(z,0,e,s,gg)){o8C.wxVkey=1
var c9C=_mz(z,'com-divide-basemodal',['bind:clickbg',1,'bind:close',1],[],e,s,gg)
var lAD=_n('view')
_rz(z,lAD,'class',3,e,s,gg)
_(c9C,lAD)
var aBD=_n('view')
_rz(z,aBD,'class',4,e,s,gg)
var tCD=_oz(z,5,e,s,gg)
_(aBD,tCD)
_(c9C,aBD)
var eDD=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var bED=_v()
_(eDD,bED)
if(_oz(z,8,e,s,gg)){bED.wxVkey=1
var oFD=_n('view')
_rz(z,oFD,'class',9,e,s,gg)
var xGD=_n('text')
_rz(z,xGD,'class',10,e,s,gg)
var oHD=_oz(z,11,e,s,gg)
_(xGD,oHD)
_(oFD,xGD)
var fID=_n('text')
_rz(z,fID,'class',12,e,s,gg)
var cJD=_oz(z,13,e,s,gg)
_(fID,cJD)
_(oFD,fID)
var hKD=_n('text')
_rz(z,hKD,'class',14,e,s,gg)
var oLD=_oz(z,15,e,s,gg)
_(hKD,oLD)
_(oFD,hKD)
_(bED,oFD)
}
bED.wxXCkey=1
_(c9C,eDD)
var cMD=_n('view')
_rz(z,cMD,'class',16,e,s,gg)
var oND=_oz(z,17,e,s,gg)
_(cMD,oND)
_(c9C,cMD)
var lOD=_mz(z,'view',['catchtap',18,'class',1],[],e,s,gg)
var aPD=_oz(z,20,e,s,gg)
_(lOD,aPD)
_(c9C,lOD)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,21,e,s,gg)){o0C.wxVkey=1
var tQD=_n('view')
_rz(z,tQD,'class',22,e,s,gg)
var eRD=_mz(z,'view',['catchtap',23,'class',1],[],e,s,gg)
_(tQD,eRD)
var bSD=_n('text')
var oTD=_oz(z,25,e,s,gg)
_(bSD,oTD)
_(tQD,bSD)
_(o0C,tQD)
}
o0C.wxXCkey=1
_(o8C,c9C)
}
o8C.wxXCkey=1
o8C.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-join/index.wxml'] = [$gwx87_XC_3, './fup-cashback/com-divide-join/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-join/index.wxml'] = $gwx87_XC_3( './fup-cashback/com-divide-join/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-divide-join/index.wxss'] = setCssToHead([".",[1],"_Gi{background-image:url(https://p1.meituan.net/travelcube/f721a60848ef2a1ed5848a77ad496ece22548.png)}\n.",[1],"_kd{background-size:100% 100%}\n.",[1],"_Hi{width:",[0,235],"}\n.",[1],"_Ii{height:",[0,36.5],"}\n.",[1],"_ng{margin-top:",[0,50],"}\n.",[1],"_Ue{margin-top:",[0,18],"}\n.",[1],"_E{font-weight:400}\n.",[1],"_bb{opacity:.6}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_B{font-size:",[0,24],"}\n.",[1],"_ab{color:#9b2600}\n.",[1],"_Wd{letter-spacing:0}\n.",[1],"_y{text-align:center}\n.",[1],"_Ji{line-height:",[0,20],"}\n.",[1],"_Ki{height:",[0,137],"}\n.",[1],"_Li{width:",[0,584],"}\n.",[1],"_jh{margin-top:",[0,48],"}\n.",[1],"_c{display:flex}\n.",[1],"_Mi{margin-top:",[0,76],"}\n.",[1],"_J{font-size:",[0,20],"}\n.",[1],"_Ni{width:26.7%}\n.",[1],"_Oi{color:#fff5e4}\n.",[1],"_zd{flex:1}\n.",[1],"_Pi{width:38.1%}\n.",[1],"_kh{margin-top:",[0,32],"}\n.",[1],"_Sf{color:rgba(155,38,0,.6)}\n.",[1],"_R{align-items:center}\n.",[1],"_ta{font-size:",[0,22],"}\n.",[1],"_Qi{color:rgba(0,0,0,.3)}\n.",[1],"_va{line-height:",[0,22],"}\n.",[1],"_Ri{margin-bottom:",[0,30],"}\n.",[1],"divjoin-btn{align-items:center;background-image:url(https://p0.meituan.net/ingee/351bc2dae372d6a77965578c224feac979185.png);background-size:100% 100%;color:#fff;display:flex;font-family:PingFangSC-Medium;font-size:",[0,32],";font-weight:500;height:",[0,96],";justify-content:center;margin-top:",[0,48],";text-align:center;width:",[0,400],"}\n.",[1],"mgb-32{margin-bottom:",[0,32],"}\n.",[1],"mgb-60{margin-bottom:",[0,60],"}\n.",[1],"divjoin-sub-yes{background-image:url(https://p0.meituan.net/ingee/bf29b02de976f724bc8a478fd32f8d8c1152.png)}\n.",[1],"divjoin-sub-no,.",[1],"divjoin-sub-yes{background-size:100% 100%;height:",[0,20],";margin-right:",[0,12],";width:",[0,20],"}\n.",[1],"divjoin-sub-no{background-image:url(https://p0.meituan.net/ingee/b6c5f2ab7c0663a4ef727deb0c9cdd6c1091.png)}\n",],undefined,{path:"./fup-cashback/com-divide-join/index.wxss"});
}$gwx87_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_4 || [];
function gz$gwx87_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'onClose'])
Z(z[1])
Z([3,'_Ui _Rd _ld _Vi _Ii _Wi'])
Z([3,'_Xi _E _A _B _Yi _Wd _y _Ji'])
Z([3,'你有两种方式获取美团币'])
Z([3,'_Zi _Li _aj _bj _kd _E _A _J _ab _Ph _nd _c _dd _cj _X'])
Z([a,[3,'1、在美团内任意场景下单（消费金额'],[1,'\x3e'],[3,'1元）符合规则的用户即可获得返利金币，在笔笔返页面点击领取']])
Z([3,'2、在笔笔返页面内完成任意任务获得奖励'])
Z(z[1])
Z([3,'_ng _Db _Sh _dj _kd _na _oa _i _Ca _y _c _R _S _ej'])
Z([3,'知道了'])
Z(z[1])
Z([3,'_E _A _pa _Sf _y _fj'])
Z([3,'放弃'])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_4=true;
var x=['./fup-cashback/com-divide-joinfail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_4_1()
var oVD=_v()
_(r,oVD)
if(_oz(z,0,e,s,gg)){oVD.wxVkey=1
var fWD=_mz(z,'com-divide-basemodal',['bind:clickbg',1,'bind:close',1],[],e,s,gg)
var cXD=_n('view')
_rz(z,cXD,'class',3,e,s,gg)
_(fWD,cXD)
var hYD=_n('view')
_rz(z,hYD,'class',4,e,s,gg)
var oZD=_oz(z,5,e,s,gg)
_(hYD,oZD)
_(fWD,hYD)
var c1D=_n('view')
_rz(z,c1D,'class',6,e,s,gg)
var o2D=_n('view')
var l3D=_oz(z,7,e,s,gg)
_(o2D,l3D)
_(c1D,o2D)
var a4D=_n('view')
var t5D=_oz(z,8,e,s,gg)
_(a4D,t5D)
_(c1D,a4D)
_(fWD,c1D)
var e6D=_mz(z,'view',['catchtap',9,'class',1],[],e,s,gg)
var b7D=_oz(z,11,e,s,gg)
_(e6D,b7D)
_(fWD,e6D)
var o8D=_mz(z,'view',['catchtap',12,'class',1],[],e,s,gg)
var x9D=_oz(z,14,e,s,gg)
_(o8D,x9D)
_(fWD,o8D)
_(oVD,fWD)
}
oVD.wxXCkey=1
oVD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-joinfail/index.wxml'] = [$gwx87_XC_4, './fup-cashback/com-divide-joinfail/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-joinfail/index.wxml'] = $gwx87_XC_4( './fup-cashback/com-divide-joinfail/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-divide-joinfail/index.wxss'] = setCssToHead([".",[1],"_Ui{background-image:url(https://p0.meituan.net/travelcube/c57fa8d72642ac1ccc41b899809d56a332497.png)}\n.",[1],"_Rd{background-size:cover}\n.",[1],"_ld{background-repeat:no-repeat}\n.",[1],"_Vi{margin-top:",[0,58],"}\n.",[1],"_Ii{height:",[0,36.5],"}\n.",[1],"_Wi{width:",[0,355.5],"}\n.",[1],"_Xi{margin-top:",[0,15],"}\n.",[1],"_E{font-weight:400}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_B{font-size:",[0,24],"}\n.",[1],"_Yi{color:rgba(159,46,10,.6)}\n.",[1],"_Wd{letter-spacing:0}\n.",[1],"_y{text-align:center}\n.",[1],"_Ji{line-height:",[0,20],"}\n.",[1],"_Zi{margin-top:",[0,38],"}\n.",[1],"_Li{width:",[0,584],"}\n.",[1],"_aj{height:",[0,153],"}\n.",[1],"_bj{background-image:url(https://p0.meituan.net/ingee/646a27549cfb7157c795296b110bda7c225679.png)}\n.",[1],"_kd{background-size:100% 100%}\n.",[1],"_J{font-size:",[0,20],"}\n.",[1],"_ab{color:#9b2600}\n.",[1],"_Ph{text-align:justify}\n.",[1],"_nd{line-height:",[0,32],"}\n.",[1],"_c{display:flex}\n.",[1],"_dd{flex-direction:column}\n.",[1],"_cj{padding:",[0,29]," ",[0,24],"}\n.",[1],"_X{box-sizing:border-box}\n.",[1],"_ng{margin-top:",[0,50],"}\n.",[1],"_Db{width:",[0,400],"}\n.",[1],"_Sh{height:",[0,96],"}\n.",[1],"_dj{background-image:url(https://p0.meituan.net/ingee/351bc2dae372d6a77965578c224feac979185.png)}\n.",[1],"_na{font-weight:500}\n.",[1],"_oa{font-family:PingFangSC-Medium}\n.",[1],"_i{font-size:",[0,32],"}\n.",[1],"_Ca{color:#fff}\n.",[1],"_R{align-items:center}\n.",[1],"_S{justify-content:center}\n.",[1],"_ej{margin-bottom:",[0,32],"}\n.",[1],"_pa{font-size:",[0,28],"}\n.",[1],"_Sf{color:rgba(155,38,0,.6)}\n.",[1],"_fj{padding-bottom:",[0,30],"}\n",],undefined,{path:"./fup-cashback/com-divide-joinfail/index.wxss"});
}$gwx87_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_5 || [];
function gz$gwx87_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'visible']],[[2,'==='],[[7],[3,'type']],[1,1]]],[[2,'>'],[[6],[[7],[3,'showAds']],[3,'length']],[1,1]]])
Z([3,'2'])
Z([3,'onClose'])
Z(z[2])
Z([3,'_gj _kd _hj _Ii _ng'])
Z([[7],[3,'isFinish']])
Z([3,'_Ue _E _bb _A _B _ab _Wd _y _Ji'])
Z([a,[[2,'||'],[[7],[3,'popText']],[[7],[3,'defaultPopText']]]])
Z(z[6])
Z([a,[[7],[3,'finishText']]])
Z([3,'_jh'])
Z([[7],[3,'showAds']])
Z([3,'id'])
Z([3,'_Li _ij _fi _Te _c _Q _R _X _jj -Z'])
Z([3,'_c _dd _zd'])
Z([3,'_Ba _Jb _pa _Wd _kj _Nh _Sa'])
Z([a,[[6],[[7],[3,'item']],[3,'mainTitle']]])
Z([3,'_E _A _J _ab _Wd'])
Z([a,[[6],[[7],[3,'item']],[3,'secondTitle']]])
Z([3,'onConfirm'])
Z([3,'_lj _kd _mj _r _c _R _S _Fe _Ba _Jb _Jc _Ca _y'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([a,[3,'奖金x'],[[6],[[7],[3,'item']],[3,'notifyNumber']]])
Z([3,'_X _nj _oj _E _bb _A _J _ab _Wd _y _nd _pj'])
Z([a,[[7],[3,'bottomText']]])
Z([[2,'&&'],[[7],[3,'visible']],[[2,'||'],[[2,'==='],[[7],[3,'type']],[1,0]],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,1]],[[2,'==='],[[6],[[7],[3,'showAds']],[3,'length']],[1,1]]]]])
Z([3,'_k _l _Ab _n _qj _j'])
Z([a,[3,'_xa _T _ga _bh _rj _sj _kd _c _dd _R _X divtask-box-'],[[7],[3,'type']]])
Z(z[2])
Z([a,[3,'_Si _kd _Md _Nd _s _u divtask-close-'],z[27][2]])
Z([[2,'==='],[[7],[3,'type']],[1,0]])
Z([3,'divtask-title-0'])
Z([[2,'==='],[[7],[3,'type']],[1,1]])
Z([3,'divtask-title-1'])
Z(z[32])
Z([3,'_s _tj _r _uj _fa _Gb _B _y _c _R _S _xj _Nh _Sa'])
Z([a,[3,'报名成功 明日'],[[6],[[7],[3,'basicInfo']],[3,'visitDuration']],[3,'回访得瓜分资格']])
Z(z[32])
Z([3,'_vj _Nd _Ya _wj _Ca _Wd _E _xj _Nh _Sa'])
Z([a,[[6],[[7],[3,'showAd']],[3,'mainTitle']]])
Z(z[38])
Z([a,[[6],[[7],[3,'showAd']],[3,'title']]])
Z(z[32])
Z([3,'_od _yj _M _wb _zj'])
Z([3,'_oa _xj _Nh _Sa'])
Z([3,'x'])
Z([3,'_xj _Nh _Sa'])
Z([a,[[6],[[7],[3,'showAd']],[3,'notifyNumber']]])
Z(z[43])
Z([3,'_Jb _i _Ba _xj _Nh _Sa'])
Z([3,'可赚'])
Z(z[46])
Z([a,[[6],[[7],[3,'showAd']],[3,'rewardValue']]])
Z(z[49])
Z([3,'美团币'])
Z(z[19])
Z([a,[3,'_Aj _kd _Bj _Sh _na _oa _i _Cj _c _R _S _ej divtask-btn-'],z[27][2]])
Z([[6],[[7],[3,'showAd']],[3,'id']])
Z([a,[[6],[[7],[3,'showAd']],[3,'buttonText']]])
Z(z[30])
Z([3,'onClickAbandon'])
Z([3,'_E _Dj _A _pa _y _xj _Nh _Sa'])
Z([3,'放弃'])
Z([3,'_E _Dj _A _J _y _nd _Ej _xj _Nh _Sa'])
Z([a,z[24][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_5=true;
var x=['./fup-cashback/com-divide-jointask/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_5_1()
var fAE=_v()
_(r,fAE)
if(_oz(z,0,e,s,gg)){fAE.wxVkey=1
var hCE=_mz(z,'com-divide-basemodal',['bgType',1,'bind:clickbg',1,'bind:close',2],[],e,s,gg)
var cEE=_n('view')
_rz(z,cEE,'class',4,e,s,gg)
_(hCE,cEE)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,5,e,s,gg)){oDE.wxVkey=1
var oFE=_n('view')
_rz(z,oFE,'class',6,e,s,gg)
var lGE=_oz(z,7,e,s,gg)
_(oFE,lGE)
_(oDE,oFE)
}
else{oDE.wxVkey=2
var aHE=_n('view')
_rz(z,aHE,'class',8,e,s,gg)
var tIE=_oz(z,9,e,s,gg)
_(aHE,tIE)
_(oDE,aHE)
}
var eJE=_n('view')
_rz(z,eJE,'class',10,e,s,gg)
var bKE=_v()
_(eJE,bKE)
var oLE=function(oNE,xME,fOE,gg){
var hQE=_n('view')
_rz(z,hQE,'class',13,oNE,xME,gg)
var oRE=_n('view')
_rz(z,oRE,'class',14,oNE,xME,gg)
var cSE=_n('view')
_rz(z,cSE,'class',15,oNE,xME,gg)
var oTE=_oz(z,16,oNE,xME,gg)
_(cSE,oTE)
_(oRE,cSE)
var lUE=_n('view')
_rz(z,lUE,'class',17,oNE,xME,gg)
var aVE=_oz(z,18,oNE,xME,gg)
_(lUE,aVE)
_(oRE,lUE)
_(hQE,oRE)
var tWE=_mz(z,'view',['catchtap',19,'class',1,'data-taskid',2],[],oNE,xME,gg)
var eXE=_oz(z,22,oNE,xME,gg)
_(tWE,eXE)
_(hQE,tWE)
_(fOE,hQE)
return fOE
}
bKE.wxXCkey=2
_2z(z,11,oLE,e,s,gg,bKE,'item','index','id')
_(hCE,eJE)
var bYE=_n('view')
_rz(z,bYE,'class',23,e,s,gg)
var oZE=_oz(z,24,e,s,gg)
_(bYE,oZE)
_(hCE,bYE)
oDE.wxXCkey=1
_(fAE,hCE)
}
var cBE=_v()
_(r,cBE)
if(_oz(z,25,e,s,gg)){cBE.wxVkey=1
var x1E=_n('view')
_rz(z,x1E,'class',26,e,s,gg)
var o2E=_n('view')
_rz(z,o2E,'class',27,e,s,gg)
var l9E=_mz(z,'view',['catchtap',28,'class',1],[],e,s,gg)
_(o2E,l9E)
var f3E=_v()
_(o2E,f3E)
if(_oz(z,30,e,s,gg)){f3E.wxVkey=1
var a0E=_n('view')
_rz(z,a0E,'class',31,e,s,gg)
_(f3E,a0E)
}
var c4E=_v()
_(o2E,c4E)
if(_oz(z,32,e,s,gg)){c4E.wxVkey=1
var tAF=_n('view')
_rz(z,tAF,'class',33,e,s,gg)
_(c4E,tAF)
}
var h5E=_v()
_(o2E,h5E)
if(_oz(z,34,e,s,gg)){h5E.wxVkey=1
var eBF=_n('view')
_rz(z,eBF,'class',35,e,s,gg)
var bCF=_oz(z,36,e,s,gg)
_(eBF,bCF)
_(h5E,eBF)
}
var o6E=_v()
_(o2E,o6E)
if(_oz(z,37,e,s,gg)){o6E.wxVkey=1
var oDF=_n('view')
_rz(z,oDF,'class',38,e,s,gg)
var xEF=_oz(z,39,e,s,gg)
_(oDF,xEF)
_(o6E,oDF)
}
else{o6E.wxVkey=2
var oFF=_n('view')
_rz(z,oFF,'class',40,e,s,gg)
var fGF=_oz(z,41,e,s,gg)
_(oFF,fGF)
_(o6E,oFF)
}
var c7E=_v()
_(o2E,c7E)
if(_oz(z,42,e,s,gg)){c7E.wxVkey=1
var cHF=_n('view')
_rz(z,cHF,'class',43,e,s,gg)
var hIF=_n('text')
_rz(z,hIF,'class',44,e,s,gg)
var oJF=_oz(z,45,e,s,gg)
_(hIF,oJF)
_(cHF,hIF)
var cKF=_n('text')
_rz(z,cKF,'class',46,e,s,gg)
var oLF=_oz(z,47,e,s,gg)
_(cKF,oLF)
_(cHF,cKF)
_(c7E,cHF)
}
else{c7E.wxVkey=2
var lMF=_n('view')
_rz(z,lMF,'class',48,e,s,gg)
var aNF=_n('text')
_rz(z,aNF,'class',49,e,s,gg)
var tOF=_oz(z,50,e,s,gg)
_(aNF,tOF)
_(lMF,aNF)
var ePF=_n('text')
_rz(z,ePF,'class',51,e,s,gg)
var bQF=_oz(z,52,e,s,gg)
_(ePF,bQF)
_(lMF,ePF)
var oRF=_n('text')
_rz(z,oRF,'class',53,e,s,gg)
var xSF=_oz(z,54,e,s,gg)
_(oRF,xSF)
_(lMF,oRF)
_(c7E,lMF)
}
var oTF=_mz(z,'view',['catchtap',55,'class',1,'data-taskid',2],[],e,s,gg)
var fUF=_oz(z,58,e,s,gg)
_(oTF,fUF)
_(o2E,oTF)
var o8E=_v()
_(o2E,o8E)
if(_oz(z,59,e,s,gg)){o8E.wxVkey=1
var cVF=_mz(z,'view',['catchtap',60,'class',1],[],e,s,gg)
var hWF=_oz(z,62,e,s,gg)
_(cVF,hWF)
_(o8E,cVF)
}
else{o8E.wxVkey=2
var oXF=_n('view')
_rz(z,oXF,'class',63,e,s,gg)
var cYF=_oz(z,64,e,s,gg)
_(oXF,cYF)
_(o8E,oXF)
}
f3E.wxXCkey=1
c4E.wxXCkey=1
h5E.wxXCkey=1
o6E.wxXCkey=1
c7E.wxXCkey=1
o8E.wxXCkey=1
_(x1E,o2E)
_(cBE,x1E)
}
fAE.wxXCkey=1
fAE.wxXCkey=3
cBE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-jointask/index.wxml'] = [$gwx87_XC_5, './fup-cashback/com-divide-jointask/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-jointask/index.wxml'] = $gwx87_XC_5( './fup-cashback/com-divide-jointask/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-divide-jointask/index.wxss'] = setCssToHead([".",[1],"_gj{background-image:url(https://p0.meituan.net/ingee/d11b0b984d0127187e3f434e3728703f45784.png)}\n.",[1],"_kd{background-size:100% 100%}\n.",[1],"_hj{width:",[0,406],"}\n.",[1],"_Ii{height:",[0,36.5],"}\n.",[1],"_ng{margin-top:",[0,50],"}\n.",[1],"_Ue{margin-top:",[0,18],"}\n.",[1],"_E{font-weight:400}\n.",[1],"_bb{opacity:.6}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_B{font-size:",[0,24],"}\n.",[1],"_ab{color:#9b2600}\n.",[1],"_Wd{letter-spacing:0}\n.",[1],"_y{text-align:center}\n.",[1],"_Ji{line-height:",[0,20],"}\n.",[1],"_jh{margin-top:",[0,48],"}\n.",[1],"_Li{width:",[0,584],"}\n.",[1],"_ij{height:",[0,140],"}\n.",[1],"_fi{background-color:#fff}\n.",[1],"_Te{border-radius:",[0,18],"}\n.",[1],"_c{display:flex}\n.",[1],"_Q{flex-direction:row}\n.",[1],"_R{align-items:center}\n.",[1],"_X{box-sizing:border-box}\n.",[1],"_jj{padding:0 ",[0,40],"}\n.",[1],"_dd{flex-direction:column}\n.",[1],"_zd{flex:1}\n.",[1],"_Ba{font-weight:600}\n.",[1],"_Jb{font-family:PingFangSC-Semibold}\n.",[1],"_pa{font-size:",[0,28],"}\n.",[1],"_kj{background-image:linear-gradient(111deg,#ff5344,#ff3974)}\n.",[1],"_Nh{color:transparent}\n.",[1],"_Sa{-webkit-background-clip:text}\n.",[1],"_J{font-size:",[0,20],"}\n.",[1],"_lj{background-image:url(https://p0.meituan.net/ingee/4b8460f121e0607ba6223619f6e4931238885.png)}\n.",[1],"_mj{width:",[0,155],"}\n.",[1],"_r{height:",[0,60],"}\n.",[1],"_S{justify-content:center}\n.",[1],"_Fe{flex-shrink:0}\n.",[1],"_Jc{font-size:",[0,26],"}\n.",[1],"_Ca{color:#fff}\n.",[1],"_nj{padding-top:",[0,32],"}\n.",[1],"_oj{padding-bottom:",[0,56],"}\n.",[1],"_nd{line-height:",[0,32],"}\n.",[1],"_pj{width:",[0,508],"}\n.",[1],"_k{position:fixed}\n.",[1],"_l{top:0}\n.",[1],"_Ab{bottom:0}\n.",[1],"_n{width:100%}\n.",[1],"_qj{background:rgba(0,0,0,.75)}\n.",[1],"_j{z-index:10}\n.",[1],"_xa{margin:0 auto}\n.",[1],"_T{position:relative}\n.",[1],"_ga{top:50%}\n.",[1],"_bh{transform:translateY(-50%)}\n.",[1],"_rj{width:",[0,550],"}\n.",[1],"_sj{height:",[0,702],"}\n.",[1],"_Si{background-image:url(https://p0.meituan.net/ingee/12748429fa5ccb01bef4d9baa3e376fe4810.png)}\n.",[1],"_Md{width:",[0,56],"}\n.",[1],"_Nd{height:",[0,56],"}\n.",[1],"_s{position:absolute}\n.",[1],"_u{right:0}\n.",[1],"_tj{width:",[0,490],"}\n.",[1],"_uj{top:",[0,-70],"}\n.",[1],"_fa{left:50%}\n.",[1],"_Gb{transform:translateX(-50%)}\n.",[1],"_vj{margin-top:",[0,217],"}\n.",[1],"_Ya{font-family:MEITUANTYPE-REGULAR}\n.",[1],"_wj{font-size:",[0,40],"}\n.",[1],"_xj{background-image:linear-gradient(111deg,#ffe3ad,#fbf6eb,#ffe5b6)}\n.",[1],"_oa{font-family:PingFangSC-Medium}\n.",[1],"_od{margin-top:",[0,12],"}\n.",[1],"_yj{height:",[0,165],"}\n.",[1],"_M{font-weight:700}\n.",[1],"_wb{font-family:MEITUANTYPE-BOLD}\n.",[1],"_zj{font-size:",[0,117.5],"}\n.",[1],"_i{font-size:",[0,32],"}\n.",[1],"_Aj{background-image:url(https://p0.meituan.net/ingee/85a5b3b1d96b4feb64d5e055dd1e21e398150.png)}\n.",[1],"_Bj{width:",[0,432],"}\n.",[1],"_Sh{height:",[0,96],"}\n.",[1],"_na{font-weight:500}\n.",[1],"_Cj{color:rgba(0,0,0,.8)}\n.",[1],"_ej{margin-bottom:",[0,32],"}\n.",[1],"_Dj{opacity:.7}\n.",[1],"_Ej{width:",[0,450],"}\n.",[1],"-Z+.",[1],"-Z{margin-top:",[0,12],"}\n.",[1],"divtask-box-0{background-image:url(https://p0.meituan.net/ingee/1a9be8247cd0a7234017f1ec354cb6b81165842.png);height:",[0,672],"}\n.",[1],"divtask-box-1{background-image:url(https://p0.meituan.net/ingee/eb611f3159ff9f4d700afa80ff033ff61157771.png)}\n.",[1],"divtask-close-0{top:",[0,-170],"}\n.",[1],"divtask-close-1{top:",[0,-200],"}\n.",[1],"divtask-title-0{background-image:url(https://p0.meituan.net/ingee/214ce04dd014e0f84d95ec8dca463af8116247.png);background-repeat:no-repeat;background-size:cover;height:",[0,86],";top:",[0,-105],";width:",[0,468],"}\n.",[1],"divtask-title-0,.",[1],"divtask-title-1{left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"divtask-title-1{background-image:url(https://p0.meituan.net/ingee/3c282e6f8e2d0dceefec158848525e1c123061.png);background-size:100% 100%;height:",[0,85.5],";top:",[0,-135],";width:",[0,526],"}\n.",[1],"divtask-btn-0{margin-top:",[0,30],"}\n.",[1],"divtask-btn-1{margin-top:0}\n",],undefined,{path:"./fup-cashback/com-divide-jointask/index.wxss"});
}$gwx87_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_6 || [];
function gz$gwx87_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'false'])
Z([3,'_k _l _dg _cg _j _X'])
Z([[7],[3,'bgAnimation']])
Z([3,'onClose'])
Z([3,'_s _l _m _dg _cg _p _X _Yk'])
Z([[7],[3,'animation']])
Z([3,'_m _Zk _al _bl _c _dd _R _X _cl _dl _la _s'])
Z([3,'_el _Fe _Hk _fl _T'])
Z([3,'_A _Vd _Ca _E _gl _y'])
Z([3,'今日报名，明日 00:00-15:59 回访可瓜分'])
Z([3,'_Da _hl _il _Ca _jl _rd _M _kl _Ye _c _Q _S'])
Z([a,[[6],[[7],[3,'info']],[3,'awardAmount']]])
Z([3,'_Fe _rl _n _sl'])
Z([3,'_b _tl _c _dd _X'])
Z([1,false])
Z([3,'_oa _pa _ab _na _y'])
Z([3,'奖池及奖励说明'])
Z([3,'_Ue _bb _A _ta _ab _Ph _L _E _ul _vl'])
Z([a,[[6],[[7],[3,'info']],[3,'awardRuleContent']]])
Z(z[4])
Z([3,'_ml _Oe _Pe _s _nl _mk _ol'])
Z([3,'_Fe _pl _dg _c _dd _R _S _ql'])
Z([3,'onClickDetail'])
Z([3,'_wl _fb _qh _oa _Wa _Ca _na _c _R _S'])
Z([a,[[6],[[7],[3,'info']],[3,'signinText']]])
Z([3,'onClickSubscribe'])
Z([3,'_Jj _c _Q _R _xl'])
Z([[7],[3,'subscribe']])
Z([3,'_Jj _zl _Al'])
Z([3,'_yl _X _W _Jj _zl'])
Z([3,'_A _ta _pc _va _E _Df'])
Z([3,'提醒明天来'])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_6=true;
var x=['./fup-cashback/com-divide-layer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_6_1()
var l1F=_v()
_(r,l1F)
if(_oz(z,0,e,s,gg)){l1F.wxVkey=1
var a2F=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var t3F=_mz(z,'view',['animation',3,'bindtap',1,'class',2],[],e,s,gg)
_(a2F,t3F)
var e4F=_mz(z,'view',['animation',6,'class',1],[],e,s,gg)
var b5F=_n('view')
_rz(z,b5F,'class',8,e,s,gg)
var o6F=_n('view')
_rz(z,o6F,'class',9,e,s,gg)
var x7F=_oz(z,10,e,s,gg)
_(o6F,x7F)
_(b5F,o6F)
var o8F=_n('view')
_rz(z,o8F,'class',11,e,s,gg)
var f9F=_n('view')
var c0F=_oz(z,12,e,s,gg)
_(f9F,c0F)
_(o8F,f9F)
_(b5F,o8F)
_(e4F,b5F)
var hAG=_n('view')
_rz(z,hAG,'class',13,e,s,gg)
_(e4F,hAG)
var oBG=_mz(z,'scroll-view',['scrollY',-1,'class',14,'showScrollbar',1],[],e,s,gg)
var cCG=_n('view')
_rz(z,cCG,'class',16,e,s,gg)
var oDG=_oz(z,17,e,s,gg)
_(cCG,oDG)
_(oBG,cCG)
var lEG=_n('view')
_rz(z,lEG,'class',18,e,s,gg)
var aFG=_oz(z,19,e,s,gg)
_(lEG,aFG)
_(oBG,lEG)
_(e4F,oBG)
var tGG=_mz(z,'view',['bindtap',20,'class',1],[],e,s,gg)
_(e4F,tGG)
var eHG=_n('view')
_rz(z,eHG,'class',22,e,s,gg)
var bIG=_mz(z,'view',['bindtap',23,'class',1],[],e,s,gg)
var oJG=_oz(z,25,e,s,gg)
_(bIG,oJG)
_(eHG,bIG)
var xKG=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
var oLG=_v()
_(xKG,oLG)
if(_oz(z,28,e,s,gg)){oLG.wxVkey=1
var fMG=_n('view')
_rz(z,fMG,'class',29,e,s,gg)
_(oLG,fMG)
}
else{oLG.wxVkey=2
var cNG=_n('view')
_rz(z,cNG,'class',30,e,s,gg)
_(oLG,cNG)
}
var hOG=_n('view')
_rz(z,hOG,'class',31,e,s,gg)
var oPG=_oz(z,32,e,s,gg)
_(hOG,oPG)
_(xKG,hOG)
oLG.wxXCkey=1
_(eHG,xKG)
_(e4F,eHG)
_(a2F,e4F)
_(l1F,a2F)
}
l1F.wxXCkey=1
l1F.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-layer/index.wxml'] = [$gwx87_XC_6, './fup-cashback/com-divide-layer/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-layer/index.wxml'] = $gwx87_XC_6( './fup-cashback/com-divide-layer/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-divide-layer/index.wxss'] = setCssToHead([".",[1],"_k{position:fixed}\n.",[1],"_l{top:0}\n.",[1],"_dg{width:100vw}\n.",[1],"_cg{height:100vh}\n.",[1],"_j{z-index:10}\n.",[1],"_X{box-sizing:border-box}\n.",[1],"_s{position:absolute}\n.",[1],"_m{left:0}\n.",[1],"_p{background:rgba(0,0,0,.8)}\n.",[1],"_Yk{opacity:0}\n.",[1],"_Zk{z-index:3}\n.",[1],"_al{height:",[0,1090],"}\n.",[1],"_bl{bottom:",[0,-1090],"}\n.",[1],"_c{display:flex}\n.",[1],"_dd{flex-direction:column}\n.",[1],"_R{align-items:center}\n.",[1],"_cl{background:linear-gradient(180deg,#fefaf1 15%,#fdf4ec)}\n.",[1],"_dl{border-radius:",[0,36]," ",[0,36]," 0 0}\n.",[1],"_la{overflow:hidden}\n.",[1],"_el{background:url(https://p0.meituan.net/travelcube/88dc4b34f531d6c8638eb2a3c9f9b976969290.png);background-size:100% 100%}\n.",[1],"_Fe{flex-shrink:0}\n.",[1],"_Hk{width:",[0,750],"}\n.",[1],"_fl{height:",[0,375],"}\n.",[1],"_T{position:relative}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_Vd{font-size:",[0,18],"}\n.",[1],"_Ca{color:#fff}\n.",[1],"_E{font-weight:400}\n.",[1],"_gl{margin-top:",[0,108],"}\n.",[1],"_y{text-align:center}\n.",[1],"_Da{opacity:.9}\n.",[1],"_hl{font-family:MEITUANDIGITALTYPE-MEDIUM}\n.",[1],"_il{font-size:",[0,65],"}\n.",[1],"_jl{letter-spacing:",[0,6.43],"}\n.",[1],"_rd{line-height:",[0,72],"}\n.",[1],"_M{font-weight:700}\n.",[1],"_kl{margin-top:",[0,70],"}\n.",[1],"_Ye{align-items:baseline}\n.",[1],"_Q{flex-direction:row}\n.",[1],"_S{justify-content:center}\n.",[1],"_ll{font-size:",[0,45],"}\n.",[1],"_ml{background:url(https://p0.meituan.net/ingee/90f6289844a0fd12f340826a660c12a8905.png);background-size:100% 100%}\n.",[1],"_Oe{width:",[0,24],"}\n.",[1],"_Pe{height:",[0,24],"}\n.",[1],"_nl{top:",[0,52],"}\n.",[1],"_mk{right:",[0,54],"}\n.",[1],"_ol{z-index:9}\n.",[1],"_pl{height:",[0,200],"}\n.",[1],"_ql{background:#fdf4ec}\n.",[1],"_rl{background:url(https://p0.meituan.net/travelcube/b507e12a9174889a25e4c66222a681c8267089.png);background-size:100% 100%}\n.",[1],"_n{width:100%}\n.",[1],"_sl{height:",[0,337],"}\n.",[1],"_b{padding:0 ",[0,30],"}\n.",[1],"_tl{height:",[0,178],"}\n.",[1],"_oa{font-family:PingFangSC-Medium}\n.",[1],"_pa{font-size:",[0,28],"}\n.",[1],"_ab{color:#9b2600}\n.",[1],"_na{font-weight:500}\n.",[1],"_Ue{margin-top:",[0,18],"}\n.",[1],"_bb{opacity:.6}\n.",[1],"_ta{font-size:",[0,22],"}\n.",[1],"_Ph{text-align:justify}\n.",[1],"_L{line-height:",[0,36],"}\n.",[1],"_ul{word-break:break-all}\n.",[1],"_vl{white-space:pre-line}\n.",[1],"_wl{background:url(https://p0.meituan.net/ingee/9855dc1cac42bdeca65c65011a4a077491083.png);background-size:100% 100%}\n.",[1],"_fb{width:",[0,500],"}\n.",[1],"_qh{height:",[0,80],"}\n.",[1],"_Wa{font-size:",[0,30],"}\n.",[1],"_Jj{height:",[0,22],"}\n.",[1],"_xl{margin-top:",[0,22],"}\n.",[1],"_pc{color:#999}\n.",[1],"_va{line-height:",[0,22],"}\n.",[1],"_Df{margin-left:",[0,14],"}\n.",[1],"_yl{border:",[0,2]," solid #979797}\n.",[1],"_W{border-radius:",[0,30],"}\n.",[1],"_zl{width:",[0,22],"}\n.",[1],"_Al{background:url(https://p0.meituan.net/travelcube/905fb8beef476226429f46019c6cb32d2631.png);background-size:100% 100%}\n",],undefined,{path:"./fup-cashback/com-divide-layer/index.wxss"});
}$gwx87_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_7 || [];
function gz$gwx87_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'_k _l _Ab _n _j'])
Z([3,'onClose'])
Z([3,'_s _l _m _n _o _p'])
Z([3,'hideTip'])
Z([3,'_Uh _T _Vh _n _Wh _kd _c _dd _R _mh _X'])
Z([3,'_xh _kd _fb _yh _s _zh _fa _Gb'])
Z([3,'_jh _Xh _Yh _hd _Zh _kd'])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'_ai _bi _ci _di _X _T _la'])
Z([3,'_na _oa _Jc _Zg _ei _c _Q _R _fi _s _ai _We _m _l _X _gi _j _di _la'])
Z([3,'_Fe _qi'])
Z([3,'报名日期'])
Z([3,'_ri'])
Z([3,'投注'])
Z(z[13])
Z([3,'瓜分所得'])
Z([[2,'||'],[[2,'!'],[[7],[3,'list']]],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'_ji _kd _ki _li _mi _Hh _Gb'])
Z(z[4])
Z([3,'_c _dd _bi _ni _X _yg'])
Z([[7],[3,'list']])
Z([3,'playCycle'])
Z([3,'_c _Q _E _A _ta _Zg _hi _nd _ii _X _Fe'])
Z(z[11])
Z([a,[[6],[[7],[3,'item']],[3,'playCycle']]])
Z(z[13])
Z([a,[[6],[[7],[3,'item']],[3,'betAmount']],[[2,'||'],[[6],[[7],[3,'item']],[3,'betTypeName']],[1,'']]])
Z(z[13])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'divideUpStatus']],[1,'todo']])
Z([3,'等待瓜分'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'divideUpStatus']],[1,'success']])
Z([a,[[6],[[7],[3,'item']],[3,'divideUpAmount']],z[27][2]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'multipliedCount']],[1,1]])
Z([a,[3,'（已x'],[[6],[[7],[3,'item']],[3,'multipliedCount']],[3,'）']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'divideUpStatus']],[1,'fail']])
Z([3,'_c _R _T'])
Z([3,'瓜分失败'])
Z([3,'onClickTip'])
Z([3,'_Qe _kd _Oe _Pe _si'])
Z([[7],[3,'index']])
Z([[2,'==='],[[7],[3,'tipIndex']],[[7],[3,'index']]])
Z([3,'_s _ti _ui _u _X _c _R _S _vi _wi _xi _yi _zi _ta _Ca _Ai _P _E'])
Z([a,[[6],[[7],[3,'item']],[3,'failReason']]])
Z([3,'_s _Bi _Ci _Di _Xc _Yc _Zc _Ei'])
Z([3,'_zd _c _dd _Ad _R _oi _Hh _Gb _E _A _ta _pi _X'])
Z([3,'— 仅展示近30天瓜分记录 —'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]],[[2,'==='],[[7],[3,'status']],[1,'un-join']]])
Z([3,'onJoinTask'])
Z([3,'_Fi _Hh _Gb _Rh _Sh _Th _kd _na _oa _i _Ca _y _c _R _S'])
Z([3,'我要瓜分美团币'])
Z(z[2])
Z([3,'_eh _kd _fh _md _s _vh _wh _ih'])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_7=true;
var x=['./fup-cashback/com-divide-record/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_7_1()
var oRG=_v()
_(r,oRG)
if(_oz(z,0,e,s,gg)){oRG.wxVkey=1
var lSG=_n('view')
_rz(z,lSG,'class',1,e,s,gg)
var aTG=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
_(lSG,aTG)
var tUG=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var bWG=_n('view')
_rz(z,bWG,'class',6,e,s,gg)
_(tUG,bWG)
var oXG=_n('view')
_rz(z,oXG,'class',7,e,s,gg)
_(tUG,oXG)
var eVG=_v()
_(tUG,eVG)
if(_oz(z,8,e,s,gg)){eVG.wxVkey=1
var xYG=_n('view')
_rz(z,xYG,'class',9,e,s,gg)
var c2G=_n('view')
_rz(z,c2G,'class',10,e,s,gg)
var h3G=_n('text')
_rz(z,h3G,'class',11,e,s,gg)
var o4G=_oz(z,12,e,s,gg)
_(h3G,o4G)
_(c2G,h3G)
var c5G=_n('text')
_rz(z,c5G,'class',13,e,s,gg)
var o6G=_oz(z,14,e,s,gg)
_(c5G,o6G)
_(c2G,c5G)
var l7G=_n('text')
_rz(z,l7G,'class',15,e,s,gg)
var a8G=_oz(z,16,e,s,gg)
_(l7G,a8G)
_(c2G,l7G)
_(xYG,c2G)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,17,e,s,gg)){oZG.wxVkey=1
var t9G=_n('view')
_rz(z,t9G,'class',18,e,s,gg)
_(oZG,t9G)
}
else{oZG.wxVkey=2
var e0G=_mz(z,'view',['bindtouchmove',19,'class',1],[],e,s,gg)
var bAH=_v()
_(e0G,bAH)
var oBH=function(oDH,xCH,fEH,gg){
var hGH=_n('view')
_rz(z,hGH,'class',23,oDH,xCH,gg)
var oHH=_n('view')
_rz(z,oHH,'class',24,oDH,xCH,gg)
var cIH=_oz(z,25,oDH,xCH,gg)
_(oHH,cIH)
_(hGH,oHH)
var oJH=_n('view')
_rz(z,oJH,'class',26,oDH,xCH,gg)
var lKH=_oz(z,27,oDH,xCH,gg)
_(oJH,lKH)
_(hGH,oJH)
var aLH=_n('view')
_rz(z,aLH,'class',28,oDH,xCH,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,29,oDH,xCH,gg)){tMH.wxVkey=1
var oPH=_n('view')
var xQH=_oz(z,30,oDH,xCH,gg)
_(oPH,xQH)
_(tMH,oPH)
}
var eNH=_v()
_(aLH,eNH)
if(_oz(z,31,oDH,xCH,gg)){eNH.wxVkey=1
var oRH=_n('view')
var cTH=_n('text')
var hUH=_oz(z,32,oDH,xCH,gg)
_(cTH,hUH)
_(oRH,cTH)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,33,oDH,xCH,gg)){fSH.wxVkey=1
var oVH=_n('text')
var cWH=_oz(z,34,oDH,xCH,gg)
_(oVH,cWH)
_(fSH,oVH)
}
fSH.wxXCkey=1
_(eNH,oRH)
}
var bOH=_v()
_(aLH,bOH)
if(_oz(z,35,oDH,xCH,gg)){bOH.wxVkey=1
var oXH=_n('view')
_rz(z,oXH,'class',36,oDH,xCH,gg)
var aZH=_n('text')
var t1H=_oz(z,37,oDH,xCH,gg)
_(aZH,t1H)
_(oXH,aZH)
var e2H=_mz(z,'view',['catchtap',38,'class',1,'data-index',2],[],oDH,xCH,gg)
_(oXH,e2H)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,41,oDH,xCH,gg)){lYH.wxVkey=1
var b3H=_n('view')
_rz(z,b3H,'class',42,oDH,xCH,gg)
var o4H=_n('view')
var x5H=_oz(z,43,oDH,xCH,gg)
_(o4H,x5H)
_(b3H,o4H)
var o6H=_n('view')
_rz(z,o6H,'class',44,oDH,xCH,gg)
_(b3H,o6H)
_(lYH,b3H)
}
lYH.wxXCkey=1
_(bOH,oXH)
}
tMH.wxXCkey=1
eNH.wxXCkey=1
bOH.wxXCkey=1
_(hGH,aLH)
_(fEH,hGH)
return fEH
}
bAH.wxXCkey=2
_2z(z,21,oBH,e,s,gg,bAH,'item','index','playCycle')
var f7H=_n('view')
_rz(z,f7H,'class',45,e,s,gg)
var c8H=_n('view')
var h9H=_oz(z,46,e,s,gg)
_(c8H,h9H)
_(f7H,c8H)
_(e0G,f7H)
_(oZG,e0G)
}
var f1G=_v()
_(xYG,f1G)
if(_oz(z,47,e,s,gg)){f1G.wxVkey=1
var o0H=_mz(z,'view',['catchtap',48,'class',1],[],e,s,gg)
var cAI=_oz(z,50,e,s,gg)
_(o0H,cAI)
_(f1G,o0H)
}
oZG.wxXCkey=1
f1G.wxXCkey=1
_(eVG,xYG)
}
var oBI=_mz(z,'view',['catchtap',51,'class',1],[],e,s,gg)
_(tUG,oBI)
eVG.wxXCkey=1
_(lSG,tUG)
_(oRG,lSG)
}
oRG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-record/index.wxml'] = [$gwx87_XC_7, './fup-cashback/com-divide-record/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-record/index.wxml'] = $gwx87_XC_7( './fup-cashback/com-divide-record/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-divide-record/index.wxss'] = setCssToHead([".",[1],"_k{position:fixed}\n.",[1],"_l{top:0}\n.",[1],"_Ab{bottom:0}\n.",[1],"_n{width:100%}\n.",[1],"_j{z-index:10}\n.",[1],"_s{position:absolute}\n.",[1],"_m{left:0}\n.",[1],"_o{height:100%}\n.",[1],"_p{background:rgba(0,0,0,.8)}\n.",[1],"_Uh{top:calc(100vh - ",[0,945],")}\n.",[1],"_T{position:relative}\n.",[1],"_Vh{height:",[0,945],"}\n.",[1],"_Wh{background-image:url(https://p0.meituan.net/ingee/112033bf9a067b80a0629453a5aea4ae1087205.png)}\n.",[1],"_kd{background-size:100% 100%}\n.",[1],"_c{display:flex}\n.",[1],"_dd{flex-direction:column}\n.",[1],"_R{align-items:center}\n.",[1],"_mh{padding:0 ",[0,32],"}\n.",[1],"_X{box-sizing:border-box}\n.",[1],"_eh{background-image:url(https://p0.meituan.net/ingee/5d8dd7eec7f28325356abc185b5ef8c3604.png)}\n.",[1],"_fh{width:",[0,32],"}\n.",[1],"_md{height:",[0,32],"}\n.",[1],"_vh{top:",[0,36],"}\n.",[1],"_wh{right:",[0,32],"}\n.",[1],"_ih{z-index:20}\n.",[1],"_xh{background-image:url(https://p0.meituan.net/ingee/1b1763b533f7ad22ed4b171b87430de2223164.png)}\n.",[1],"_fb{width:",[0,500],"}\n.",[1],"_yh{height:",[0,176],"}\n.",[1],"_zh{top:",[0,-146],"}\n.",[1],"_fa{left:50%}\n.",[1],"_Gb{transform:translateX(-50%)}\n.",[1],"_jh{margin-top:",[0,48],"}\n.",[1],"_Xh{margin-bottom:",[0,40],"}\n.",[1],"_Yh{width:",[0,192],"}\n.",[1],"_hd{height:",[0,44],"}\n.",[1],"_Zh{background-image:url(https://p0.meituan.net/ingee/5ac60161b6d490821e61c524c95317be15473.png)}\n.",[1],"_ai{width:",[0,686],"}\n.",[1],"_bi{height:",[0,813],"}\n.",[1],"_ci{background:hsla(0,0%,100%,.9)}\n.",[1],"_di{border-radius:",[0,24]," ",[0,24]," 0 0}\n.",[1],"_la{overflow:hidden}\n.",[1],"_na{font-weight:500}\n.",[1],"_oa{font-family:PingFangSC-Medium}\n.",[1],"_Jc{font-size:",[0,26],"}\n.",[1],"_Zg{color:rgba(0,0,0,.9)}\n.",[1],"_ei{letter-spacing:",[0,-.56],"}\n.",[1],"_Q{flex-direction:row}\n.",[1],"_fi{background-color:#fff}\n.",[1],"_We{height:",[0,90],"}\n.",[1],"_gi{padding:0 ",[0,24],"}\n.",[1],"_E{font-weight:400}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_ta{font-size:",[0,22],"}\n.",[1],"_hi{letter-spacing:",[0,.64],"}\n.",[1],"_nd{line-height:",[0,32],"}\n.",[1],"_ii{padding:0 ",[0,24]," ",[0,30],"}\n.",[1],"_Fe{flex-shrink:0}\n.",[1],"_ji{background-image:url(https://p0.meituan.net/ingee/3a4c93483289ce655764e04e204c34b581525.png)}\n.",[1],"_ki{width:",[0,232],"}\n.",[1],"_li{height:",[0,278],"}\n.",[1],"_mi{margin-top:",[0,260],"}\n.",[1],"_Hh{margin-left:50%}\n.",[1],"_ni{padding-top:",[0,90],"}\n.",[1],"_yg{overflow-y:scroll}\n.",[1],"_zd{flex:1}\n.",[1],"_Ad{justify-content:flex-end}\n.",[1],"_oi{padding:",[0,54]," 0 ",[0,84],"}\n.",[1],"_pi{color:rgba(0,0,0,.4)}\n.",[1],"_qi{width:",[0,194],"}\n.",[1],"_ri{flex-shrink:0;flex:1}\n.",[1],"_Qe{background-image:url(https://p0.meituan.net/ingee/c0a944ef572e7e4e4446ebd07dc19c841300.png)}\n.",[1],"_Oe{width:",[0,24],"}\n.",[1],"_Pe{height:",[0,24],"}\n.",[1],"_si{margin-left:",[0,13],"}\n.",[1],"_ti{z-index:19}\n.",[1],"_ui{top:",[0,-68],"}\n.",[1],"_u{right:0}\n.",[1],"_S{justify-content:center}\n.",[1],"_vi{min-width:",[0,100],"}\n.",[1],"_wi{height:",[0,46],"}\n.",[1],"_xi{padding:",[0,10]," ",[0,20],"}\n.",[1],"_yi{background-image:linear-gradient(97deg,#ff7147,#ff578e)}\n.",[1],"_zi{border-radius:",[0,10],"}\n.",[1],"_Ca{color:#fff}\n.",[1],"_Ai{letter-spacing:",[0,.75],"}\n.",[1],"_P{white-space:nowrap}\n.",[1],"_Bi{bottom:",[0,-4],"}\n.",[1],"_Ci{right:",[0,90],"}\n.",[1],"_Di{transform:translateX(-50%) rotate(45deg)}\n.",[1],"_Xc{width:",[0,16],"}\n.",[1],"_Yc{height:",[0,16],"}\n.",[1],"_Zc{border-radius:",[0,4],"}\n.",[1],"_Ei{background-color:#ff578e}\n.",[1],"_Fi{margin-top:",[0,123],"}\n.",[1],"_Rh{width:",[0,461],"}\n.",[1],"_Sh{height:",[0,96],"}\n.",[1],"_Th{background-image:url(https://p0.meituan.net/ingee/d4e9414af23345ff278fa59a0b155d94130714.png)}\n.",[1],"_i{font-size:",[0,32],"}\n.",[1],"_y{text-align:center}\n",],undefined,{path:"./fup-cashback/com-divide-record/index.wxss"});
}$gwx87_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_8 || [];
function gz$gwx87_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'_k _l _Ab _n _j'])
Z([3,'onClose'])
Z([3,'_s _l _m _n _o _p'])
Z([3,'_xa _T _ga _bh _ch _dh _tc _Ng _la _c _dd _R'])
Z([3,'_jh _Da _oa _Kb _uf _Wd _y _ra _na'])
Z([3,'确认关闭提醒？'])
Z([3,'_kh _Da _A _pa _uf _Wd _y _Xb _E'])
Z([a,[3,'开奖日'],[[7],[3,'visitDuration']],[3,'没有来访笔笔返']])
Z([3,'_lh'])
Z([3,'将无法获得瓜分奖励'])
Z([3,'_jh _c _mh _oa _Wa _Zg _Wd _y _na'])
Z(z[2])
Z([3,'_nh _oh _ph _qh _c _R _S _Wa'])
Z([3,'取消'])
Z([3,'onConfirm'])
Z([3,'_rh _oh _ph _qh _c _R _S _Za _Wa'])
Z([3,'确认'])
Z(z[2])
Z([3,'_eh _kd _fh _md _s _gh _hh _ih'])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_8=true;
var x=['./fup-cashback/com-divide-subscribe/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_8_1()
var aDI=_v()
_(r,aDI)
if(_oz(z,0,e,s,gg)){aDI.wxVkey=1
var tEI=_n('view')
_rz(z,tEI,'class',1,e,s,gg)
var eFI=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
_(tEI,eFI)
var bGI=_n('view')
_rz(z,bGI,'class',4,e,s,gg)
var oHI=_n('view')
_rz(z,oHI,'class',5,e,s,gg)
var xII=_oz(z,6,e,s,gg)
_(oHI,xII)
_(bGI,oHI)
var oJI=_n('view')
_rz(z,oJI,'class',7,e,s,gg)
var fKI=_n('view')
var cLI=_oz(z,8,e,s,gg)
_(fKI,cLI)
_(oJI,fKI)
var hMI=_n('view')
_rz(z,hMI,'class',9,e,s,gg)
var oNI=_oz(z,10,e,s,gg)
_(hMI,oNI)
_(oJI,hMI)
_(bGI,oJI)
var cOI=_n('view')
_rz(z,cOI,'class',11,e,s,gg)
var oPI=_mz(z,'view',['catchtap',12,'class',1],[],e,s,gg)
var lQI=_oz(z,14,e,s,gg)
_(oPI,lQI)
_(cOI,oPI)
var aRI=_mz(z,'view',['catchtap',15,'class',1],[],e,s,gg)
var tSI=_oz(z,17,e,s,gg)
_(aRI,tSI)
_(cOI,aRI)
_(bGI,cOI)
var eTI=_mz(z,'view',['catchtap',18,'class',1],[],e,s,gg)
_(bGI,eTI)
_(tEI,bGI)
_(aDI,tEI)
}
aDI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-subscribe/index.wxml'] = [$gwx87_XC_8, './fup-cashback/com-divide-subscribe/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-subscribe/index.wxml'] = $gwx87_XC_8( './fup-cashback/com-divide-subscribe/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-divide-subscribe/index.wxss'] = setCssToHead([".",[1],"_k{position:fixed}\n.",[1],"_l{top:0}\n.",[1],"_Ab{bottom:0}\n.",[1],"_n{width:100%}\n.",[1],"_j{z-index:10}\n.",[1],"_s{position:absolute}\n.",[1],"_m{left:0}\n.",[1],"_o{height:100%}\n.",[1],"_p{background:rgba(0,0,0,.8)}\n.",[1],"_xa{margin:0 auto}\n.",[1],"_T{position:relative}\n.",[1],"_ga{top:50%}\n.",[1],"_bh{transform:translateY(-50%)}\n.",[1],"_ch{height:",[0,350],"}\n.",[1],"_dh{width:",[0,624],"}\n.",[1],"_tc{border-radius:",[0,36],"}\n.",[1],"_Ng{background:#fff}\n.",[1],"_la{overflow:hidden}\n.",[1],"_c{display:flex}\n.",[1],"_dd{flex-direction:column}\n.",[1],"_R{align-items:center}\n.",[1],"_eh{background-image:url(https://p0.meituan.net/ingee/5d8dd7eec7f28325356abc185b5ef8c3604.png)}\n.",[1],"_kd{background-size:100% 100%}\n.",[1],"_fh{width:",[0,32],"}\n.",[1],"_md{height:",[0,32],"}\n.",[1],"_gh{top:",[0,20],"}\n.",[1],"_hh{right:",[0,20],"}\n.",[1],"_ih{z-index:20}\n.",[1],"_jh{margin-top:",[0,48],"}\n.",[1],"_Da{opacity:.9}\n.",[1],"_oa{font-family:PingFangSC-Medium}\n.",[1],"_Kb{font-size:",[0,36],"}\n.",[1],"_uf{color:#000}\n.",[1],"_Wd{letter-spacing:0}\n.",[1],"_y{text-align:center}\n.",[1],"_ra{line-height:",[0,28],"}\n.",[1],"_na{font-weight:500}\n.",[1],"_kh{margin-top:",[0,32],"}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_pa{font-size:",[0,28],"}\n.",[1],"_Xb{line-height:",[0,33],"}\n.",[1],"_E{font-weight:400}\n.",[1],"_lh{margin-top:",[0,16],"}\n.",[1],"_mh{padding:0 ",[0,32],"}\n.",[1],"_Wa{font-size:",[0,30],"}\n.",[1],"_Zg{color:rgba(0,0,0,.9)}\n.",[1],"_nh{border:",[0,1]," solid rgba(0,0,0,.2)}\n.",[1],"_oh{border-radius:",[0,40],"}\n.",[1],"_ph{width:",[0,272],"}\n.",[1],"_qh{height:",[0,80],"}\n.",[1],"_S{justify-content:center}\n.",[1],"_rh{background-image:linear-gradient(90deg,#ffe74d 4%,#ffdd19)}\n.",[1],"_Za{margin-left:",[0,16],"}\n",],undefined,{path:"./fup-cashback/com-divide-subscribe/index.wxss"});
}$gwx87_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_9 || [];
function gz$gwx87_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'_k _l _Ab _n _j'])
Z([3,'onClose'])
Z([3,'_s _l _m _n _o _p'])
Z([3,'_xa _T _ga _bh _Hk _Ik _Jk _kd _c _dd _R _X'])
Z([3,'_Kk _kd _Lk _Mk _s _Nk _fa _Gb'])
Z(z[2])
Z([3,'_Si _kd _Md _Nd _s _Ok _Pk'])
Z([3,'_Qk _Rk _kd _Ii _Sk'])
Z([3,'_E _Da _A _B _Ca _y _D _pj _Ue'])
Z([a,[[7],[3,'desc']]])
Z([3,'_M _wb _xb _Ca _zb _c _Q _cc _Tk'])
Z([a,[[6],[[7],[3,'info']],[3,'dividedUpAmount']]])
Z([3,'_ek _E _A _J _Ca _y _ra _qk'])
Z([a,[[7],[3,'tip']]])
Z([3,'onConfirm'])
Z([3,'_Ck _Db _Sh _dj _kd _na _oa _i _Ca _y _c _R _S _se'])
Z([a,[[7],[3,'btnName']]])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_9=true;
var x=['./fup-cashback/com-divide-success/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_9_1()
var oVI=_v()
_(r,oVI)
if(_oz(z,0,e,s,gg)){oVI.wxVkey=1
var xWI=_n('view')
_rz(z,xWI,'class',1,e,s,gg)
var oXI=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
_(xWI,oXI)
var fYI=_n('view')
_rz(z,fYI,'class',4,e,s,gg)
var cZI=_n('view')
_rz(z,cZI,'class',5,e,s,gg)
_(fYI,cZI)
var h1I=_mz(z,'view',['catchtap',6,'class',1],[],e,s,gg)
_(fYI,h1I)
var o2I=_n('view')
_rz(z,o2I,'class',8,e,s,gg)
_(fYI,o2I)
var c3I=_n('view')
_rz(z,c3I,'class',9,e,s,gg)
var o4I=_oz(z,10,e,s,gg)
_(c3I,o4I)
_(fYI,c3I)
var l5I=_n('view')
_rz(z,l5I,'class',11,e,s,gg)
var a6I=_oz(z,12,e,s,gg)
_(l5I,a6I)
_(fYI,l5I)
var t7I=_n('view')
_rz(z,t7I,'class',13,e,s,gg)
var e8I=_oz(z,14,e,s,gg)
_(t7I,e8I)
_(fYI,t7I)
var b9I=_mz(z,'view',['catchtap',15,'class',1],[],e,s,gg)
var o0I=_oz(z,17,e,s,gg)
_(b9I,o0I)
_(fYI,b9I)
_(xWI,fYI)
_(oVI,xWI)
}
oVI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-success/index.wxml'] = [$gwx87_XC_9, './fup-cashback/com-divide-success/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-success/index.wxml'] = $gwx87_XC_9( './fup-cashback/com-divide-success/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-divide-success/index.wxss'] = setCssToHead([".",[1],"_k{position:fixed}\n.",[1],"_l{top:0}\n.",[1],"_Ab{bottom:0}\n.",[1],"_n{width:100%}\n.",[1],"_j{z-index:10}\n.",[1],"_s{position:absolute}\n.",[1],"_m{left:0}\n.",[1],"_o{height:100%}\n.",[1],"_p{background:rgba(0,0,0,.8)}\n.",[1],"_xa{margin:0 auto}\n.",[1],"_T{position:relative}\n.",[1],"_ga{top:50%}\n.",[1],"_bh{transform:translateY(-50%)}\n.",[1],"_Hk{width:",[0,750],"}\n.",[1],"_Ik{height:",[0,909],"}\n.",[1],"_Jk{background-image:url(https://p0.meituan.net/ingee/dc6fe03ab591c37b2df135b7b0619b59220954.png)}\n.",[1],"_kd{background-size:100% 100%}\n.",[1],"_c{display:flex}\n.",[1],"_dd{flex-direction:column}\n.",[1],"_R{align-items:center}\n.",[1],"_X{box-sizing:border-box}\n.",[1],"_Kk{background-image:url(https://p0.meituan.net/ingee/771e943852444d13035795992cd5046c161623.png)}\n.",[1],"_Lk{width:",[0,200],"}\n.",[1],"_Mk{height:",[0,225],"}\n.",[1],"_Nk{top:",[0,6],"}\n.",[1],"_fa{left:50%}\n.",[1],"_Gb{transform:translateX(-50%)}\n.",[1],"_Si{background-image:url(https://p0.meituan.net/ingee/12748429fa5ccb01bef4d9baa3e376fe4810.png)}\n.",[1],"_Md{width:",[0,56],"}\n.",[1],"_Nd{height:",[0,56],"}\n.",[1],"_Ok{top:",[0,-3],"}\n.",[1],"_Pk{right:",[0,64],"}\n.",[1],"_Qk{margin-top:",[0,244],"}\n.",[1],"_Rk{background-image:url(https://p1.meituan.net/travelcube/f1188d4491858ef99c107094c0da4e4411462.png)}\n.",[1],"_Ii{height:",[0,36.5],"}\n.",[1],"_Sk{width:",[0,294.5],"}\n.",[1],"_E{font-weight:400}\n.",[1],"_Da{opacity:.9}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_B{font-size:",[0,24],"}\n.",[1],"_Ca{color:#fff}\n.",[1],"_y{text-align:center}\n.",[1],"_D{line-height:",[0,24],"}\n.",[1],"_pj{width:",[0,508],"}\n.",[1],"_Ue{margin-top:",[0,18],"}\n.",[1],"_M{font-weight:700}\n.",[1],"_wb{font-family:MEITUANTYPE-BOLD}\n.",[1],"_xb{font-size:",[0,120],"}\n.",[1],"_zb{line-height:",[0,120],"}\n.",[1],"_Q{flex-direction:row}\n.",[1],"_cc{align-items:flex-end}\n.",[1],"_Tk{margin-top:",[0,44],"}\n.",[1],"_Uk{width:",[0,57],"}\n.",[1],"_Uj{height:",[0,57],"}\n.",[1],"_Vk{margin-bottom:",[0,8],"}\n.",[1],"_Wk{background-image:url(https://p0.meituan.net/ingee/08f8cc6ef6cbdee6439a9183c94286af2066.png)}\n.",[1],"_ek{width:",[0,504],"}\n.",[1],"_J{font-size:",[0,20],"}\n.",[1],"_ra{line-height:",[0,28],"}\n.",[1],"_qk{margin-top:",[0,46],"}\n.",[1],"_Ck{margin-top:",[0,36],"}\n.",[1],"_Db{width:",[0,400],"}\n.",[1],"_Sh{height:",[0,96],"}\n.",[1],"_dj{background-image:url(https://p0.meituan.net/ingee/351bc2dae372d6a77965578c224feac979185.png)}\n.",[1],"_na{font-weight:500}\n.",[1],"_oa{font-family:PingFangSC-Medium}\n.",[1],"_i{font-size:",[0,32],"}\n.",[1],"_S{justify-content:center}\n.",[1],"_se{margin-bottom:",[0,60],"}\n",],undefined,{path:"./fup-cashback/com-divide-success/index.wxss"});
}$gwx87_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_10 || [];
function gz$gwx87_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'_k _l _Ab _n _j'])
Z([3,'onClose'])
Z([3,'_s _l _m _n _o _p'])
Z([3,'_xa _T _ga _bh _c _dd _R'])
Z(z[2])
Z([3,'_Si _kd _Md _Nd _s _Fj _Gj'])
Z([3,'_Hj _kd _fb _r'])
Z([3,'_Ij _Jj _Kj _Lj _y _c _R _S _Mj _Da _A'])
Z([a,[3,'明日'],[[6],[[7],[3,'basicInfo']],[3,'visitDuration']],[3,'回访 瓜分到的美团币为你']])
Z([3,'_Nj _kd _Oj _Pj _T _Qj'])
Z([3,'_s _Rj _Sj _Tj _Uj _Vj _kd'])
Z([3,'_s _Rj _Wj _Tj _Uj _c _R _S _wj _M _wb'])
Z([3,'_oa _xj _Nh _Sa'])
Z([3,'x'])
Z([3,'_xj _Nh _Sa'])
Z([a,[[7],[3,'mulnum']]])
Z(z[2])
Z([3,'_Xj _na _oa _i _Zg _Yj _c _R _S _Ij _Sh _Zj _kd _j'])
Z([3,'知道了'])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_10=true;
var x=['./fup-cashback/com-divide-taskresult/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_10_1()
var oBJ=_v()
_(r,oBJ)
if(_oz(z,0,e,s,gg)){oBJ.wxVkey=1
var fCJ=_n('view')
_rz(z,fCJ,'class',1,e,s,gg)
var cDJ=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
_(fCJ,cDJ)
var hEJ=_n('view')
_rz(z,hEJ,'class',4,e,s,gg)
var oFJ=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
_(hEJ,oFJ)
var cGJ=_n('view')
_rz(z,cGJ,'class',7,e,s,gg)
_(hEJ,cGJ)
var oHJ=_n('view')
_rz(z,oHJ,'class',8,e,s,gg)
var lIJ=_oz(z,9,e,s,gg)
_(oHJ,lIJ)
_(hEJ,oHJ)
var aJJ=_n('view')
_rz(z,aJJ,'class',10,e,s,gg)
_(hEJ,aJJ)
var tKJ=_n('view')
_rz(z,tKJ,'class',11,e,s,gg)
_(hEJ,tKJ)
var eLJ=_n('view')
_rz(z,eLJ,'class',12,e,s,gg)
var bMJ=_n('text')
_rz(z,bMJ,'class',13,e,s,gg)
var oNJ=_oz(z,14,e,s,gg)
_(bMJ,oNJ)
_(eLJ,bMJ)
var xOJ=_n('view')
_rz(z,xOJ,'class',15,e,s,gg)
var oPJ=_oz(z,16,e,s,gg)
_(xOJ,oPJ)
_(eLJ,xOJ)
_(hEJ,eLJ)
var fQJ=_mz(z,'view',['catchtap',17,'class',1],[],e,s,gg)
var cRJ=_oz(z,19,e,s,gg)
_(fQJ,cRJ)
_(hEJ,fQJ)
_(fCJ,hEJ)
_(oBJ,fCJ)
}
oBJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-taskresult/index.wxml'] = [$gwx87_XC_10, './fup-cashback/com-divide-taskresult/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-taskresult/index.wxml'] = $gwx87_XC_10( './fup-cashback/com-divide-taskresult/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-divide-taskresult/index.wxss'] = setCssToHead([".",[1],"_k{position:fixed}\n.",[1],"_l{top:0}\n.",[1],"_Ab{bottom:0}\n.",[1],"_n{width:100%}\n.",[1],"_j{z-index:10}\n.",[1],"_s{position:absolute}\n.",[1],"_m{left:0}\n.",[1],"_o{height:100%}\n.",[1],"_p{background:rgba(0,0,0,.8)}\n.",[1],"_xa{margin:0 auto}\n.",[1],"_T{position:relative}\n.",[1],"_ga{top:50%}\n.",[1],"_bh{transform:translateY(-50%)}\n.",[1],"_c{display:flex}\n.",[1],"_dd{flex-direction:column}\n.",[1],"_R{align-items:center}\n.",[1],"_Si{background-image:url(https://p0.meituan.net/ingee/12748429fa5ccb01bef4d9baa3e376fe4810.png)}\n.",[1],"_kd{background-size:100% 100%}\n.",[1],"_Md{width:",[0,56],"}\n.",[1],"_Nd{height:",[0,56],"}\n.",[1],"_Fj{top:",[0,-116],"}\n.",[1],"_Gj{right:",[0,63],"}\n.",[1],"_Hj{background-image:url(https://p0.meituan.net/ingee/8d6693b60fc33e36c5984c9521f059de37660.png)}\n.",[1],"_fb{width:",[0,500],"}\n.",[1],"_r{height:",[0,60],"}\n.",[1],"_Ij{width:",[0,458],"}\n.",[1],"_Jj{height:",[0,22],"}\n.",[1],"_Kj{margin-top:",[0,31],"}\n.",[1],"_Lj{font-size:400}\n.",[1],"_y{text-align:center}\n.",[1],"_S{justify-content:center}\n.",[1],"_Mj{color:#fada9b}\n.",[1],"_Da{opacity:.9}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_Nj{background-image:url(https://p0.meituan.net/ingee/c6672860fc0926670bcccd4e309cabd9757494.png)}\n.",[1],"_Oj{width:",[0,593],"}\n.",[1],"_Pj{height:",[0,579],"}\n.",[1],"_Qj{margin-top:",[0,-33],"}\n.",[1],"_Rj{right:",[0,191],"}\n.",[1],"_Sj{top:",[0,203],"}\n.",[1],"_Tj{width:",[0,84],"}\n.",[1],"_Uj{height:",[0,57],"}\n.",[1],"_Vj{background-image:url(https://p0.meituan.net/ingee/7a7bd6f319f603004b000c55823027b515241.png)}\n.",[1],"_oa{font-family:PingFangSC-Medium}\n.",[1],"_Wj{top:",[0,200],"}\n.",[1],"_wj{font-size:",[0,40],"}\n.",[1],"_M{font-weight:700}\n.",[1],"_wb{font-family:MEITUANTYPE-BOLD}\n.",[1],"_xj{background-image:linear-gradient(111deg,#ffe3ad,#fbf6eb,#ffe5b6)}\n.",[1],"_Nh{color:transparent}\n.",[1],"_Sa{-webkit-background-clip:text}\n.",[1],"_Xj{margin-top:",[0,-68],"}\n.",[1],"_na{font-weight:500}\n.",[1],"_i{font-size:",[0,32],"}\n.",[1],"_Zg{color:rgba(0,0,0,.9)}\n.",[1],"_Yj{letter-spacing:",[0,.91],"}\n.",[1],"_Sh{height:",[0,96],"}\n.",[1],"_Zj{background-image:url(https://p0.meituan.net/ingee/e4e8a43654fdb7122a19f5c9fa244625123887.png)}\n",],undefined,{path:"./fup-cashback/com-divide-taskresult/index.wxss"});
}$gwx87_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_11 || [];
function gz$gwx87_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'_k _l _Ab _n _j'])
Z([3,'onClose'])
Z([3,'_s _l _m _n _o _p'])
Z([3,'_sh _T _th _n _uh _kd _c _dd _R _b _X'])
Z([3,'_xh _kd _fb _yh _s _zh _fa _Gb'])
Z([3,'_jh _U _Ah _hd _Bh _kd'])
Z([3,'_X _Ch _n _He _Dh'])
Z([3,'_na _oa _pa _Nh _ra _Oh _Sa'])
Z([3,'1.美团币奖池构成'])
Z([3,'_Mg _Eh _kd _ld _Fh _Gh _Hh _Gb'])
Z([3,'_od _X _n _Mh _Ch _He _Dh'])
Z(z[8])
Z([3,'2.如何获得瓜分资格'])
Z([3,'_E _A _ta _ab _Wd _Ph _Va _Jh'])
Z([a,[3,'今日报名成功，明日'],[[6],[[7],[3,'basicInfo']],[3,'visitDuration']],[3,'间来访笔笔返，可获得瓜分奖池资格;明日'],[[6],[[7],[3,'basicInfo']],[3,'divideUpTime']],[3,'开奖后瓜分所得金额，自动转入至个人美团币账户']])
Z([3,'_Ih _kd _ld _Jh _Kh _Lh _Hh _Gb'])
Z([3,'_Qh _E _bb _A _J _ab _Wd _Ph _nd'])
Z([a,[3,'注:每日24:00统计每场报名人次，人次'],[[7],[3,'lessunit']],[[6],[[7],[3,'basicInfo']],[3,'baseThreshold']],[3,'时，本场活动取消，投入美团币自动退回至美团币账户']])
Z(z[2])
Z([3,'_eh _kd _fh _md _s _vh _wh _ih'])
Z(z[2])
Z([3,'_jh _Rh _Sh _Th _kd _na _oa _i _Ca _y _c _R _S'])
Z([3,'知道了'])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_11=true;
var x=['./fup-cashback/com-divide-tip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_11_1()
var oTJ=_v()
_(r,oTJ)
if(_oz(z,0,e,s,gg)){oTJ.wxVkey=1
var cUJ=_n('view')
_rz(z,cUJ,'class',1,e,s,gg)
var oVJ=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
_(cUJ,oVJ)
var lWJ=_n('view')
_rz(z,lWJ,'class',4,e,s,gg)
var aXJ=_n('view')
_rz(z,aXJ,'class',5,e,s,gg)
_(lWJ,aXJ)
var tYJ=_n('view')
_rz(z,tYJ,'class',6,e,s,gg)
_(lWJ,tYJ)
var eZJ=_n('view')
_rz(z,eZJ,'class',7,e,s,gg)
var b1J=_n('view')
_rz(z,b1J,'class',8,e,s,gg)
var o2J=_oz(z,9,e,s,gg)
_(b1J,o2J)
_(eZJ,b1J)
var x3J=_n('view')
_rz(z,x3J,'class',10,e,s,gg)
_(eZJ,x3J)
_(lWJ,eZJ)
var o4J=_n('view')
_rz(z,o4J,'class',11,e,s,gg)
var f5J=_n('view')
_rz(z,f5J,'class',12,e,s,gg)
var c6J=_oz(z,13,e,s,gg)
_(f5J,c6J)
_(o4J,f5J)
var h7J=_n('view')
_rz(z,h7J,'class',14,e,s,gg)
var o8J=_oz(z,15,e,s,gg)
_(h7J,o8J)
_(o4J,h7J)
var c9J=_n('view')
_rz(z,c9J,'class',16,e,s,gg)
_(o4J,c9J)
_(lWJ,o4J)
var o0J=_n('view')
_rz(z,o0J,'class',17,e,s,gg)
var lAK=_oz(z,18,e,s,gg)
_(o0J,lAK)
_(lWJ,o0J)
var aBK=_mz(z,'view',['catchtap',19,'class',1],[],e,s,gg)
_(lWJ,aBK)
var tCK=_mz(z,'view',['catchtap',21,'class',1],[],e,s,gg)
var eDK=_oz(z,23,e,s,gg)
_(tCK,eDK)
_(lWJ,tCK)
_(cUJ,lWJ)
_(oTJ,cUJ)
}
oTJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-divide-tip/index.wxml'] = [$gwx87_XC_11, './fup-cashback/com-divide-tip/index.wxml'];else __wxAppCode__['fup-cashback/com-divide-tip/index.wxml'] = $gwx87_XC_11( './fup-cashback/com-divide-tip/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-divide-tip/index.wxss'] = setCssToHead([".",[1],"_k{position:fixed}\n.",[1],"_l{top:0}\n.",[1],"_Ab{bottom:0}\n.",[1],"_n{width:100%}\n.",[1],"_j{z-index:10}\n.",[1],"_s{position:absolute}\n.",[1],"_m{left:0}\n.",[1],"_o{height:100%}\n.",[1],"_p{background:rgba(0,0,0,.8)}\n.",[1],"_sh{top:calc(100vh - ",[0,875],")}\n.",[1],"_T{position:relative}\n.",[1],"_th{height:",[0,875],"}\n.",[1],"_uh{background-image:url(https://p0.meituan.net/ingee/7e611f6314b3f63bb2f45541df09cb66514455.png)}\n.",[1],"_kd{background-size:100% 100%}\n.",[1],"_c{display:flex}\n.",[1],"_dd{flex-direction:column}\n.",[1],"_R{align-items:center}\n.",[1],"_b{padding:0 ",[0,30],"}\n.",[1],"_X{box-sizing:border-box}\n.",[1],"_eh{background-image:url(https://p0.meituan.net/ingee/5d8dd7eec7f28325356abc185b5ef8c3604.png)}\n.",[1],"_fh{width:",[0,32],"}\n.",[1],"_md{height:",[0,32],"}\n.",[1],"_vh{top:",[0,36],"}\n.",[1],"_wh{right:",[0,32],"}\n.",[1],"_ih{z-index:20}\n.",[1],"_xh{background-image:url(https://p0.meituan.net/ingee/1b1763b533f7ad22ed4b171b87430de2223164.png)}\n.",[1],"_fb{width:",[0,500],"}\n.",[1],"_yh{height:",[0,176],"}\n.",[1],"_zh{top:",[0,-146],"}\n.",[1],"_fa{left:50%}\n.",[1],"_Gb{transform:translateX(-50%)}\n.",[1],"_jh{margin-top:",[0,48],"}\n.",[1],"_U{margin-bottom:",[0,48],"}\n.",[1],"_Ah{width:",[0,336],"}\n.",[1],"_hd{height:",[0,44],"}\n.",[1],"_Bh{background-image:url(https://p0.meituan.net/ingee/63c5eb27b2cbec7e1eb87bd21076211530153.png)}\n.",[1],"_Ch{padding:",[0,24],"}\n.",[1],"_He{border-radius:",[0,24],"}\n.",[1],"_Dh{background-image:linear-gradient(106deg,#ffe7e8,#ffeecf)}\n.",[1],"_Mg{margin-top:",[0,24],"}\n.",[1],"_Eh{background-image:url(https://p1.meituan.net/travelcube/3cb14ccef740d3c9e5ebd23733c57e9849173.png)}\n.",[1],"_ld{background-repeat:no-repeat}\n.",[1],"_Fh{height:",[0,58],"}\n.",[1],"_Gh{width:",[0,551],"}\n.",[1],"_Hh{margin-left:50%}\n.",[1],"_Ih{background-image:url(https://p0.meituan.net/travelcube/a9ebe9f359c7665a19b73762456fb2a557703.png)}\n.",[1],"_Jh{margin-top:",[0,20],"}\n.",[1],"_Kh{height:",[0,69],"}\n.",[1],"_Lh{width:",[0,556],"}\n.",[1],"_od{margin-top:",[0,12],"}\n.",[1],"_Mh{height:",[0,253],"}\n.",[1],"_na{font-weight:500}\n.",[1],"_oa{font-family:PingFangSC-Medium}\n.",[1],"_pa{font-size:",[0,28],"}\n.",[1],"_Nh{color:transparent}\n.",[1],"_ra{line-height:",[0,28],"}\n.",[1],"_Oh{background-image:linear-gradient(111deg,#ff5344,#ff3b71)}\n.",[1],"_Sa{-webkit-background-clip:text}\n.",[1],"_E{font-weight:400}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_ta{font-size:",[0,22],"}\n.",[1],"_ab{color:#9b2600}\n.",[1],"_Wd{letter-spacing:0}\n.",[1],"_Ph{text-align:justify}\n.",[1],"_Va{line-height:",[0,34],"}\n.",[1],"_Qh{padding:",[0,32]," ",[0,24]," 0}\n.",[1],"_bb{opacity:.6}\n.",[1],"_J{font-size:",[0,20],"}\n.",[1],"_nd{line-height:",[0,32],"}\n.",[1],"_Rh{width:",[0,461],"}\n.",[1],"_Sh{height:",[0,96],"}\n.",[1],"_Th{background-image:url(https://p0.meituan.net/ingee/d4e9414af23345ff278fa59a0b155d94130714.png)}\n.",[1],"_i{font-size:",[0,32],"}\n.",[1],"_Ca{color:#fff}\n.",[1],"_y{text-align:center}\n.",[1],"_S{justify-content:center}\n",],undefined,{path:"./fup-cashback/com-divide-tip/index.wxss"});
}$gwx87_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_12 || [];
function gz$gwx87_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_T _Sc _b'])
Z([3,'_Tc _T'])
Z([3,'onclickPig'])
Z([3,'_Uc _Vc _s _I _Wc'])
Z([3,'https://p1.meituan.net/travelcube/62bf2222a7d29fdcad2805a9ead6eb43258243.png'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'isTuanCoin']]]])
Z([a,[3,'cashback-home-header-tip '],[[2,'?:'],[[7],[3,'curEducationCoin']],[1,'cashback-home-header-red'],[1,'cashback-home-header-gray']]])
Z([a,[3,'_Xc _Yc _Zc _ad _s _m _ga '],z[6][2]])
Z([[7],[3,'curEducationCoin']])
Z([a,[[7],[3,'coinEducation']]])
Z([a,[[2,'||'],[[6],[[7],[3,'curEducation']],[3,'content']],[[7],[3,'defaultEducation']]]])
Z([[7],[3,'isTuanCoin']])
Z(z[2])
Z([3,'cashback-home-header-tip cashback-home-header-red'])
Z([3,'_Xc _Yc _Zc _ad _s _m _ga cashback-home-header-red'])
Z([a,[[7],[3,'defaultEducation']]])
Z([a,[3,'_Ea _W _n _Ca _U '],[[2,'?:'],[[7],[3,'showNotice']],[1,'cashback-no-margin'],[1,'']]])
Z([3,'_bd _n _cd _c _dd _T _X'])
Z([3,'openPageHandler'])
Z([3,'_s _ed _fd _gd _hd _id _c _R _S _K _jd _kd _ld _E _A _ta'])
Z([3,'setting'])
Z([3,'消息订阅'])
Z([3,'_md _nd _E _A _ta'])
Z([a,[[7],[3,'rewardTitle']]])
Z([3,'clickOldBonusList'])
Z([3,'_od _pd _pb _c _Q _R'])
Z([3,'_wb _h _qd _rd'])
Z([a,[[7],[3,'reward']]])
Z([[2,'!'],[[7],[3,'isNewVersion']]])
Z([3,'_sd _td _ud'])
Z([3,'https://p0.meituan.net/travelcube/daf15745434e194102eba841ea3ef5f51506.png'])
Z([3,'_c _Q _md'])
Z([3,'clickNewBonusList'])
Z([3,'_c _Q _R'])
Z([3,'_E _A _ta _Ca'])
Z([a,[[6],[[7],[3,'rewardConfig']],[3,'cashbackTip']]])
Z([3,'_Ba _Jb _ta _Ca'])
Z([a,[[7],[3,'bonusBalance']]])
Z([[7],[3,'isNewVersion']])
Z([3,'_wd _xd _yd'])
Z([3,'https://p0.meituan.net/travelcube/44378192880e906ae992d63a837e44d7746.png'])
Z(z[38])
Z([3,'clickCouponList'])
Z([3,'_c _Q _R _vd'])
Z(z[34])
Z([3,'可用优惠券：'])
Z(z[36])
Z([a,[[7],[3,'availableCoupon']]])
Z(z[39])
Z(z[40])
Z(z[18])
Z([3,'_c _Q _R _zd _Ad _Bd'])
Z([3,'rule'])
Z([3,'_E _A _J _Ca _Cd'])
Z([3,'活动规则'])
Z(z[39])
Z(z[40])
Z([[7],[3,'showBonusList']])
Z([3,'cashback-home-content-coins'])
Z([3,'_Ed _Fd _Gd _Hd _Xc _Yc _Id _Zc _Jd _s'])
Z(z[38])
Z([3,'_T _n _o _Dd'])
Z([[7],[3,'bonusList']])
Z([a,[[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'id']]],[3,'-'],[[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'cycleId']]],[3,'-'],[[7],[3,'index']]])
Z([[7],[3,'item']])
Z([[7],[3,'coinMoveupAni']])
Z([3,'collectCoins'])
Z([a,[3,'coin-item _Qd _Rd _ab _Sd _Td _s _X _ia _Pd _c _dd _R _S '],[[2,'?:'],[[2,'&&'],[[7],[3,'turnCoin']],[[6],[[7],[3,'item']],[3,'isSubscribeCoin']]],[1,'masked-bubble'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isHidden']],[1,'hidden-coin'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'curHideBubble']]],[1,'dispear-coin'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'curAddBubble']]],[1,'add-coin'],[1,'']]])
Z(z[63][5])
Z(z[64])
Z([a,[3,'left: '],[[6],[[6],[[6],[[7],[3,'styleMap']],[[6],[[7],[3,'bonusList']],[3,'length']]],[[7],[3,'index']]],[3,'left']],[3,'; top: '],[[6],[[6],[[6],[[7],[3,'styleMap']],[[6],[[7],[3,'bonusList']],[3,'length']]],[[7],[3,'index']]],[3,'top']],[3,';']])
Z(z[63][5])
Z(z[64])
Z([[2,'&&'],[[7],[3,'turnCoin']],[[6],[[7],[3,'item']],[3,'isSubscribeCoin']]])
Z([3,'marked-coin-highlight'])
Z([a,[3,'_Zd _ae _be _ce _kd _T '],[[2,'?:'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'coupons']]]],[1,'bubble-icon-coin'],[1,'']]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'coupons']]]])
Z([3,'_de _kd _ee _fe _s _l _ge'])
Z([a,[3,'_oa _ta _Ca _na _Yd _Qc '],[[2,'?:'],[[2,'&&'],[[7],[3,'showSubsribeIcon']],[[6],[[7],[3,'item']],[3,'isSubscribeCoin']]],[1,'subscibe-icon'],[1,'']]])
Z([a,[3,'+'],[[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'amount']]]])
Z([3,'_s _Ud _oa _Vd _Ca _Wd _y _Xd _na'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([[2,'==='],[[7],[3,'curMemberBubble']],[[7],[3,'index']]])
Z([3,'_s _le _Id _me _md _ne'])
Z(z[61])
Z(z[62])
Z([a,z[63][1],z[63][2],z[63][3],z[63][2],z[63][5]])
Z(z[64])
Z(z[65])
Z(z[66])
Z([a,[3,'coin-item _Od _Eb _s _X _ia _Pd _ab _c _dd _R _S '],[[2,'?:'],[[2,'&&'],[[7],[3,'item']],[[2,'==='],[[6],[[7],[3,'item']],[3,'title']],[1,'赚更多']]],[1,'coin-item-red'],[1,'coin-item-gold']],z[67][3],[[2,'?:'],[[2,'&&'],[[7],[3,'turnCoin']],[[6],[[7],[3,'item']],[3,'isSubscribeCoin']]],[1,'masked'],[1,'']],z[67][3],z[67][4],z[67][3],z[67][6],z[67][3],z[67][8]])
Z(z[63][5])
Z(z[64])
Z([a,z[70][1],z[70][2],z[70][3],z[70][4],z[70][5]])
Z(z[63][5])
Z(z[64])
Z(z[73])
Z(z[74])
Z([a,[3,'_Jc _wb _h _he '],z[78][2]])
Z([a,z[79][2]])
Z([3,'_ie _E _B _je _ke'])
Z([a,z[81][1]])
Z(z[82])
Z(z[83])
Z([[2,'==='],[[7],[3,'currentPointerType']],[[2,'+'],[1,'coin-item-'],[[7],[3,'index']]]])
Z([3,'_ba _ca _da _s _ea _fa _ga _ha _ia _ja _ka'])
Z([[7],[3,'square']])
Z([[7],[3,'showNotice']])
Z([[7],[3,'notices']])
Z([[7],[3,'rewardConfig']])
Z([[7],[3,'rewardType']])
Z([[7],[3,'showPGYModal']])
Z([3,'handleClosePGYModal'])
Z([3,'cashback-protocolModal'])
Z([[7],[3,'options12252']])
Z(z[109])
Z([[7],[3,'showSettingModal']])
Z([3,'closeSettingModal'])
Z([3,'onSwitchSubscribe'])
Z([[7],[3,'isSubscribe']])
Z(z[109])
Z(z[110])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_12=true;
var x=['./fup-cashback/com-home-pigcoins-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_12_1()
var oFK=_n('view')
_rz(z,oFK,'class',0,e,s,gg)
var cJK=_n('view')
_rz(z,cJK,'class',1,e,s,gg)
var cMK=_mz(z,'image',['bindtap',2,'class',1,'src',2],[],e,s,gg)
_(cJK,cMK)
var hKK=_v()
_(cJK,hKK)
if(_oz(z,5,e,s,gg)){hKK.wxVkey=1
var oNK=_n('view')
_rz(z,oNK,'class',6,e,s,gg)
var aPK=_n('view')
_rz(z,aPK,'class',7,e,s,gg)
_(oNK,aPK)
var lOK=_v()
_(oNK,lOK)
if(_oz(z,8,e,s,gg)){lOK.wxVkey=1
var tQK=_n('view')
var eRK=_oz(z,9,e,s,gg)
_(tQK,eRK)
_(lOK,tQK)
}
else{lOK.wxVkey=2
var bSK=_n('view')
var oTK=_oz(z,10,e,s,gg)
_(bSK,oTK)
_(lOK,bSK)
}
lOK.wxXCkey=1
_(hKK,oNK)
}
var oLK=_v()
_(cJK,oLK)
if(_oz(z,11,e,s,gg)){oLK.wxVkey=1
var xUK=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var oVK=_n('view')
_rz(z,oVK,'class',14,e,s,gg)
_(xUK,oVK)
var fWK=_n('view')
var cXK=_oz(z,15,e,s,gg)
_(fWK,cXK)
_(xUK,fWK)
_(oLK,xUK)
}
hKK.wxXCkey=1
oLK.wxXCkey=1
_(oFK,cJK)
var hYK=_n('view')
_rz(z,hYK,'class',16,e,s,gg)
var c1K=_n('view')
_rz(z,c1K,'class',17,e,s,gg)
var o2K=_mz(z,'view',['bindtap',18,'class',1,'data-type',2],[],e,s,gg)
var l3K=_oz(z,21,e,s,gg)
_(o2K,l3K)
_(c1K,o2K)
var a4K=_n('view')
_rz(z,a4K,'class',22,e,s,gg)
var t5K=_oz(z,23,e,s,gg)
_(a4K,t5K)
_(c1K,a4K)
var e6K=_mz(z,'view',['bindtap',24,'class',1],[],e,s,gg)
var o8K=_n('view')
_rz(z,o8K,'class',26,e,s,gg)
var x9K=_oz(z,27,e,s,gg)
_(o8K,x9K)
_(e6K,o8K)
var b7K=_v()
_(e6K,b7K)
if(_oz(z,28,e,s,gg)){b7K.wxVkey=1
var o0K=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
_(b7K,o0K)
}
b7K.wxXCkey=1
b7K.wxXCkey=3
_(c1K,e6K)
var fAL=_n('view')
_rz(z,fAL,'class',31,e,s,gg)
var hCL=_mz(z,'view',['bindtap',32,'class',1],[],e,s,gg)
var cEL=_n('view')
_rz(z,cEL,'class',34,e,s,gg)
var oFL=_oz(z,35,e,s,gg)
_(cEL,oFL)
_(hCL,cEL)
var lGL=_n('view')
_rz(z,lGL,'class',36,e,s,gg)
var aHL=_oz(z,37,e,s,gg)
_(lGL,aHL)
_(hCL,lGL)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,38,e,s,gg)){oDL.wxVkey=1
var tIL=_mz(z,'image',['class',39,'src',1],[],e,s,gg)
_(oDL,tIL)
}
oDL.wxXCkey=1
oDL.wxXCkey=3
_(fAL,hCL)
var cBL=_v()
_(fAL,cBL)
if(_oz(z,41,e,s,gg)){cBL.wxVkey=1
var eJL=_mz(z,'view',['bindtap',42,'class',1],[],e,s,gg)
var bKL=_n('view')
_rz(z,bKL,'class',44,e,s,gg)
var oLL=_oz(z,45,e,s,gg)
_(bKL,oLL)
_(eJL,bKL)
var xML=_n('view')
_rz(z,xML,'class',46,e,s,gg)
var oNL=_oz(z,47,e,s,gg)
_(xML,oNL)
_(eJL,xML)
var fOL=_mz(z,'image',['class',48,'src',1],[],e,s,gg)
_(eJL,fOL)
_(cBL,eJL)
}
var cPL=_mz(z,'view',['bindtap',50,'class',1,'data-type',2],[],e,s,gg)
var hQL=_n('view')
_rz(z,hQL,'class',53,e,s,gg)
var oRL=_oz(z,54,e,s,gg)
_(hQL,oRL)
_(cPL,hQL)
var cSL=_mz(z,'image',['class',55,'src',1],[],e,s,gg)
_(cPL,cSL)
_(fAL,cPL)
cBL.wxXCkey=1
cBL.wxXCkey=3
_(c1K,fAL)
_(hYK,c1K)
var oZK=_v()
_(hYK,oZK)
if(_oz(z,57,e,s,gg)){oZK.wxVkey=1
var oTL=_n('view')
_rz(z,oTL,'class',58,e,s,gg)
var aVL=_n('view')
_rz(z,aVL,'class',59,e,s,gg)
_(oTL,aVL)
var lUL=_v()
_(oTL,lUL)
if(_oz(z,60,e,s,gg)){lUL.wxVkey=1
var tWL=_n('view')
_rz(z,tWL,'class',61,e,s,gg)
var eXL=_v()
_(tWL,eXL)
var bYL=function(x1L,oZL,o2L,gg){
var c4L=_v()
_(o2L,c4L)
if(_oz(z,64,x1L,oZL,gg)){c4L.wxVkey=1
var h5L=_mz(z,'view',['animation',65,'catchtap',1,'class',2,'data-index',3,'data-item',4,'style',5],[],x1L,oZL,gg)
var o6L=_v()
_(h5L,o6L)
if(_oz(z,73,x1L,oZL,gg)){o6L.wxVkey=1
var o8L=_n('view')
_rz(z,o8L,'class',74,x1L,oZL,gg)
_(o6L,o8L)
}
var l9L=_n('view')
_rz(z,l9L,'class',75,x1L,oZL,gg)
var a0L=_v()
_(l9L,a0L)
if(_oz(z,76,x1L,oZL,gg)){a0L.wxVkey=1
var tAM=_n('view')
_rz(z,tAM,'class',77,x1L,oZL,gg)
_(a0L,tAM)
}
a0L.wxXCkey=1
_(h5L,l9L)
var eBM=_n('view')
_rz(z,eBM,'class',78,x1L,oZL,gg)
var bCM=_oz(z,79,x1L,oZL,gg)
_(eBM,bCM)
_(h5L,eBM)
var oDM=_n('view')
_rz(z,oDM,'class',80,x1L,oZL,gg)
var xEM=_oz(z,81,x1L,oZL,gg)
_(oDM,xEM)
_(h5L,oDM)
var c7L=_v()
_(h5L,c7L)
if(_oz(z,82,x1L,oZL,gg)){c7L.wxVkey=1
var oFM=_n('view')
_rz(z,oFM,'class',83,x1L,oZL,gg)
_(c7L,oFM)
}
o6L.wxXCkey=1
c7L.wxXCkey=1
_(c4L,h5L)
}
c4L.wxXCkey=1
return o2L
}
eXL.wxXCkey=2
_2z(z,62,bYL,e,s,gg,eXL,'item','index','{{item && item.id}}-{{item && item.cycleId}}-{{index}}')
_(lUL,tWL)
}
else{lUL.wxVkey=2
var fGM=_n('view')
_rz(z,fGM,'class',84,e,s,gg)
var cHM=_v()
_(fGM,cHM)
var hIM=function(cKM,oJM,oLM,gg){
var aNM=_v()
_(oLM,aNM)
if(_oz(z,87,cKM,oJM,gg)){aNM.wxVkey=1
var tOM=_mz(z,'view',['animation',88,'catchtap',1,'class',2,'data-index',3,'data-item',4,'style',5],[],cKM,oJM,gg)
var ePM=_v()
_(tOM,ePM)
if(_oz(z,96,cKM,oJM,gg)){ePM.wxVkey=1
var xSM=_n('view')
_rz(z,xSM,'class',97,cKM,oJM,gg)
_(ePM,xSM)
}
var oTM=_n('view')
_rz(z,oTM,'class',98,cKM,oJM,gg)
var fUM=_oz(z,99,cKM,oJM,gg)
_(oTM,fUM)
_(tOM,oTM)
var cVM=_n('view')
_rz(z,cVM,'class',100,cKM,oJM,gg)
var hWM=_oz(z,101,cKM,oJM,gg)
_(cVM,hWM)
_(tOM,cVM)
var bQM=_v()
_(tOM,bQM)
if(_oz(z,102,cKM,oJM,gg)){bQM.wxVkey=1
var oXM=_n('view')
_rz(z,oXM,'class',103,cKM,oJM,gg)
_(bQM,oXM)
}
var oRM=_v()
_(tOM,oRM)
if(_oz(z,104,cKM,oJM,gg)){oRM.wxVkey=1
var cYM=_n('view')
_rz(z,cYM,'class',105,cKM,oJM,gg)
_(oRM,cYM)
}
ePM.wxXCkey=1
bQM.wxXCkey=1
oRM.wxXCkey=1
_(aNM,tOM)
}
aNM.wxXCkey=1
return oLM
}
cHM.wxXCkey=2
_2z(z,85,hIM,e,s,gg,cHM,'item','index','{{item && item.id}}-{{item && item.cycleId}}-{{index}}')
_(lUL,fGM)
}
lUL.wxXCkey=1
_(oZK,oTL)
}
oZK.wxXCkey=1
_(oFK,hYK)
var oZM=_n('com-pgy-square-v3')
_rz(z,oZM,'square',106,e,s,gg)
_(oFK,oZM)
var xGK=_v()
_(oFK,xGK)
if(_oz(z,107,e,s,gg)){xGK.wxVkey=1
var l1M=_mz(z,'com-pgy-noticebar-v3',['notices',108,'rewardConfig',1,'rewardType',2],[],e,s,gg)
_(xGK,l1M)
}
var oHK=_v()
_(oFK,oHK)
if(_oz(z,111,e,s,gg)){oHK.wxVkey=1
var a2M=_mz(z,'com-pgy-protocol-layer',['bind:closePGYModal',112,'class',1,'options',2,'rewardConfig',3],[],e,s,gg)
_(oHK,a2M)
}
var fIK=_v()
_(oFK,fIK)
if(_oz(z,116,e,s,gg)){fIK.wxVkey=1
var t3M=_mz(z,'com-home-setting-modal-v3',['bindcloseSettingModal',117,'bindswitchSubscribe',1,'isSubscribe',2,'rewardConfig',3,'rewardType',4],[],e,s,gg)
_(fIK,t3M)
}
xGK.wxXCkey=1
xGK.wxXCkey=3
oHK.wxXCkey=1
oHK.wxXCkey=3
fIK.wxXCkey=1
fIK.wxXCkey=3
_(r,oFK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-home-pigcoins-v3/index.wxml'] = [$gwx87_XC_12, './fup-cashback/com-home-pigcoins-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-home-pigcoins-v3/index.wxml'] = $gwx87_XC_12( './fup-cashback/com-home-pigcoins-v3/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-home-pigcoins-v3/index.wxss'] = setCssToHead([".",[1],"_T{position:relative}\n.",[1],"_Sc{line-height:1}\n.",[1],"_b{padding:0 ",[0,30],"}\n.",[1],"_Tc{height:",[0,186],"}\n.",[1],"_Uc{width:",[0,168],"}\n.",[1],"_Vc{height:",[0,152],"}\n.",[1],"_s{position:absolute}\n.",[1],"_I{left:",[0,60],"}\n.",[1],"_Wc{bottom:",[0,0],"}\n.",[1],"_Xc{width:",[0,16],"}\n.",[1],"_Yc{height:",[0,16],"}\n.",[1],"_Zc{border-radius:",[0,4],"}\n.",[1],"_ad{transform:rotate(-45deg) translateY(-55%)}\n.",[1],"_m{left:0}\n.",[1],"_ga{top:50%}\n.",[1],"_Ea{background-image:linear-gradient(133deg,#ff7d29,#ff2d47)}\n.",[1],"_W{border-radius:",[0,30],"}\n.",[1],"_n{width:100%}\n.",[1],"_Ca{color:#fff}\n.",[1],"_U{margin-bottom:",[0,48],"}\n.",[1],"_bd{height:",[0,238],"}\n.",[1],"_cd{padding:",[0,36]," ",[0,36]," ",[0,42],"}\n.",[1],"_c{display:flex}\n.",[1],"_dd{flex-direction:column}\n.",[1],"_X{box-sizing:border-box}\n.",[1],"_ed{top:",[0,30],"}\n.",[1],"_fd{right:",[0,36],"}\n.",[1],"_gd{width:",[0,130],"}\n.",[1],"_hd{height:",[0,44],"}\n.",[1],"_id{border-radius:",[0,22],"}\n.",[1],"_R{align-items:center}\n.",[1],"_S{justify-content:center}\n.",[1],"_K{color:#fff}\n.",[1],"_jd{background-image:url(https://p0.meituan.net/ingee/955113493c59bf34d558d91bd4ab14131292.png)}\n.",[1],"_kd{background-size:100% 100%}\n.",[1],"_ld{background-repeat:no-repeat}\n.",[1],"_E{font-weight:400}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_ta{font-size:",[0,22],"}\n.",[1],"_md{height:",[0,32],"}\n.",[1],"_nd{line-height:",[0,32],"}\n.",[1],"_od{margin-top:",[0,12],"}\n.",[1],"_pd{margin-bottom:",[0,12],"}\n.",[1],"_pb{height:",[0,72],"}\n.",[1],"_Q{flex-direction:row}\n.",[1],"_wb{font-family:MEITUANTYPE-BOLD}\n.",[1],"_h{font-weight:700}\n.",[1],"_qd{font-size:",[0,72],"}\n.",[1],"_rd{line-height:",[0,72],"}\n.",[1],"_sd{width:",[0,26],"}\n.",[1],"_td{height:",[0,26],"}\n.",[1],"_ud{margin-left:",[0,18],"}\n.",[1],"_vd{margin-left:",[0,37],"}\n.",[1],"_Ba{font-weight:600}\n.",[1],"_Jb{font-family:PingFangSC-Semibold}\n.",[1],"_wd{width:",[0,18],"}\n.",[1],"_xd{height:",[0,18],"}\n.",[1],"_yd{margin-left:",[0,8],"}\n.",[1],"_zd{flex:1}\n.",[1],"_Ad{justify-content:flex-end}\n.",[1],"_Bd{margin-left:",[0,40],"}\n.",[1],"_J{font-size:",[0,20],"}\n.",[1],"_Cd{text-align:right}\n.",[1],"_o{height:100%}\n.",[1],"_Dd{animation:transformCoinY 1.4s ease-in-out infinite}\n.",[1],"_Ed{background:#ff7030}\n.",[1],"_Fd{border-top:1px solid hsla(0,0%,100%,.5)}\n.",[1],"_Gd{border-right:1px solid hsla(0,0%,100%,.5)}\n.",[1],"_Hd{transform:rotate(-45deg)}\n.",[1],"_Id{top:",[0,-11],"}\n.",[1],"_Jd{left:",[0,105],"}\n.",[1],"_Kd{right:",[0,30],"}\n.",[1],"_Ld{top:",[0,24],"}\n.",[1],"_Md{width:",[0,56],"}\n.",[1],"_Nd{height:",[0,56],"}\n.",[1],"_Od{width:",[0,110],"}\n.",[1],"_Eb{height:",[0,110],"}\n.",[1],"_ia{will-change:transform}\n.",[1],"_Pd{z-index:6}\n.",[1],"_ab{color:#9b2600}\n.",[1],"_Qd{background-image:url(https://p1.meituan.net/fupcashbackimage/ae2e1bcd1a67f9315e2b95764804ec7145306.png)}\n.",[1],"_Rd{background-size:cover}\n.",[1],"_Sd{width:",[0,91],"}\n.",[1],"_Td{height:",[0,91],"}\n.",[1],"_Ud{bottom:",[0,-26],"}\n.",[1],"_oa{font-family:PingFangSC-Medium}\n.",[1],"_Vd{font-size:",[0,18],"}\n.",[1],"_Wd{letter-spacing:0}\n.",[1],"_y{text-align:center}\n.",[1],"_Xd{line-height:",[0,16],"}\n.",[1],"_na{font-weight:500}\n.",[1],"_Yd{height:",[0,30],"}\n.",[1],"_Qc{line-height:",[0,30],"}\n.",[1],"_Zd{width:",[0,41],"}\n.",[1],"_ae{height:",[0,41],"}\n.",[1],"_be{margin-top:",[0,11],"}\n.",[1],"_ce{background-image:url(https://p0.meituan.net/ingee/fee2286298cb6dd20f5c930ca9afab3c10462.png)}\n.",[1],"_de{background-image:url(https://p0.meituan.net/fupcashbackimage/dd1e1a4bc97b75703bfec4ac100519d314242.png)}\n.",[1],"_ee{width:",[0,21],"}\n.",[1],"_fe{height:",[0,25],"}\n.",[1],"_l{top:0}\n.",[1],"_ge{left:",[0,30],"}\n.",[1],"_Jc{font-size:",[0,26],"}\n.",[1],"_he{margin-bottom:",[0,6],"}\n.",[1],"_ie{font-family:PingFang SC}\n.",[1],"_B{font-size:",[0,24],"}\n.",[1],"_je{opacity:.8}\n.",[1],"_ke{zoom:.58}\n.",[1],"_le{right:",[0,-13],"}\n.",[1],"_me{width:",[0,70],"}\n.",[1],"_ne{background:url(http://p1.meituan.net/travelcube/a929ae83b24466c8c7d9ee415f4db1cd7098.png) no-repeat;background-size:contain}\n.",[1],"_oe{transform-style:preserve-3d}\n.",[1],"_pe{animation:bubble-turn 1s linear .1s 1 alternate}\n.",[1],"_ba{width:",[0,112],"}\n.",[1],"_ca{height:",[0,120],"}\n.",[1],"_da{background:url(http://p0.meituan.net/scarlett/015d0a5344edcfdc1a01a8ca0d4d7a4515642.png);background-repeat:no-repeat;background-size:60% 60%}\n.",[1],"_ea{z-index:1}\n.",[1],"_fa{left:50%}\n.",[1],"_ha{transform-origin:0 0}\n.",[1],"_ja{animation:transformPointer 1.4s ease-in-out infinite}\n.",[1],"_ka{top:70%}\n.",[1],"_qe{top:35%}\n.",[1],"_re{left:85%}\n.",[1],"cashback-home-header-tip{border-radius:",[0,24],";box-sizing:border-box;color:#191919;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;left:",[0,254],";letter-spacing:1px;line-height:",[0,28],";padding:",[0,20]," ",[0,26],";position:absolute;position:relative;top:",[0,58],";width:",[0,350],"}\n.",[1],"cashback-home-header-gray{background-color:#f5f5f5}\n.",[1],"cashback-home-header-red{background-color:#fff0e9}\n.",[1],"cashback-no-margin{margin-bottom:",[0,0],"}\n.",[1],"cashback-home-content-coins{background-image:linear-gradient(133deg,#ff7d29,#ff2d47);border:1px solid hsla(0,0%,100%,.5);border-radius:",[0,30],";box-sizing:border-box;height:",[0,171],";margin-top:",[0,-14],";position:relative;width:100%}\n@keyframes transformCoinY{0%{transform:translateY(0)}\n50%{transform:translateY(",[0,-5],")}\nto{transform:translateY(0)}\n}.",[1],"masked-bubble{backface-visibility:hidden;-webkit-backface-visibility:hidden;background:url(https://p1.meituan.net/fupcashbackimage/ae2e1bcd1a67f9315e2b95764804ec7145306.png) no-repeat;background-size:cover;border-radius:50%;overflow:hidden;transform:translateZ(0);-webkit-transform:translateZ(0)}\n.",[1],"bubble-icon-coin{margin-left:",[0,-9],"}\n.",[1],"subscibe-icon{background:url(http://p0.meituan.net/scarlett/799ecd8047ab30f0b6cbb3df14f5471e1653.png) 50% no-repeat;background-size:contain;height:",[0,28],";margin:0 auto ",[0,4],";width:",[0,36],"}\n.",[1],"coin-item-gold{background:url(https://p0.meituan.net/ingee/99983632717c217f7d767d6c5b981c3214476.png) no-repeat;background-size:cover;color:#9b2600}\n.",[1],"coin-item-red{background:url(http://p1.meituan.net/scarlett/a5e09b24428238fdd41bdf190b5d631826682.png) no-repeat;background-size:cover;color:#fff2b4}\n.",[1],"hidden-coin{display:none;opacity:0;visibility:hidden}\n.",[1],"add-coin{opacity:0}\n.",[1],"masked{backface-visibility:hidden;-webkit-backface-visibility:hidden;background:url(http://p1.meituan.net/scarlett/5cae8ff8148ea7ab722dc63424e3e35223769.png) no-repeat;background-size:cover;border-radius:50%;overflow:hidden;transform:translateZ(0);-webkit-transform:translateZ(0)}\n.",[1],"marked-coin-highlight{background:url(http://p0.meituan.net/scarlett/ad9de02ea8cf1858d389fd15b6bf3a7412722.png);background-repeat:repeat-y;background-size:contain;content:no-close-quote;height:",[0,122],";left:-50%;margin:0;position:absolute;top:-50%;width:",[0,104],";z-index:10}\n@keyframes transformPointer{0%{transform:scale(1)}\n50%{transform:scale(1.2) translateY(",[0,5],") translateX(",[0,5],")}\nto{transform:scale(1)}\n}",],undefined,{path:"./fup-cashback/com-home-pigcoins-v3/index.wxss"});
}$gwx87_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_13 || [];
function gz$gwx87_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_j _k _l _m _n _o _p -a'])
Z([3,'-b'])
Z([3,'closeModal'])
Z([3,'_q _r _s _t _l _u _v'])
Z([3,'-c'])
Z([3,'-d'])
Z([3,'-e'])
Z([3,'接收获奖和周月总结消息推送'])
Z([3,'switchSubscribe'])
Z([a,[3,'-f '],[[2,'?:'],[[7],[3,'status']],[1,'subscribe-icon'],[1,'unsubscribe-icon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_13=true;
var x=['./fup-cashback/com-home-setting-modal-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_13_1()
var b5M=_n('view')
_rz(z,b5M,'class',0,e,s,gg)
var o6M=_n('view')
_rz(z,o6M,'class',1,e,s,gg)
var x7M=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
_(o6M,x7M)
var o8M=_n('view')
_rz(z,o8M,'class',4,e,s,gg)
var f9M=_n('view')
_rz(z,f9M,'class',5,e,s,gg)
var c0M=_n('text')
_rz(z,c0M,'class',6,e,s,gg)
var hAN=_oz(z,7,e,s,gg)
_(c0M,hAN)
_(f9M,c0M)
var oBN=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
_(f9M,oBN)
_(o8M,f9M)
_(o6M,o8M)
_(b5M,o6M)
_(r,b5M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-home-setting-modal-v3/index.wxml'] = [$gwx87_XC_13, './fup-cashback/com-home-setting-modal-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-home-setting-modal-v3/index.wxml'] = $gwx87_XC_13( './fup-cashback/com-home-setting-modal-v3/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-home-setting-modal-v3/index.wxss'] = setCssToHead([".",[1],"_j{z-index:10}\n.",[1],"_k{position:fixed}\n.",[1],"_l{top:0}\n.",[1],"_m{left:0}\n.",[1],"_n{width:100%}\n.",[1],"_o{height:100%}\n.",[1],"_p{background:rgba(0,0,0,.8)}\n.",[1],"_q{width:",[0,60],"}\n.",[1],"_r{height:",[0,60],"}\n.",[1],"_s{position:absolute}\n.",[1],"_t{background:url(https://p0.meituan.net/ingee/12748429fa5ccb01bef4d9baa3e376fe4810.png) no-repeat;background-size:100%}\n.",[1],"_u{right:0}\n.",[1],"_v{z-index:99}\n.",[1],"-a .",[1],"-b{left:50%;position:absolute;top:45%;transform:translate(-50%,-50%);-webkit-transform:translate(-50%,-50%)}\n.",[1],"-a .",[1],"-c{background:url(https://p0.meituan.net/ingee/6880e7b69289d4ae97580a847faf4d79366215.png) no-repeat;background-size:contain;height:",[0,914],";margin:0 auto;overflow:hidden;position:relative;text-align:center;width:",[0,560],"}\n.",[1],"-a .",[1],"-c .",[1],"-d{align-items:center;background:#fff;border-radius:",[0,24],";box-sizing:border-box;display:flex;flex-direction:row;height:",[0,72],";justify-content:space-between;margin:",[0,233]," ",[0,46]," 0;padding:0 ",[0,24],"}\n.",[1],"-a .",[1],"-c .",[1],"-d .",[1],"-e{color:rgba(0,0,0,.9);font-family:PingFangSC-Semibold;font-size:",[0,26],";font-weight:600}\n.",[1],"-a .",[1],"-c .",[1],"-d .",[1],"-f{height:",[0,40],";width:",[0,67],"}\n.",[1],"-a .",[1],"-c .",[1],"-d .",[1],"subscribe-icon{background:url(https://p0.meituan.net/ingee/389be1c572babc835a0e0e268af6c6412257.png);background-repeat:no-repeat;background-size:contain}\n.",[1],"-a .",[1],"-c .",[1],"-d .",[1],"unsubscribe-icon{background:url(https://p0.meituan.net/ingee/924f0f58e64f8830f8de9fd911e3a05a2389.png);background-repeat:no-repeat;background-size:contain}\n",],undefined,{path:"./fup-cashback/com-home-setting-modal-v3/index.wxss"});
}$gwx87_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_14 || [];
function gz$gwx87_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_k _l _Ab _n _Xk _j -da'])
Z([3,'-ea'])
Z([3,'-fa'])
Z([a,[[6],[[7],[3,'modalInfo']],[3,'title']]])
Z([3,'-ga'])
Z([a,[[6],[[7],[3,'modalInfo']],[3,'desc']]])
Z([3,'btnCick'])
Z([3,'-ha'])
Z([a,[[6],[[7],[3,'modalInfo']],[3,'buttonText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_14=true;
var x=['./fup-cashback/com-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_14_1()
var oDN=_n('view')
_rz(z,oDN,'class',0,e,s,gg)
var lEN=_n('view')
_rz(z,lEN,'class',1,e,s,gg)
var aFN=_n('view')
_rz(z,aFN,'class',2,e,s,gg)
var tGN=_oz(z,3,e,s,gg)
_(aFN,tGN)
_(lEN,aFN)
var eHN=_n('view')
_rz(z,eHN,'class',4,e,s,gg)
var bIN=_oz(z,5,e,s,gg)
_(eHN,bIN)
_(lEN,eHN)
var oJN=_mz(z,'view',['catchtap',6,'class',1],[],e,s,gg)
var xKN=_oz(z,8,e,s,gg)
_(oJN,xKN)
_(lEN,oJN)
_(oDN,lEN)
_(r,oDN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-modal/index.wxml'] = [$gwx87_XC_14, './fup-cashback/com-modal/index.wxml'];else __wxAppCode__['fup-cashback/com-modal/index.wxml'] = $gwx87_XC_14( './fup-cashback/com-modal/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-modal/index.wxss'] = setCssToHead([".",[1],"_k{position:fixed}\n.",[1],"_l{top:0}\n.",[1],"_Ab{bottom:0}\n.",[1],"_n{width:100%}\n.",[1],"_Xk{background:rgba(34,34,34,.55)}\n.",[1],"_j{z-index:10}\n.",[1],"-da .",[1],"-ea{background:#fff;border-radius:",[0,24],";height:",[0,390],";margin:0 auto;overflow:hidden;position:relative;top:30%;width:",[0,600],"}\n.",[1],"-da .",[1],"-ea .",[1],"-fa{font-family:PingFang-SC-Medium;font-size:",[0,44],";font-weight:500;margin-top:",[0,61],";text-align:center}\n.",[1],"-da .",[1],"-ea .",[1],"-fa,.",[1],"-da .",[1],"-ea .",[1],"-ga{color:#000;letter-spacing:0;opacity:.9}\n.",[1],"-da .",[1],"-ea .",[1],"-ga{font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,40],";margin:",[0,27]," ",[0,48]," ",[0,52],";text-align:left}\n.",[1],"-da .",[1],"-ea .",[1],"-ha{background:#ffd100;border-radius:",[0,18],";color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600;height:",[0,90],";line-height:",[0,90],";margin:0 auto;text-align:center;width:",[0,530],"}\n",],undefined,{path:"./fup-cashback/com-modal/index.wxss"});
}$gwx87_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_15 || [];
function gz$gwx87_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cube-container'])
Z([[6],[[7],[3,'cubeData']],[3,'length']])
Z([3,'_f _g _h _i'])
Z([3,'精选活动'])
Z([3,'_a _b _c _d _e'])
Z([3,'none'])
Z([3,'false'])
Z([[7],[3,'cubeData']])
Z([[7],[3,'index']])
Z([3,'handleClickImg'])
Z([3,'cube-item'])
Z(z[8])
Z([[7],[3,'item']])
Z(z[8])
Z(z[12])
Z([[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'img']])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_15=true;
var x=['./fup-cashback/com-pgy-cube/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_15_1()
var fMN=_n('view')
_rz(z,fMN,'class',0,e,s,gg)
var cNN=_v()
_(fMN,cNN)
if(_oz(z,1,e,s,gg)){cNN.wxVkey=1
var hON=_n('view')
_rz(z,hON,'class',2,e,s,gg)
var oPN=_oz(z,3,e,s,gg)
_(hON,oPN)
_(cNN,hON)
}
var cQN=_mz(z,'view',['class',4,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var oRN=_v()
_(cQN,oRN)
var lSN=function(tUN,aTN,eVN,gg){
var oXN=_mz(z,'view',['bindtap',9,'class',1,'data-index',2,'data-item',3],[],tUN,aTN,gg)
var xYN=_v()
_(oXN,xYN)
if(_oz(z,15,tUN,aTN,gg)){xYN.wxVkey=1
var oZN=_n('image')
_rz(z,oZN,'src',16,tUN,aTN,gg)
_(xYN,oZN)
}
xYN.wxXCkey=1
xYN.wxXCkey=3
_(eVN,oXN)
return eVN
}
oRN.wxXCkey=4
_2z(z,7,lSN,e,s,gg,oRN,'item','index','{{index}}')
_(fMN,cQN)
cNN.wxXCkey=1
_(r,fMN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-cube/index.wxml'] = [$gwx87_XC_15, './fup-cashback/com-pgy-cube/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-cube/index.wxml'] = $gwx87_XC_15( './fup-cashback/com-pgy-cube/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-pgy-cube/index.wxss'] = setCssToHead([".",[1],"_a{margin:0}\n.",[1],"_b{padding:0 ",[0,30],"}\n.",[1],"_c{display:flex}\n.",[1],"_d{justify-content:space-between}\n.",[1],"_e{flex-flow:wrap}\n.",[1],"_f{line-height:",[0,45],"}\n.",[1],"_g{padding:",[0,0]," 0 ",[0,24]," ",[0,32],"}\n.",[1],"_h{font-weight:700}\n.",[1],"_i{font-size:",[0,32],"}\n.",[1],"cube-item{display:inline-block;height:",[0,170],";margin-bottom:",[0,24],";width:",[0,336],"}\n.",[1],"cube-item wx-image{border-radius:",[0,30],";height:",[0,170],";width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./fup-cashback/com-pgy-cube/index.wxss:1:287)",{path:"./fup-cashback/com-pgy-cube/index.wxss"});
}$gwx87_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_16 || [];
function gz$gwx87_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'diamondData']],[3,'length']])
Z([3,'_w _c _x _y -g'])
Z([[7],[3,'diamondData']])
Z([[7],[3,'index']])
Z([3,'handleClick'])
Z([3,'diamond-item'])
Z(z[3])
Z([[7],[3,'item']])
Z(z[3])
Z(z[7])
Z([[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'img']])
Z(z[7])
Z(z[10])
Z([3,'_z _A _B _C _y _D _E'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'title']]])
Z([[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'bubbleTitle']])
Z([3,'_s _F _G _H _I _J _K _L _M _N _O _P _c _Q _R _S'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'bubbleTitle']]])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_16=true;
var x=['./fup-cashback/com-pgy-diamond/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_16_1()
var c2N=_v()
_(r,c2N)
if(_oz(z,0,e,s,gg)){c2N.wxVkey=1
var h3N=_n('view')
_rz(z,h3N,'class',1,e,s,gg)
var o4N=_v()
_(h3N,o4N)
var c5N=function(l7N,o6N,a8N,gg){
var e0N=_mz(z,'view',['bindtap',4,'class',1,'data-index',2,'data-item',3],[],l7N,o6N,gg)
var bAO=_v()
_(e0N,bAO)
if(_oz(z,10,l7N,o6N,gg)){bAO.wxVkey=1
var xCO=_mz(z,'image',['data-item',11,'src',1],[],l7N,o6N,gg)
_(bAO,xCO)
}
var oDO=_n('view')
_rz(z,oDO,'class',13,l7N,o6N,gg)
var fEO=_oz(z,14,l7N,o6N,gg)
_(oDO,fEO)
_(e0N,oDO)
var oBO=_v()
_(e0N,oBO)
if(_oz(z,15,l7N,o6N,gg)){oBO.wxVkey=1
var cFO=_n('view')
_rz(z,cFO,'class',16,l7N,o6N,gg)
var hGO=_oz(z,17,l7N,o6N,gg)
_(cFO,hGO)
_(oBO,cFO)
}
bAO.wxXCkey=1
bAO.wxXCkey=3
oBO.wxXCkey=1
_(a8N,e0N)
return a8N
}
o4N.wxXCkey=4
_2z(z,2,c5N,e,s,gg,o4N,'item','index','{{index}}')
_(c2N,h3N)
}
c2N.wxXCkey=1
c2N.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-diamond/index.wxml'] = [$gwx87_XC_16, './fup-cashback/com-pgy-diamond/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-diamond/index.wxml'] = $gwx87_XC_16( './fup-cashback/com-pgy-diamond/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-pgy-diamond/index.wxss'] = setCssToHead([".",[1],"_w{margin:0 ",[0,30]," ",[0,60],"}\n.",[1],"_c{display:flex}\n.",[1],"_x{justify-content:space-around}\n.",[1],"_y{text-align:center}\n.",[1],"_z{margin-top:",[0,14],"}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_B{font-size:",[0,24],"}\n.",[1],"_C{color:#222}\n.",[1],"_D{line-height:",[0,24],"}\n.",[1],"_E{font-weight:400}\n.",[1],"_s{position:absolute}\n.",[1],"_F{height:",[0,36],"}\n.",[1],"_G{padding:",[0,0]," ",[0,12],"}\n.",[1],"_H{top:",[0,-15],"}\n.",[1],"_I{left:",[0,60],"}\n.",[1],"_J{font-size:",[0,20],"}\n.",[1],"_K{color:#fff}\n.",[1],"_L{line-height:",[0,36],"}\n.",[1],"_M{font-weight:700}\n.",[1],"_N{background:#ff4c41}\n.",[1],"_O{border-radius:",[0,22]," ",[0,22]," ",[0,22]," ",[0,2],"}\n.",[1],"_P{white-space:nowrap}\n.",[1],"_Q{flex-direction:row}\n.",[1],"_R{align-items:center}\n.",[1],"_S{justify-content:center}\n.",[1],"diamond-item{display:inline-block;position:relative}\n.",[1],"-g wx-image{border-radius:50%;height:",[0,84],";width:",[0,84],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./fup-cashback/com-pgy-diamond/index.wxss:1:617)",{path:"./fup-cashback/com-pgy-diamond/index.wxss"});
}$gwx87_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_17 || [];
function gz$gwx87_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'newData']],[3,'length']])
Z([3,'_T _U _V _W _X _Y _Z'])
Z([3,'_c _R _Oa _Pa -h'])
Z([[7],[3,'isTuanCoin']])
Z([3,'_Qa _Ra _Sa _Ta _Ua _Va'])
Z([3,'赚美团币'])
Z([[2,'!'],[[7],[3,'isTuanCoin']]])
Z([3,'-i _M _Wa _Xa _Ya'])
Z(z[6])
Z([3,'_A _Za _va _J _ab _bb'])
Z([3,'使用美团支付可抵现'])
Z([3,'_c _T _aa'])
Z([[7],[3,'newData']])
Z([3,'id'])
Z([3,'taskClicked'])
Z([3,'pgy-components-independent-task'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[16])
Z(z[17])
Z([[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'rewardValue']])
Z([3,'task-item'])
Z([3,'pgy-independent-task-content'])
Z([3,'_na _oa _pa _qa _ra _sa _la _ma _P'])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'sliceStr']],[[5],[[5],[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'title']]],[1,9]]]])
Z([3,'_E _A _ta _ua _va _wa _la _ma _P'])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'sliceStr']],[[5],[[5],[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'subtitle']]],[1,14]]]])
Z(z[20])
Z([3,'_xa _ya _za _c _S _R _Aa _ta _Ba _Ca _W _Da _Ea _T'])
Z([a,[3,'+'],[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'rewardValue']],[[2,'?:'],[[7],[3,'isTuanCoin']],[1,''],[1,'元']]])
Z([[2,'==='],[[7],[3,'currentPointerType']],[[2,'+'],[1,'task-card-'],[[7],[3,'index']]]])
Z([3,'_ba _ca _da _s _ea _fa _ga _ha _ia _ja _ka'])
Z([[2,'<'],[[6],[[7],[3,'newData']],[3,'length']],[1,2]])
Z([3,'_Fa _Ga _Ha _Ia _y _E _A _ta _Ja _Ka _La _Ma _Na _X'])
Z([3,'更多任务明日更新'])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_17=true;
var x=['./fup-cashback/com-pgy-independent-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_17_1()
var cIO=_v()
_(r,cIO)
if(_oz(z,0,e,s,gg)){cIO.wxVkey=1
var oJO=_n('view')
_rz(z,oJO,'class',1,e,s,gg)
var lKO=_n('view')
_rz(z,lKO,'class',2,e,s,gg)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,3,e,s,gg)){aLO.wxVkey=1
var bOO=_n('view')
_rz(z,bOO,'class',4,e,s,gg)
var oPO=_oz(z,5,e,s,gg)
_(bOO,oPO)
_(aLO,bOO)
}
var tMO=_v()
_(lKO,tMO)
if(_oz(z,6,e,s,gg)){tMO.wxVkey=1
var xQO=_n('view')
_rz(z,xQO,'class',7,e,s,gg)
_(tMO,xQO)
}
var eNO=_v()
_(lKO,eNO)
if(_oz(z,8,e,s,gg)){eNO.wxVkey=1
var oRO=_n('view')
_rz(z,oRO,'class',9,e,s,gg)
var fSO=_oz(z,10,e,s,gg)
_(oRO,fSO)
_(eNO,oRO)
}
aLO.wxXCkey=1
tMO.wxXCkey=1
eNO.wxXCkey=1
_(oJO,lKO)
var cTO=_n('view')
_rz(z,cTO,'class',11,e,s,gg)
var oVO=_v()
_(cTO,oVO)
var cWO=function(lYO,oXO,aZO,gg){
var e2O=_mz(z,'view',['bindtap',14,'class',1,'data-index',2,'data-item',3],[],lYO,oXO,gg)
var b3O=_v()
_(e2O,b3O)
if(_oz(z,20,lYO,oXO,gg)){b3O.wxVkey=1
var o4O=_n('view')
_rz(z,o4O,'class',21,lYO,oXO,gg)
var o6O=_n('view')
_rz(z,o6O,'class',22,lYO,oXO,gg)
var f7O=_n('view')
_rz(z,f7O,'class',23,lYO,oXO,gg)
var c8O=_oz(z,24,lYO,oXO,gg)
_(f7O,c8O)
_(o6O,f7O)
var h9O=_n('view')
_rz(z,h9O,'class',25,lYO,oXO,gg)
var o0O=_oz(z,26,lYO,oXO,gg)
_(h9O,o0O)
_(o6O,h9O)
_(o4O,o6O)
var x5O=_v()
_(o4O,x5O)
if(_oz(z,27,lYO,oXO,gg)){x5O.wxVkey=1
var cAP=_n('view')
_rz(z,cAP,'class',28,lYO,oXO,gg)
var lCP=_oz(z,29,lYO,oXO,gg)
_(cAP,lCP)
var oBP=_v()
_(cAP,oBP)
if(_oz(z,30,lYO,oXO,gg)){oBP.wxVkey=1
var aDP=_n('view')
_rz(z,aDP,'class',31,lYO,oXO,gg)
_(oBP,aDP)
}
oBP.wxXCkey=1
_(x5O,cAP)
}
x5O.wxXCkey=1
_(b3O,o4O)
}
b3O.wxXCkey=1
_(aZO,e2O)
return aZO
}
oVO.wxXCkey=2
_2z(z,12,cWO,e,s,gg,oVO,'item','index','id')
var hUO=_v()
_(cTO,hUO)
if(_oz(z,32,e,s,gg)){hUO.wxVkey=1
var tEP=_n('view')
_rz(z,tEP,'class',33,e,s,gg)
var eFP=_oz(z,34,e,s,gg)
_(tEP,eFP)
_(hUO,tEP)
}
hUO.wxXCkey=1
_(oJO,cTO)
_(cIO,oJO)
}
cIO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-independent-v3/index.wxml'] = [$gwx87_XC_17, './fup-cashback/com-pgy-independent-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-independent-v3/index.wxml'] = $gwx87_XC_17( './fup-cashback/com-pgy-independent-v3/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-pgy-independent-v3/index.wxss'] = setCssToHead([".",[1],"_T{position:relative}\n.",[1],"_U{margin-bottom:",[0,48],"}\n.",[1],"_V{background-image:linear-gradient(180deg,#ffe9e1 5%,#ffecdd 64%)}\n.",[1],"_W{border-radius:",[0,30],"}\n.",[1],"_X{box-sizing:border-box}\n.",[1],"_Y{min-height:",[0,182],"}\n.",[1],"_Z{padding:0 ",[0,12]," ",[0,12],"}\n.",[1],"_c{display:flex}\n.",[1],"_aa{z-index:2}\n.",[1],"_ba{width:",[0,112],"}\n.",[1],"_ca{height:",[0,120],"}\n.",[1],"_da{background:url(http://p0.meituan.net/scarlett/015d0a5344edcfdc1a01a8ca0d4d7a4515642.png);background-repeat:no-repeat;background-size:60% 60%}\n.",[1],"_s{position:absolute}\n.",[1],"_ea{z-index:1}\n.",[1],"_fa{left:50%}\n.",[1],"_ga{top:50%}\n.",[1],"_ha{transform-origin:0 0}\n.",[1],"_ia{will-change:transform}\n.",[1],"_ja{animation:transformPointer 1.4s ease-in-out infinite}\n.",[1],"_ka{top:70%}\n.",[1],"_la{overflow:hidden}\n.",[1],"_ma{text-overflow:ellipsis}\n.",[1],"_P{white-space:nowrap}\n.",[1],"_na{font-weight:500}\n.",[1],"_oa{font-family:PingFangSC-Medium}\n.",[1],"_pa{font-size:",[0,28],"}\n.",[1],"_qa{color:#191919}\n.",[1],"_ra{line-height:",[0,28],"}\n.",[1],"_sa{margin-bottom:",[0,14],"}\n.",[1],"_E{font-weight:400}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_ta{font-size:",[0,22],"}\n.",[1],"_ua{color:#999}\n.",[1],"_va{line-height:",[0,22],"}\n.",[1],"_wa{margin-bottom:",[0,62],"}\n.",[1],"_xa{margin:0 auto}\n.",[1],"_ya{width:",[0,146],"}\n.",[1],"_za{height:",[0,53],"}\n.",[1],"_S{justify-content:center}\n.",[1],"_R{align-items:center}\n.",[1],"_Aa{font-family:PingFangSC-Semibold}\n.",[1],"_Ba{font-weight:600}\n.",[1],"_Ca{color:#fff}\n.",[1],"_Da{opacity:.9}\n.",[1],"_Ea{background-image:linear-gradient(133deg,#ff7d29,#ff2d47)}\n.",[1],"_Fa{display:inline-block}\n.",[1],"_Ga{width:",[0,327],"}\n.",[1],"_Ha{height:",[0,265],"}\n.",[1],"_Ia{margin-left:",[0,12],"}\n.",[1],"_y{text-align:center}\n.",[1],"_Ja{color:#9c6a58}\n.",[1],"_Ka{line-height:",[0,265],"}\n.",[1],"_La{background:#fdddc6}\n.",[1],"_Ma{border-radius:",[0,20],"}\n.",[1],"_Na{border:",[0,2]," dashed #fff}\n.",[1],"_Oa{padding:0 0 0 ",[0,24],"}\n.",[1],"_Pa{height:",[0,88],"}\n.",[1],"_Qa{font-family:MFYuanHei}\n.",[1],"_Ra{background-image:linear-gradient(120deg,#ff5344,#ff3876)}\n.",[1],"_Sa{-webkit-background-clip:text}\n.",[1],"_Ta{-webkit-text-fill-color:transparent}\n.",[1],"_Ua{font-size:",[0,34],"}\n.",[1],"_Va{line-height:",[0,34],"}\n.",[1],"_M{font-weight:700}\n.",[1],"_Wa{font-size:",[0,30],"}\n.",[1],"_Xa{font-style:italic}\n.",[1],"_Ya{font-family:MEITUANTYPE-REGULAR}\n.",[1],"_Za{margin-left:",[0,16],"}\n.",[1],"_J{font-size:",[0,20],"}\n.",[1],"_ab{color:#9b2600}\n.",[1],"_bb{opacity:.6}\n@keyframes transformPointer{0%{transform:scale(1)}\n50%{transform:scale(1.2) translateY(",[0,5],") translateX(",[0,5],")}\nto{transform:scale(1)}\n}.",[1],"pgy-components-independent-task{background:#fff;border-radius:",[0,24],";box-sizing:border-box;display:inline-block;height:",[0,265],";opacity:.92;padding:",[0,48]," 0 ",[0,38],";text-align:center;width:",[0,327],"}\n.",[1],"pgy-components-independent-task+.",[1],"pgy-components-independent-task{margin-left:",[0,12],"}\n.",[1],"pgy-components-independent-task:nth-of-type(odd){margin-right:0}\n.",[1],"-h .",[1],"-i{background:url(https://p0.meituan.net/travelcube/51b22482cc7b09bc983df74cabc250525286.png) no-repeat;background-size:contain;height:",[0,31],";width:",[0,126],"}\n",],undefined,{path:"./fup-cashback/com-pgy-independent-v3/index.wxss"});
}$gwx87_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_18 || [];
function gz$gwx87_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'bannerData']],[3,'length']])
Z([3,'_Jb _n _o _c _dd _Mg _cb _X _Ng'])
Z([3,'_c _Q _R _Og'])
Z([3,'_Ba _Jb _i _f _Pg _C'])
Z([3,'每日任务'])
Z([[7],[3,'showDesc']])
Z([3,'_E _A _B _pc _c _Q _R'])
Z([3,'做任务每日可赚'])
Z([3,'_wb _h _B _Qg'])
Z([a,[[7],[3,'totalMoney']]])
Z([3,'元'])
Z([[7],[3,'showData']])
Z([3,'id'])
Z([3,'onImgClick'])
Z([3,'pgy-components-info-banner'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[15])
Z(z[16])
Z([[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'icon']])
Z([3,'_Sg _zc -W'])
Z(z[19])
Z([3,'_Tg _c _dd _d _o _Ug _Vg _Wg _Xg -X'])
Z([[6],[[7],[3,'item']],[3,'contents']])
Z([3,'_pa _Yg _h _he _Zg'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'name']]])
Z(z[23])
Z([3,'_B _Xb _A _E _ua'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'title']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'contents']],[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'button']]])
Z([3,'_xa _ya _za _c _S _R _Aa _ta _Ba _Ca _W _Da _Ea _T'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'button']]])
Z([[2,'==='],[[7],[3,'currentPointerType']],[[2,'+'],[1,'task-list-'],[[7],[3,'index']]]])
Z([3,'_ba _ca _da _s _ea _fa _ga _ha _ia _ja _ka'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'bannerData']],[3,'length']],[1,3]],[[2,'!'],[[7],[3,'showAll']]]])
Z([3,'_y _T _Rg _se _c _Q _R _S'])
Z([3,'onShowAll'])
Z([3,'_E _Be _A _B _ah _gf'])
Z([3,'点击查看更多奖励任务'])
Z(z[36])
Z([3,'_wd _xd'])
Z([3,'https://p1.meituan.net/travelcube/31752f9b1c78cf880b57283609781f61299.png'])
Z([3,'_se'])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_18=true;
var x=['./fup-cashback/com-pgy-infobannertab-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_18_1()
var oHP=_v()
_(r,oHP)
if(_oz(z,0,e,s,gg)){oHP.wxVkey=1
var xIP=_n('view')
_rz(z,xIP,'class',1,e,s,gg)
var fKP=_n('view')
_rz(z,fKP,'class',2,e,s,gg)
var hMP=_n('view')
_rz(z,hMP,'class',3,e,s,gg)
var oNP=_oz(z,4,e,s,gg)
_(hMP,oNP)
_(fKP,hMP)
var cLP=_v()
_(fKP,cLP)
if(_oz(z,5,e,s,gg)){cLP.wxVkey=1
var cOP=_n('view')
_rz(z,cOP,'class',6,e,s,gg)
var oPP=_oz(z,7,e,s,gg)
_(cOP,oPP)
var lQP=_n('view')
_rz(z,lQP,'class',8,e,s,gg)
var aRP=_oz(z,9,e,s,gg)
_(lQP,aRP)
_(cOP,lQP)
var tSP=_oz(z,10,e,s,gg)
_(cOP,tSP)
_(cLP,cOP)
}
cLP.wxXCkey=1
_(xIP,fKP)
var eTP=_v()
_(xIP,eTP)
var bUP=function(xWP,oVP,oXP,gg){
var cZP=_mz(z,'view',['bindtap',13,'class',1,'data-index',2,'data-item',3],[],xWP,oVP,gg)
var h1P=_v()
_(cZP,h1P)
if(_oz(z,19,xWP,oVP,gg)){h1P.wxVkey=1
var c3P=_mz(z,'image',['class',20,'src',1],[],xWP,oVP,gg)
_(h1P,c3P)
}
var o4P=_n('view')
_rz(z,o4P,'class',22,xWP,oVP,gg)
var l5P=_v()
_(o4P,l5P)
if(_oz(z,23,xWP,oVP,gg)){l5P.wxVkey=1
var t7P=_n('view')
_rz(z,t7P,'class',24,xWP,oVP,gg)
var e8P=_oz(z,25,xWP,oVP,gg)
_(t7P,e8P)
_(l5P,t7P)
}
var a6P=_v()
_(o4P,a6P)
if(_oz(z,26,xWP,oVP,gg)){a6P.wxVkey=1
var b9P=_n('view')
_rz(z,b9P,'class',27,xWP,oVP,gg)
var o0P=_oz(z,28,xWP,oVP,gg)
_(b9P,o0P)
_(a6P,b9P)
}
l5P.wxXCkey=1
a6P.wxXCkey=1
_(cZP,o4P)
var o2P=_v()
_(cZP,o2P)
if(_oz(z,29,xWP,oVP,gg)){o2P.wxVkey=1
var xAQ=_n('view')
_rz(z,xAQ,'class',30,xWP,oVP,gg)
var fCQ=_oz(z,31,xWP,oVP,gg)
_(xAQ,fCQ)
var oBQ=_v()
_(xAQ,oBQ)
if(_oz(z,32,xWP,oVP,gg)){oBQ.wxVkey=1
var cDQ=_n('view')
_rz(z,cDQ,'class',33,xWP,oVP,gg)
_(oBQ,cDQ)
}
oBQ.wxXCkey=1
_(o2P,xAQ)
}
h1P.wxXCkey=1
h1P.wxXCkey=3
o2P.wxXCkey=1
_(oXP,cZP)
return oXP
}
eTP.wxXCkey=4
_2z(z,11,bUP,e,s,gg,eTP,'item','index','id')
var oJP=_v()
_(xIP,oJP)
if(_oz(z,34,e,s,gg)){oJP.wxVkey=1
var hEQ=_n('view')
_rz(z,hEQ,'class',35,e,s,gg)
var oFQ=_mz(z,'view',['bindtap',36,'class',1],[],e,s,gg)
var cGQ=_oz(z,38,e,s,gg)
_(oFQ,cGQ)
_(hEQ,oFQ)
var oHQ=_mz(z,'image',['bindtap',39,'class',1,'src',2],[],e,s,gg)
_(hEQ,oHQ)
_(oJP,hEQ)
}
else{oJP.wxVkey=2
var lIQ=_n('view')
_rz(z,lIQ,'class',42,e,s,gg)
_(oJP,lIQ)
}
oJP.wxXCkey=1
oJP.wxXCkey=3
_(oHP,xIP)
}
oHP.wxXCkey=1
oHP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-infobannertab-v3/index.wxml'] = [$gwx87_XC_18, './fup-cashback/com-pgy-infobannertab-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-infobannertab-v3/index.wxml'] = $gwx87_XC_18( './fup-cashback/com-pgy-infobannertab-v3/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-pgy-infobannertab-v3/index.wxss'] = setCssToHead([".",[1],"_Jb{font-family:PingFangSC-Semibold}\n.",[1],"_n{width:100%}\n.",[1],"_o{height:100%}\n.",[1],"_c{display:flex}\n.",[1],"_dd{flex-direction:column}\n.",[1],"_Mg{margin-top:",[0,24],"}\n.",[1],"_cb{font-size:0}\n.",[1],"_X{box-sizing:border-box}\n.",[1],"_Ng{background:#fff}\n.",[1],"_Q{flex-direction:row}\n.",[1],"_R{align-items:center}\n.",[1],"_Og{margin-bottom:",[0,24],"}\n.",[1],"_Ba{font-weight:600}\n.",[1],"_i{font-size:",[0,32],"}\n.",[1],"_f{line-height:",[0,45],"}\n.",[1],"_Pg{margin-right:",[0,18],"}\n.",[1],"_C{color:#222}\n.",[1],"_E{font-weight:400}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_B{font-size:",[0,24],"}\n.",[1],"_pc{color:#999}\n.",[1],"_wb{font-family:MEITUANTYPE-BOLD}\n.",[1],"_h{font-weight:700}\n.",[1],"_Qg{color:#fa543e}\n.",[1],"_y{text-align:center}\n.",[1],"_T{position:relative}\n.",[1],"_Rg{margin-top:",[0,30],"}\n.",[1],"_se{margin-bottom:",[0,60],"}\n.",[1],"_ba{width:",[0,112],"}\n.",[1],"_ca{height:",[0,120],"}\n.",[1],"_da{background:url(http://p0.meituan.net/scarlett/015d0a5344edcfdc1a01a8ca0d4d7a4515642.png);background-repeat:no-repeat;background-size:60% 60%}\n.",[1],"_s{position:absolute}\n.",[1],"_ea{z-index:1}\n.",[1],"_fa{left:50%}\n.",[1],"_ga{top:50%}\n.",[1],"_ha{transform-origin:0 0}\n.",[1],"_ia{will-change:transform}\n.",[1],"_ja{animation:transformPointer 1.4s ease-in-out infinite}\n.",[1],"_ka{top:70%}\n.",[1],"_Sg{width:",[0,92],"}\n.",[1],"_zc{height:",[0,92],"}\n.",[1],"_Tg{flex:1 1 0}\n.",[1],"_d{justify-content:space-between}\n.",[1],"_Ug{margin-left:",[0,30],"}\n.",[1],"_Vg{padding:",[0,3]," 0}\n.",[1],"_Wg{max-width:",[0,380],"}\n.",[1],"_Xg{text-align:left}\n.",[1],"_pa{font-size:",[0,28],"}\n.",[1],"_Yg{line-height:",[0,40],"}\n.",[1],"_he{margin-bottom:",[0,6],"}\n.",[1],"_Zg{color:rgba(0,0,0,.9)}\n.",[1],"_Xb{line-height:",[0,33],"}\n.",[1],"_ua{color:#999}\n.",[1],"_xa{margin:0 auto}\n.",[1],"_ya{width:",[0,146],"}\n.",[1],"_za{height:",[0,53],"}\n.",[1],"_S{justify-content:center}\n.",[1],"_Aa{font-family:PingFangSC-Semibold}\n.",[1],"_ta{font-size:",[0,22],"}\n.",[1],"_Ca{color:#fff}\n.",[1],"_W{border-radius:",[0,30],"}\n.",[1],"_Da{opacity:.9}\n.",[1],"_Ea{background-image:linear-gradient(133deg,#ff7d29,#ff2d47)}\n.",[1],"_lb{transform:translate(-50%,-50%)}\n.",[1],"_Be{opacity:.5}\n.",[1],"_ah{color:rgba(0,0,0,.7)}\n.",[1],"_gf{margin-right:",[0,8],"}\n.",[1],"_wd{width:",[0,18],"}\n.",[1],"_xd{height:",[0,18],"}\n.",[1],"pgy-components-info-banner{align-items:center;border:",[0,1]," solid rgba(255,84,43,.2);border-radius:",[0,18],";box-sizing:border-box;display:flex;font-size:0;height:",[0,146],";padding:",[0,37]," ",[0,36],";position:relative}\n.",[1],"pgy-components-info-banner+.",[1],"pgy-components-info-banner{margin-top:",[0,18],"}\n@keyframes transformPointer{0%{transform:scale(1)}\n50%{transform:scale(1.2) translateY(",[0,5],") translateX(",[0,5],")}\nto{transform:scale(1)}\n}.",[1],"-W wx-img{width:100%}\n.",[1],"-X wx-p{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./fup-cashback/com-pgy-infobannertab-v3/index.wxss:1:2127)",{path:"./fup-cashback/com-pgy-infobannertab-v3/index.wxss"});
}$gwx87_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_19 || [];
function gz$gwx87_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_Tf _X _Uf _Vf _Wf _c _Q _R _b _d'])
Z([a,[3,'background-color: '],[[2,'||'],[[6],[[7],[3,'colorConfig']],[3,'color']],[1,'#f5f5f5']]])
Z([3,'_c _Q _R _Uf _Xf _la'])
Z([3,'cashback-home-notice-content-swiper-content'])
Z([[7],[3,'lists']])
Z([3,'id'])
Z([3,'onClick'])
Z([3,'cashback-home-notice-content-swiper'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[8])
Z(z[9])
Z([3,'_Yf _la'])
Z([3,'_E _T _Fa'])
Z([a,[3,'cashback-home-notice-content-text-'],[[6],[[7],[3,'item']],[3,'_id']]])
Z([[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'contents']]])
Z([3,'_P _A _Fa _ta _Zf _C _of _T'])
Z([a,[3,'color: '],[[2,'||'],[[6],[[7],[3,'colorConfig']],[3,'textColor']],[1,'#222222']]])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'text']]])
Z([3,'_yd _ag _bg _Fe'])
Z([3,'https://p0.meituan.net/ingee/46afd1c0dd833845b77d521f5203c0b4450.png'])
Z([3,'onclose'])
Z([3,'_o _q _Fe _c _Q _R _Ad -P'])
Z([3,'https://p0.meituan.net/ingee/4dd0d294f2f072e90c095ebd208700c8528.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_19=true;
var x=['./fup-cashback/com-pgy-noticebar-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_19_1()
var tKQ=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var eLQ=_n('view')
_rz(z,eLQ,'class',2,e,s,gg)
var bMQ=_n('view')
_rz(z,bMQ,'class',3,e,s,gg)
var oNQ=_v()
_(bMQ,oNQ)
var xOQ=function(fQQ,oPQ,cRQ,gg){
var oTQ=_mz(z,'view',['bindtap',6,'class',1,'data-index',2,'data-item',3],[],fQQ,oPQ,gg)
var cUQ=_n('view')
_rz(z,cUQ,'class',12,fQQ,oPQ,gg)
var oVQ=_mz(z,'view',['class',13,'id',1],[],fQQ,oPQ,gg)
var lWQ=_v()
_(oVQ,lWQ)
if(_oz(z,15,fQQ,oPQ,gg)){lWQ.wxVkey=1
var aXQ=_mz(z,'view',['class',16,'style',1],[],fQQ,oPQ,gg)
var tYQ=_oz(z,18,fQQ,oPQ,gg)
_(aXQ,tYQ)
_(lWQ,aXQ)
}
lWQ.wxXCkey=1
_(cUQ,oVQ)
_(oTQ,cUQ)
var eZQ=_mz(z,'image',['class',19,'src',1],[],fQQ,oPQ,gg)
_(oTQ,eZQ)
_(cRQ,oTQ)
return cRQ
}
oNQ.wxXCkey=4
_2z(z,4,xOQ,e,s,gg,oNQ,'item','index','id')
_(eLQ,bMQ)
_(tKQ,eLQ)
var b1Q=_mz(z,'view',['bindtap',21,'class',1],[],e,s,gg)
var o2Q=_n('image')
_rz(z,o2Q,'src',23,e,s,gg)
_(b1Q,o2Q)
_(tKQ,b1Q)
_(r,tKQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-noticebar-v3/index.wxml'] = [$gwx87_XC_19, './fup-cashback/com-pgy-noticebar-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-noticebar-v3/index.wxml'] = $gwx87_XC_19( './fup-cashback/com-pgy-noticebar-v3/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-pgy-noticebar-v3/index.wxss'] = setCssToHead([".",[1],"_Tf{margin:",[0,24]," 0 ",[0,48],"}\n.",[1],"_X{box-sizing:border-box}\n.",[1],"_Uf{height:",[0,62],"}\n.",[1],"_Vf{border-radius:",[0,31],"}\n.",[1],"_Wf{background-color:#f5f5f5}\n.",[1],"_c{display:flex}\n.",[1],"_Q{flex-direction:row}\n.",[1],"_R{align-items:center}\n.",[1],"_b{padding:0 ",[0,30],"}\n.",[1],"_d{justify-content:space-between}\n.",[1],"_Xf{min-height:",[0,62],"}\n.",[1],"_la{overflow:hidden}\n.",[1],"_Yf{max-width:",[0,514],"}\n.",[1],"_E{font-weight:400}\n.",[1],"_T{position:relative}\n.",[1],"_Fa{display:inline-block}\n.",[1],"_P{white-space:nowrap}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_ta{font-size:",[0,22],"}\n.",[1],"_Zf{line-height:",[0,62],"}\n.",[1],"_C{color:#222}\n.",[1],"_of{word-break:keep-all}\n.",[1],"_yd{margin-left:",[0,8],"}\n.",[1],"_ag{width:",[0,20],"}\n.",[1],"_bg{height:",[0,20],"}\n.",[1],"_Fe{flex-shrink:0}\n.",[1],"_o{height:100%}\n.",[1],"_q{width:",[0,60],"}\n.",[1],"_Ad{justify-content:flex-end}\n.",[1],"cashback-home-notice-content-swiper-content{display:flex;flex-direction:column;height:",[0,62],"}\n.",[1],"cashback-home-notice-content-swiper{align-items:center;display:flex;flex-direction:row;height:",[0,62],";min-height:",[0,62],"}\n.",[1],"-P wx-image{height:",[0,20],";width:",[0,20],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./fup-cashback/com-pgy-noticebar-v3/index.wxss:1:871)",{path:"./fup-cashback/com-pgy-noticebar-v3/index.wxss"});
}$gwx87_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_20 || [];
function gz$gwx87_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shouldDisplay']])
Z([3,'_cg _dg _eg _k _m _l'])
Z([3,'close'])
Z([3,'_s _ea _n _o _eb'])
Z([3,'_aa _s _Ab _n _hg _c _dd _X _fg'])
Z([3,'_n _ig _jg'])
Z([[6],[[7],[3,'rewardConfig']],[3,'pgyLogo']])
Z([3,'_T _Pd _n _kg _lg _Rd _c _dd _mg _X'])
Z([3,'_y'])
Z([3,'_ng _og _n'])
Z([3,'heightFix'])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'title']])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'subTitle']])
Z([3,'_od _pg _A _B _D _ab _Wd _E'])
Z([a,[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'subTitle']]])
Z(z[2])
Z([3,'_qg _Yd _s _rg _sg _tg _ug'])
Z([3,'_vg _n _X'])
Z([3,'_n'])
Z([3,'widthFix'])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'img']])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'rulesInfo']])
Z([3,'_wg _xg _yg _zg _pa'])
Z(z[21])
Z([3,'buttonClick'])
Z([3,'_Ag _Bg _Cg _Eb _Dg _kd _Jb _Kb _Ca _y _Ba _Lb _Eg'])
Z([a,[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'buttonText']]])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'protocolInfo']])
Z([3,'_ta _L _E _T _c -S'])
Z([[2,'!'],[[7],[3,'check']]])
Z([3,'_s _Fg _Gg'])
Z([3,'_Hg _Ig _Jg _Rd _A _pa _Ca _Wd _y _Kg _E'])
Z([3,'请先勾选协议'])
Z([3,'_c _d _Lg -Q'])
Z([3,'onCheck'])
Z([3,'-T'])
Z([[7],[3,'check']])
Z([3,'-U'])
Z([3,'-V'])
Z([3,'onClickRule'])
Z(z[27])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_20=true;
var x=['./fup-cashback/com-pgy-protocol-layer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_20_1()
var o4Q=_v()
_(r,o4Q)
if(_oz(z,0,e,s,gg)){o4Q.wxVkey=1
var f5Q=_n('view')
_rz(z,f5Q,'class',1,e,s,gg)
var c6Q=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
_(f5Q,c6Q)
var h7Q=_n('view')
_rz(z,h7Q,'class',4,e,s,gg)
var o8Q=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(h7Q,o8Q)
var c9Q=_n('view')
_rz(z,c9Q,'class',7,e,s,gg)
var aBR=_n('view')
_rz(z,aBR,'class',8,e,s,gg)
var eDR=_mz(z,'image',['class',9,'mode',1,'src',2],[],e,s,gg)
_(aBR,eDR)
var tCR=_v()
_(aBR,tCR)
if(_oz(z,12,e,s,gg)){tCR.wxVkey=1
var bER=_n('view')
_rz(z,bER,'class',13,e,s,gg)
var oFR=_oz(z,14,e,s,gg)
_(bER,oFR)
_(tCR,bER)
}
var xGR=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
_(aBR,xGR)
tCR.wxXCkey=1
_(c9Q,aBR)
var oHR=_n('view')
_rz(z,oHR,'class',17,e,s,gg)
var fIR=_mz(z,'image',['class',18,'mode',1,'src',2],[],e,s,gg)
_(oHR,fIR)
_(c9Q,oHR)
var o0Q=_v()
_(c9Q,o0Q)
if(_oz(z,21,e,s,gg)){o0Q.wxVkey=1
var cJR=_n('view')
_rz(z,cJR,'class',22,e,s,gg)
var hKR=_n('rich-text')
_rz(z,hKR,'nodes',23,e,s,gg)
_(cJR,hKR)
_(o0Q,cJR)
}
var oLR=_mz(z,'view',['bindtap',24,'class',1],[],e,s,gg)
var cMR=_oz(z,26,e,s,gg)
_(oLR,cMR)
_(c9Q,oLR)
var lAR=_v()
_(c9Q,lAR)
if(_oz(z,27,e,s,gg)){lAR.wxVkey=1
var oNR=_n('view')
_rz(z,oNR,'class',28,e,s,gg)
var lOR=_v()
_(oNR,lOR)
if(_oz(z,29,e,s,gg)){lOR.wxVkey=1
var aPR=_n('view')
_rz(z,aPR,'class',30,e,s,gg)
var tQR=_n('view')
_rz(z,tQR,'class',31,e,s,gg)
var eRR=_oz(z,32,e,s,gg)
_(tQR,eRR)
_(aPR,tQR)
_(lOR,aPR)
}
var bSR=_n('view')
_rz(z,bSR,'class',33,e,s,gg)
var oTR=_mz(z,'view',['bindtap',34,'class',1],[],e,s,gg)
var xUR=_v()
_(oTR,xUR)
if(_oz(z,36,e,s,gg)){xUR.wxVkey=1
var oVR=_n('view')
_rz(z,oVR,'class',37,e,s,gg)
_(xUR,oVR)
}
else{xUR.wxVkey=2
var fWR=_n('view')
_rz(z,fWR,'class',38,e,s,gg)
_(xUR,fWR)
}
xUR.wxXCkey=1
_(bSR,oTR)
var cXR=_mz(z,'rich-text',['bindtap',39,'nodes',1],[],e,s,gg)
_(bSR,cXR)
_(oNR,bSR)
lOR.wxXCkey=1
_(lAR,oNR)
}
o0Q.wxXCkey=1
lAR.wxXCkey=1
_(h7Q,c9Q)
_(f5Q,h7Q)
_(o4Q,f5Q)
}
o4Q.wxXCkey=1
o4Q.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-protocol-layer/index.wxml'] = [$gwx87_XC_20, './fup-cashback/com-pgy-protocol-layer/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-protocol-layer/index.wxml'] = $gwx87_XC_20( './fup-cashback/com-pgy-protocol-layer/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-pgy-protocol-layer/index.wxss'] = setCssToHead([".",[1],"_cg{height:100vh}\n.",[1],"_dg{width:100vw}\n.",[1],"_eg{z-index:100}\n.",[1],"_k{position:fixed}\n.",[1],"_m{left:0}\n.",[1],"_l{top:0}\n.",[1],"_s{position:absolute}\n.",[1],"_ea{z-index:1}\n.",[1],"_n{width:100%}\n.",[1],"_o{height:100%}\n.",[1],"_eb{background-color:rgba(0,0,0,.7)}\n.",[1],"_fg{animation:slidein .5s cubic-bezier(.1,.3,.25,1) 1}\n.",[1],"_gg{animation:slideout .5s cubic-bezier(.1,.3,.25,1) 1}\n.",[1],"_aa{z-index:2}\n.",[1],"_Ab{bottom:0}\n.",[1],"_hg{height:auto}\n.",[1],"_c{display:flex}\n.",[1],"_dd{flex-direction:column}\n.",[1],"_X{box-sizing:border-box}\n.",[1],"_ig{height:",[0,243],"}\n.",[1],"_jg{margin-bottom:",[0,-56],"}\n.",[1],"_T{position:relative}\n.",[1],"_Pd{z-index:6}\n.",[1],"_kg{min-height:",[0,920],"}\n.",[1],"_lg{background-image:url(https://p0.meituan.net/mt/c0f088c0e3ef0c2f5d3d723931d72f912521760.png)}\n.",[1],"_Rd{background-size:cover}\n.",[1],"_mg{padding-bottom:",[0,50],"}\n.",[1],"_y{text-align:center}\n.",[1],"_ng{margin-top:",[0,50],"}\n.",[1],"_og{height:",[0,52],"}\n.",[1],"_od{margin-top:",[0,12],"}\n.",[1],"_pg{opacity:.66}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_B{font-size:",[0,24],"}\n.",[1],"_D{line-height:",[0,24],"}\n.",[1],"_ab{color:#9b2600}\n.",[1],"_Wd{letter-spacing:0}\n.",[1],"_E{font-weight:400}\n.",[1],"_qg{width:",[0,30],"}\n.",[1],"_Yd{height:",[0,30],"}\n.",[1],"_rg{background:url(https://s3.meituan.net/static-prod01/com.sankuai.femarketing.pgy-files/pgy/12803_close.png) no-repeat;background-size:100% 100%}\n.",[1],"_sg{right:",[0,56],"}\n.",[1],"_tg{top:",[0,56],"}\n.",[1],"_ug{z-index:8}\n.",[1],"_vg{padding:",[0,44]," ",[0,25]," ",[0,26],"}\n.",[1],"_wg{margin:0 ",[0,55]," ",[0,40],"}\n.",[1],"_xg{max-height:",[0,200],"}\n.",[1],"_yg{overflow-y:scroll}\n.",[1],"_zg{overflow-x:hidden}\n.",[1],"_pa{font-size:",[0,28],"}\n.",[1],"_Ag{margin-left:auto}\n.",[1],"_Bg{margin-right:auto}\n.",[1],"_Cg{width:",[0,440],"}\n.",[1],"_Eb{height:",[0,110],"}\n.",[1],"_Dg{background-image:url(https://p0.meituan.net/mt/b6e8444a2444c2d867aec9588b32201183112.png)}\n.",[1],"_kd{background-size:100% 100%}\n.",[1],"_Jb{font-family:PingFangSC-Semibold}\n.",[1],"_Kb{font-size:",[0,36],"}\n.",[1],"_Ca{color:#fff}\n.",[1],"_Ba{font-weight:600}\n.",[1],"_Lb{line-height:",[0,110],"}\n.",[1],"_Eg{margin-bottom:",[0,28],"}\n.",[1],"_ta{font-size:",[0,22],"}\n.",[1],"_L{line-height:",[0,36],"}\n.",[1],"_Fg{top:",[0,-80],"}\n.",[1],"_Gg{left:",[0,26],"}\n.",[1],"_Hg{width:",[0,196],"}\n.",[1],"_Ig{height:",[0,76],"}\n.",[1],"_Jg{background-image:url(//p0.meituan.net/mt/834bff01940a6b5d4e508f94a9424e574520.png)}\n.",[1],"_Kg{line-height:",[0,60],"}\n.",[1],"_d{justify-content:space-between}\n.",[1],"_Lg{padding:0 ",[0,55],"}\n@keyframes slidein{0%{transform:translateY(100%)}\nto{transform:translateY(0)}\n}@keyframes slideout{0%{transform:translateY(0)}\nto{transform:translateY(100%)}\n}.",[1],"-Q .",[1],"-R{display:inline-block;width:",[0,610],"}\n.",[1],"-S .",[1],"-T{box-sizing:border-box}\n.",[1],"-S .",[1],"-U{background-image:url(https://p0.meituan.net/travelcube/8a33293dcf592264c37893ac3a97af031258.png);background-size:100% 100%;height:",[0,30],";margin-left:",[0,-4],";margin-right:",[0,4],";margin-top:",[0,4],";width:",[0,30],"}\n.",[1],"-S .",[1],"-V{border:",[0,2]," solid #c3775f;border-radius:",[0,11],";box-sizing:border-box;height:",[0,22],";margin-right:",[0,8],";margin-top:",[0,8],";opacity:.5;overflow:hidden;width:",[0,22],"}\n",],undefined,{path:"./fup-cashback/com-pgy-protocol-layer/index.wxss"});
}$gwx87_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_21 || [];
function gz$gwx87_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'singleAdData']],[[7],[3,'shouldDisplay']]])
Z([3,'onWrapperClick'])
Z([3,'_cb _db _k _m _l _n _o _eb'])
Z([3,'wrapper'])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'taskModalType']],[1,'0']],[[2,'==='],[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'taskModalType']],[1,'2']]])
Z([3,'_jb _s _kb _fa _ga _lb _mb _W _y _nb -l'])
Z([3,'_fb _gb _s _hb _ib _ea'])
Z([3,'https://p0.meituan.net/travelcube/8894aec9f5b434d0474ca9771d3e5bf1169400.png'])
Z([3,'-m'])
Z([3,'_ob _n _pb'])
Z([3,'https://p0.meituan.net/ingee/874f4a1d1bfb031c3d8f4cbe7e648db513469.png'])
Z([3,'-q'])
Z([3,'-r'])
Z([a,[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'title']]])
Z([[7],[3,'rewardText']])
Z([3,'-s'])
Z([3,'再得'])
Z([a,[[7],[3,'rewardText']]])
Z([3,'-t'])
Z([a,[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'subTitle']]])
Z([3,'-y'])
Z([[7],[3,'iconList']])
Z([[7],[3,'index']])
Z([3,'-z'])
Z([[7],[3,'item']])
Z([3,'-o'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([3,'-A'])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'agreement1']])
Z([3,'-v'])
Z([3,'toggleCheck'])
Z([3,'-x'])
Z([[7],[3,'checkIconUrl']])
Z([3,'我已阅读并同意'])
Z(z[29])
Z([3,'jumpProtocol'])
Z([3,'-w'])
Z([3,'1'])
Z([a,[[2,'+'],[[2,'+'],[1,'《'],[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'agreement1']]],[1,'》']]])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'agreement2']])
Z(z[36])
Z(z[37])
Z([3,'2'])
Z([a,[[2,'+'],[[2,'+'],[1,'《'],[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'agreement2']]],[1,'》']]])
Z([3,'jump'])
Z([3,'-u'])
Z([a,[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'button']]])
Z([[2,'>'],[[7],[3,'blockDay']],[1,0]])
Z([3,'block'])
Z([3,'-B'])
Z([a,[[7],[3,'blockDay']],[3,'天内不再弹窗提示']])
Z([3,'close'])
Z([3,'_q _r _s _Ob _fa _Pb _Gb'])
Z([[2,'==='],[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'taskModalType']],[1,'1']])
Z([3,'_s _jb _qb _rb _fa _lb _mb _sb _A _E'])
Z([3,'_T _tb _ub'])
Z([3,'_pb _vb -j'])
Z([3,''])
Z([[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'titleImg']])
Z([3,'_wb _xb _yb _y _zb -k'])
Z([a,[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'rewardValue']]])
Z([3,'pgyad-redpack-wrapper-content-unit'])
Z([3,'元'])
Z([3,'_s _n _Ab _B _Bb _y _Cb'])
Z([a,z[19][1]])
Z(z[45])
Z([3,'_s _Db _Eb _fa _Fb _Gb _Hb _Ib _Ba _Jb _Kb _Lb _Mb _y _X'])
Z([a,z[47][1]])
Z(z[48])
Z(z[49])
Z([3,'_s _n _Nb _bb _ta _Ca _y'])
Z([a,z[51][1],z[51][2]])
Z(z[52])
Z(z[53])
Z([[2,'==='],[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'taskModalType']],[1,'3']])
Z([3,'_s _Qb _Rb _ga _fa _lb _Sb _A _E _Tb -C'])
Z([3,'-D'])
Z([3,'_Ub'])
Z([3,'_Vb -E'])
Z(z[58])
Z([3,'pgyad-style3-wrapper-title-img'])
Z(z[59])
Z([3,'_Da _A _B _Wb _Xb'])
Z([a,z[19][1]])
Z([3,'pgyad-style3-wrapper-content'])
Z([3,'_c _Q _S _R _Yb'])
Z([[7],[3,'style3Rewards']])
Z(z[22])
Z([a,[3,'_T _Zb _ac _bc '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'coupon']],[1,'reward-icon-coupon'],[1,'reward-icon-coin']]])
Z(z[22])
Z(z[24])
Z(z[22])
Z(z[24])
Z([3,'_c _S _cc _dc'])
Z([3,'_Jb _ec _Ba _Ua'])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z([3,'_Jb _ec _Ba _fc _gc'])
Z([a,[[6],[[7],[3,'item']],[3,'unit']]])
Z([3,'_Jb _Wb _y _Ba _ta _hc'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[6],[[7],[3,'item']],[3,'count']])
Z([3,'_s _ic _jc _kc _lc _mc _c _S'])
Z([3,'_Jb _B _Wb _Ba _nc _oc'])
Z([a,[3,'x'],[[6],[[7],[3,'item']],[3,'count']]])
Z([3,'_A _J _y _pc'])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'rewardText']],[1,'完成后自动发放至左上角明细，券类奖励使用规则可至红包卡券查看']]])
Z(z[45])
Z([3,'_Db _Eb _qc _Lb _Kb _Ba _rc _Jb _Wb _y'])
Z([a,[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'buttonText']]])
Z(z[48])
Z(z[49])
Z([3,'_s _n _Nb _ta _pc _y'])
Z([a,z[51][1],z[51][2]])
Z(z[52])
Z(z[53])
Z([[2,'==='],[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'taskModalType']],[1,'4']])
Z([3,'_jb _s _sc _fa _ga _lb _mb _tc'])
Z([3,'_s _uc _vc -F'])
Z(z[58])
Z([3,'https://p0.meituan.net/xyconsole/45079c0a8bef3acf4b73d29b2d8f2ff130124.png'])
Z([3,'_s _wc _xc _yc _zc _Ac _W _A _ta _Wb _Bc _E _Cc _c _S _R _X -G'])
Z([a,[[6],[[6],[[7],[3,'singleAdData']],[3,'contents']],[3,'propText']]])
Z([3,'_Dc _Ec _Fc _Gc _tc _y -M'])
Z([a,[3,'pgyad-style4-top '],[[2,'?:'],[[7],[3,'hasAgreement']],[1,'pgyad-style4-top-with-agreement'],[1,'pgyad-style4-top-no-agreement']]])
Z([3,'_Hc _Ic -H'])
Z(z[59])
Z(z[58])
Z(z[59])
Z([3,'_c _S _Jc _Kc -I'])
Z([[7],[3,'highlightText']])
Z(z[22])
Z([a,[3,'pgyad-style4-modal-sub-title-text '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'highlight']],[1,'pgyad-style4-modal-sub-title-highlight'],[1,'']]])
Z(z[22])
Z(z[24])
Z(z[22])
Z(z[24])
Z([a,z[28][1]])
Z([[2,'?:'],[[7],[3,'hasAgreement']],[1,'pgyad-style4-content-with-agreement'],[1,'pgyad-style4-content-no-agreement']])
Z([3,'_bb _A _B _Lc _y _E -J'])
Z([a,[3,'-'],z[19][1],[3,'-']])
Z([[7],[3,'style4Intros']])
Z(z[22])
Z([[2,'?:'],[[7],[3,'hasAgreement']],[1,'pgyad-style4-desc-with-agreement'],[1,'pgyad-style4-desc-no-agreement']])
Z(z[22])
Z(z[24])
Z(z[22])
Z(z[24])
Z(z[26])
Z(z[26])
Z([3,'-K'])
Z([3,'_Jb _Mc _Ba _Nc -L'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'_A _ta _pc _Nc _Oc _Pc'])
Z([a,[[6],[[7],[3,'item']],[3,'subTitle']]])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[29])
Z(z[36])
Z(z[37])
Z(z[38])
Z([a,z[39][1]])
Z(z[40])
Z(z[36])
Z(z[37])
Z(z[43])
Z([a,z[44][1]])
Z(z[45])
Z([a,[3,'\x27modal-content-button\x27 '],[[2,'?:'],[[7],[3,'hasAgreement']],[1,'modal-content-button-with-agreement'],[1,'modal-content-button-with-agreement']]])
Z([a,z[109][1]])
Z(z[48])
Z(z[49])
Z([3,'_Fa _ta _pc _Qc _Rc'])
Z([a,z[51][1],z[51][2]])
Z(z[52])
Z(z[53])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_21=true;
var x=['./fup-cashback/com-pgy-protocolModal-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_21_1()
var oZR=_v()
_(r,oZR)
if(_oz(z,0,e,s,gg)){oZR.wxVkey=1
var c1R=_mz(z,'view',['bindtap',1,'class',1,'ref',2],[],e,s,gg)
var o2R=_v()
_(c1R,o2R)
if(_oz(z,4,e,s,gg)){o2R.wxVkey=1
var l3R=_n('view')
_rz(z,l3R,'class',5,e,s,gg)
var a4R=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(l3R,a4R)
var t5R=_n('view')
_rz(z,t5R,'class',8,e,s,gg)
var o8R=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(t5R,o8R)
var x9R=_n('view')
_rz(z,x9R,'class',11,e,s,gg)
var o0R=_n('view')
_rz(z,o0R,'class',12,e,s,gg)
var cBS=_oz(z,13,e,s,gg)
_(o0R,cBS)
var fAS=_v()
_(o0R,fAS)
if(_oz(z,14,e,s,gg)){fAS.wxVkey=1
var hCS=_n('view')
_rz(z,hCS,'class',15,e,s,gg)
var oDS=_oz(z,16,e,s,gg)
_(hCS,oDS)
var cES=_n('text')
var oFS=_oz(z,17,e,s,gg)
_(cES,oFS)
_(hCS,cES)
_(fAS,hCS)
}
fAS.wxXCkey=1
_(x9R,o0R)
var lGS=_n('text')
_rz(z,lGS,'class',18,e,s,gg)
var aHS=_oz(z,19,e,s,gg)
_(lGS,aHS)
_(x9R,lGS)
var tIS=_n('view')
_rz(z,tIS,'class',20,e,s,gg)
var eJS=_v()
_(tIS,eJS)
var bKS=function(xMS,oLS,oNS,gg){
var cPS=_n('view')
_rz(z,cPS,'class',23,xMS,oLS,gg)
var hQS=_mz(z,'image',['class',25,'src',1],[],xMS,oLS,gg)
_(cPS,hQS)
var oRS=_n('text')
_rz(z,oRS,'class',27,xMS,oLS,gg)
var cSS=_oz(z,28,xMS,oLS,gg)
_(oRS,cSS)
_(cPS,oRS)
_(oNS,cPS)
return oNS
}
eJS.wxXCkey=4
_2z(z,21,bKS,e,s,gg,eJS,'item','index','{{index}}')
_(x9R,tIS)
_(t5R,x9R)
var e6R=_v()
_(t5R,e6R)
if(_oz(z,29,e,s,gg)){e6R.wxVkey=1
var oTS=_n('view')
_rz(z,oTS,'class',30,e,s,gg)
var tWS=_mz(z,'view',['bindtap',31,'class',1],[],e,s,gg)
var eXS=_n('image')
_rz(z,eXS,'src',33,e,s,gg)
_(tWS,eXS)
_(oTS,tWS)
var bYS=_oz(z,34,e,s,gg)
_(oTS,bYS)
var lUS=_v()
_(oTS,lUS)
if(_oz(z,35,e,s,gg)){lUS.wxVkey=1
var oZS=_mz(z,'text',['bindtap',36,'class',1,'data-type',2],[],e,s,gg)
var x1S=_oz(z,39,e,s,gg)
_(oZS,x1S)
_(lUS,oZS)
}
var aVS=_v()
_(oTS,aVS)
if(_oz(z,40,e,s,gg)){aVS.wxVkey=1
var o2S=_mz(z,'text',['bindtap',41,'class',1,'data-type',2],[],e,s,gg)
var f3S=_oz(z,44,e,s,gg)
_(o2S,f3S)
_(aVS,o2S)
}
lUS.wxXCkey=1
aVS.wxXCkey=1
_(e6R,oTS)
}
var c4S=_mz(z,'view',['bindtap',45,'class',1],[],e,s,gg)
var h5S=_oz(z,47,e,s,gg)
_(c4S,h5S)
_(t5R,c4S)
var b7R=_v()
_(t5R,b7R)
if(_oz(z,48,e,s,gg)){b7R.wxVkey=1
var o6S=_mz(z,'text',['bindtap',49,'class',1],[],e,s,gg)
var c7S=_oz(z,51,e,s,gg)
_(o6S,c7S)
_(b7R,o6S)
}
e6R.wxXCkey=1
e6R.wxXCkey=3
b7R.wxXCkey=1
_(l3R,t5R)
var o8S=_mz(z,'view',['bindtap',52,'class',1],[],e,s,gg)
_(l3R,o8S)
_(o2R,l3R)
}
else if(_oz(z,54,e,s,gg)){o2R.wxVkey=2
var l9S=_n('view')
_rz(z,l9S,'class',55,e,s,gg)
var tAT=_n('view')
_rz(z,tAT,'class',56,e,s,gg)
var eBT=_n('view')
_rz(z,eBT,'class',57,e,s,gg)
var bCT=_mz(z,'image',['alt',58,'src',1],[],e,s,gg)
_(eBT,bCT)
_(tAT,eBT)
var oDT=_n('view')
_rz(z,oDT,'class',60,e,s,gg)
var xET=_oz(z,61,e,s,gg)
_(oDT,xET)
var oFT=_n('text')
_rz(z,oFT,'class',62,e,s,gg)
var fGT=_oz(z,63,e,s,gg)
_(oFT,fGT)
_(oDT,oFT)
_(tAT,oDT)
var cHT=_n('view')
_rz(z,cHT,'class',64,e,s,gg)
var hIT=_oz(z,65,e,s,gg)
_(cHT,hIT)
_(tAT,cHT)
_(l9S,tAT)
var oJT=_mz(z,'view',['bindtap',66,'class',1],[],e,s,gg)
var cKT=_oz(z,68,e,s,gg)
_(oJT,cKT)
_(l9S,oJT)
var a0S=_v()
_(l9S,a0S)
if(_oz(z,69,e,s,gg)){a0S.wxVkey=1
var oLT=_mz(z,'text',['bindtap',70,'class',1],[],e,s,gg)
var lMT=_oz(z,72,e,s,gg)
_(oLT,lMT)
_(a0S,oLT)
}
var aNT=_mz(z,'view',['bindtap',73,'class',1],[],e,s,gg)
_(l9S,aNT)
a0S.wxXCkey=1
_(o2R,l9S)
}
else if(_oz(z,75,e,s,gg)){o2R.wxVkey=3
var tOT=_n('view')
_rz(z,tOT,'class',76,e,s,gg)
var ePT=_n('view')
_rz(z,ePT,'class',77,e,s,gg)
var bQT=_n('view')
_rz(z,bQT,'class',78,e,s,gg)
var oRT=_n('view')
_rz(z,oRT,'class',79,e,s,gg)
var xST=_mz(z,'image',['alt',80,'class',1,'src',2],[],e,s,gg)
_(oRT,xST)
_(bQT,oRT)
var oTT=_n('view')
_rz(z,oTT,'class',83,e,s,gg)
var fUT=_oz(z,84,e,s,gg)
_(oTT,fUT)
_(bQT,oTT)
_(ePT,bQT)
var cVT=_n('view')
_rz(z,cVT,'class',85,e,s,gg)
var oXT=_n('view')
_rz(z,oXT,'class',86,e,s,gg)
var cYT=_v()
_(oXT,cYT)
var oZT=function(a2T,l1T,t3T,gg){
var b5T=_mz(z,'view',['class',89,'data-index',1,'data-item',2],[],a2T,l1T,gg)
var x7T=_n('view')
_rz(z,x7T,'class',94,a2T,l1T,gg)
var o8T=_n('view')
_rz(z,o8T,'class',95,a2T,l1T,gg)
var f9T=_oz(z,96,a2T,l1T,gg)
_(o8T,f9T)
_(x7T,o8T)
var c0T=_n('view')
_rz(z,c0T,'class',97,a2T,l1T,gg)
var hAU=_oz(z,98,a2T,l1T,gg)
_(c0T,hAU)
_(x7T,c0T)
_(b5T,x7T)
var oBU=_n('view')
_rz(z,oBU,'class',99,a2T,l1T,gg)
var cCU=_oz(z,100,a2T,l1T,gg)
_(oBU,cCU)
_(b5T,oBU)
var o6T=_v()
_(b5T,o6T)
if(_oz(z,101,a2T,l1T,gg)){o6T.wxVkey=1
var oDU=_n('view')
_rz(z,oDU,'class',102,a2T,l1T,gg)
var lEU=_n('view')
_rz(z,lEU,'class',103,a2T,l1T,gg)
var aFU=_oz(z,104,a2T,l1T,gg)
_(lEU,aFU)
_(oDU,lEU)
_(o6T,oDU)
}
o6T.wxXCkey=1
_(t3T,b5T)
return t3T
}
cYT.wxXCkey=2
_2z(z,87,oZT,e,s,gg,cYT,'item','index','{{index}}')
_(cVT,oXT)
var tGU=_n('view')
_rz(z,tGU,'class',105,e,s,gg)
var eHU=_oz(z,106,e,s,gg)
_(tGU,eHU)
_(cVT,tGU)
var bIU=_mz(z,'view',['bindtap',107,'class',1],[],e,s,gg)
var oJU=_oz(z,109,e,s,gg)
_(bIU,oJU)
_(cVT,bIU)
var hWT=_v()
_(cVT,hWT)
if(_oz(z,110,e,s,gg)){hWT.wxVkey=1
var xKU=_mz(z,'view',['bindtap',111,'class',1],[],e,s,gg)
var oLU=_oz(z,113,e,s,gg)
_(xKU,oLU)
_(hWT,xKU)
}
hWT.wxXCkey=1
_(ePT,cVT)
_(tOT,ePT)
var fMU=_mz(z,'view',['bindtap',114,'class',1],[],e,s,gg)
_(tOT,fMU)
_(o2R,tOT)
}
else if(_oz(z,116,e,s,gg)){o2R.wxVkey=4
var cNU=_n('view')
_rz(z,cNU,'class',117,e,s,gg)
var hOU=_n('view')
_rz(z,hOU,'class',118,e,s,gg)
var oPU=_mz(z,'image',['alt',119,'src',1],[],e,s,gg)
_(hOU,oPU)
_(cNU,hOU)
var cQU=_n('view')
_rz(z,cQU,'class',121,e,s,gg)
var oRU=_n('view')
var lSU=_oz(z,122,e,s,gg)
_(oRU,lSU)
_(cQU,oRU)
_(cNU,cQU)
var aTU=_n('view')
_rz(z,aTU,'class',123,e,s,gg)
var bWU=_n('view')
_rz(z,bWU,'class',124,e,s,gg)
var oXU=_n('view')
_rz(z,oXU,'class',125,e,s,gg)
var xYU=_v()
_(oXU,xYU)
if(_oz(z,126,e,s,gg)){xYU.wxVkey=1
var oZU=_mz(z,'image',['alt',127,'src',1],[],e,s,gg)
_(xYU,oZU)
}
xYU.wxXCkey=1
xYU.wxXCkey=3
_(bWU,oXU)
var f1U=_n('view')
_rz(z,f1U,'class',129,e,s,gg)
var c2U=_v()
_(f1U,c2U)
var h3U=function(c5U,o4U,o6U,gg){
var a8U=_mz(z,'text',['class',132,'data-index',1,'data-item',2],[],c5U,o4U,gg)
var t9U=_oz(z,137,c5U,o4U,gg)
_(a8U,t9U)
_(o6U,a8U)
return o6U
}
c2U.wxXCkey=2
_2z(z,130,h3U,e,s,gg,c2U,'item','index','{{index}}')
_(bWU,f1U)
_(aTU,bWU)
var e0U=_n('view')
_rz(z,e0U,'class',138,e,s,gg)
var bAV=_n('view')
_rz(z,bAV,'class',139,e,s,gg)
var oBV=_oz(z,140,e,s,gg)
_(bAV,oBV)
_(e0U,bAV)
var xCV=_v()
_(e0U,xCV)
var oDV=function(cFV,fEV,hGV,gg){
var cIV=_mz(z,'view',['class',143,'data-index',1,'data-item',2],[],cFV,fEV,gg)
var oJV=_v()
_(cIV,oJV)
if(_oz(z,148,cFV,fEV,gg)){oJV.wxVkey=1
var lKV=_n('image')
_rz(z,lKV,'src',149,cFV,fEV,gg)
_(oJV,lKV)
}
var aLV=_n('view')
_rz(z,aLV,'class',150,cFV,fEV,gg)
var tMV=_n('view')
_rz(z,tMV,'class',151,cFV,fEV,gg)
var eNV=_oz(z,152,cFV,fEV,gg)
_(tMV,eNV)
_(aLV,tMV)
var bOV=_n('view')
_rz(z,bOV,'class',153,cFV,fEV,gg)
var oPV=_oz(z,154,cFV,fEV,gg)
_(bOV,oPV)
_(aLV,bOV)
_(cIV,aLV)
oJV.wxXCkey=1
oJV.wxXCkey=3
_(hGV,cIV)
return hGV
}
xCV.wxXCkey=4
_2z(z,141,oDV,e,s,gg,xCV,'item','index','{{index}}')
_(aTU,e0U)
var tUU=_v()
_(aTU,tUU)
if(_oz(z,155,e,s,gg)){tUU.wxVkey=1
var xQV=_n('view')
_rz(z,xQV,'class',156,e,s,gg)
var cTV=_mz(z,'view',['bindtap',157,'class',1],[],e,s,gg)
var hUV=_n('image')
_rz(z,hUV,'src',159,e,s,gg)
_(cTV,hUV)
_(xQV,cTV)
var oVV=_oz(z,160,e,s,gg)
_(xQV,oVV)
var oRV=_v()
_(xQV,oRV)
if(_oz(z,161,e,s,gg)){oRV.wxVkey=1
var cWV=_mz(z,'text',['bindtap',162,'class',1,'data-type',2],[],e,s,gg)
var oXV=_oz(z,165,e,s,gg)
_(cWV,oXV)
_(oRV,cWV)
}
var fSV=_v()
_(xQV,fSV)
if(_oz(z,166,e,s,gg)){fSV.wxVkey=1
var lYV=_mz(z,'text',['bindtap',167,'class',1,'data-type',2],[],e,s,gg)
var aZV=_oz(z,170,e,s,gg)
_(lYV,aZV)
_(fSV,lYV)
}
oRV.wxXCkey=1
fSV.wxXCkey=1
_(tUU,xQV)
}
var t1V=_mz(z,'view',['bindtap',171,'class',1],[],e,s,gg)
var e2V=_oz(z,173,e,s,gg)
_(t1V,e2V)
_(aTU,t1V)
var eVU=_v()
_(aTU,eVU)
if(_oz(z,174,e,s,gg)){eVU.wxVkey=1
var b3V=_mz(z,'view',['bindtap',175,'class',1],[],e,s,gg)
var o4V=_oz(z,177,e,s,gg)
_(b3V,o4V)
_(eVU,b3V)
}
tUU.wxXCkey=1
tUU.wxXCkey=3
eVU.wxXCkey=1
_(cNU,aTU)
var x5V=_mz(z,'view',['bindtap',178,'class',1],[],e,s,gg)
_(cNU,x5V)
_(o2R,cNU)
}
o2R.wxXCkey=1
o2R.wxXCkey=3
o2R.wxXCkey=3
o2R.wxXCkey=3
o2R.wxXCkey=3
_(oZR,c1R)
}
oZR.wxXCkey=1
oZR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-protocolModal-v3/index.wxml'] = [$gwx87_XC_21, './fup-cashback/com-pgy-protocolModal-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-protocolModal-v3/index.wxml'] = $gwx87_XC_21( './fup-cashback/com-pgy-protocolModal-v3/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-pgy-protocolModal-v3/index.wxss'] = setCssToHead([".",[1],"_cb{font-size:0}\n.",[1],"_db{z-index:300}\n.",[1],"_k{position:fixed}\n.",[1],"_m{left:0}\n.",[1],"_l{top:0}\n.",[1],"_n{width:100%}\n.",[1],"_o{height:100%}\n.",[1],"_eb{background-color:rgba(0,0,0,.7)}\n.",[1],"_fb{width:",[0,500],"}\n.",[1],"_gb{height:",[0,193],"}\n.",[1],"_s{position:absolute}\n.",[1],"_hb{left:",[0,50],"}\n.",[1],"_ib{top:",[0,-154],"}\n.",[1],"_ea{z-index:1}\n.",[1],"_jb{width:",[0,600],"}\n.",[1],"_kb{background-image:linear-gradient(-180deg,#fff6f0,#fff)}\n.",[1],"_fa{left:50%}\n.",[1],"_ga{top:50%}\n.",[1],"_lb{transform:translate(-50%,-50%)}\n.",[1],"_mb{-webkit-transform:translate(-50%,-50%)}\n.",[1],"_W{border-radius:",[0,30],"}\n.",[1],"_y{text-align:center}\n.",[1],"_nb{padding-bottom:",[0,24],"}\n.",[1],"_ob{margin-top:",[0,54],"}\n.",[1],"_pb{height:",[0,72],"}\n.",[1],"_qb{height:",[0,889],"}\n.",[1],"_rb{top:45%}\n.",[1],"_sb{background:url(https://p0.meituan.net/travelcube/0c6e89f302ee6a5ace800fd37c8f5b18179895.png@750w_80q) no-repeat;background-size:contain}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_E{font-weight:400}\n.",[1],"_T{position:relative}\n.",[1],"_tb{margin-top:",[0,265],"}\n.",[1],"_ub{height:",[0,315],"}\n.",[1],"_vb{margin-bottom:",[0,38],"}\n.",[1],"_wb{font-family:MEITUANTYPE-BOLD}\n.",[1],"_xb{font-size:",[0,120],"}\n.",[1],"_yb{color:#fff0e4}\n.",[1],"_zb{line-height:",[0,120],"}\n.",[1],"_Ab{bottom:0}\n.",[1],"_B{font-size:",[0,24],"}\n.",[1],"_Bb{color:#ffcdcc}\n.",[1],"_Cb{text-shadow:0 ",[0,5]," ",[0,9]," rgba(219,0,0,.1)}\n.",[1],"_Db{width:",[0,400],"}\n.",[1],"_Eb{height:",[0,110],"}\n.",[1],"_Fb{bottom:",[0,78],"}\n.",[1],"_Gb{transform:translateX(-50%)}\n.",[1],"_Hb{padding:0 ",[0,10],"}\n.",[1],"_Ib{background:url(https://p0.meituan.net/travelcube/e21c20ffb79938a940a149f7c7b8212414529.png) no-repeat;background-size:contain}\n.",[1],"_Ba{font-weight:600}\n.",[1],"_Jb{font-family:PingFangSC-Semibold}\n.",[1],"_Kb{font-size:",[0,36],"}\n.",[1],"_Lb{line-height:",[0,110],"}\n.",[1],"_Mb{color:#5b1e09}\n.",[1],"_X{box-sizing:border-box}\n.",[1],"_Nb{bottom:",[0,24],"}\n.",[1],"_bb{opacity:.6}\n.",[1],"_ta{font-size:",[0,22],"}\n.",[1],"_Ca{color:#fff}\n.",[1],"_q{width:",[0,60],"}\n.",[1],"_r{height:",[0,60],"}\n.",[1],"_Ob{background:url(https://p0.meituan.net/ingee/a77b4238e2fdcb93ecd9b34a2193af822685.png) no-repeat;background-size:100%}\n.",[1],"_Pb{bottom:",[0,-108],"}\n.",[1],"_Qb{width:",[0,625],"}\n.",[1],"_Rb{height:",[0,740],"}\n.",[1],"_Sb{background:url(https://p0.meituan.net/xyconsole/143f4d66c363b10225761dda8e3380be265273.png) no-repeat;background-size:contain}\n.",[1],"_Tb{margin-left:",[0,-12.5],"}\n.",[1],"_Ub{padding:",[0,37]," 0 ",[0,37]," ",[0,22],"}\n.",[1],"_Vb{padding-bottom:",[0,12],"}\n.",[1],"_Da{opacity:.9}\n.",[1],"_Wb{color:#fff}\n.",[1],"_Xb{line-height:",[0,33],"}\n.",[1],"_c{display:flex}\n.",[1],"_Q{flex-direction:row}\n.",[1],"_S{justify-content:center}\n.",[1],"_R{align-items:center}\n.",[1],"_Yb{margin:",[0,120]," ",[0,-25]," ",[0,49],"}\n.",[1],"_Zb{width:",[0,228],"}\n.",[1],"_ac{height:",[0,170],"}\n.",[1],"_bc{margin:0 ",[0,-20],"}\n.",[1],"_cc{align-items:flex-end}\n.",[1],"_dc{margin-top:",[0,43],"}\n.",[1],"_ec{color:#cb603c}\n.",[1],"_Ua{font-size:",[0,34],"}\n.",[1],"_fc{font-size:",[0,17],"}\n.",[1],"_gc{margin-bottom:",[0,4],"}\n.",[1],"_hc{margin-top:",[0,45],"}\n.",[1],"_ic{right:",[0,35],"}\n.",[1],"_jc{top:",[0,-6],"}\n.",[1],"_kc{background:url(https://p0.meituan.net/xyconsole/2e758f0ef03a75ff0f536a9473e642192384.png) no-repeat;background-size:contain}\n.",[1],"_lc{width:",[0,44],"}\n.",[1],"_mc{height:",[0,31],"}\n.",[1],"_nc{scale:.83}\n.",[1],"_oc{margin-left:",[0,3],"}\n.",[1],"_J{font-size:",[0,20],"}\n.",[1],"_pc{color:#999}\n.",[1],"_qc{background:url(https://p0.meituan.net/travelcube/dd81bbd69932819013001d8137a43e3636294.png) no-repeat;background-size:contain}\n.",[1],"_rc{margin:",[0,30]," auto ",[0,12],"}\n.",[1],"_sc{background:#fff}\n.",[1],"_tc{border-radius:",[0,36],"}\n.",[1],"_uc{top:",[0,-160],"}\n.",[1],"_vc{margin:0 ",[0,89],"}\n.",[1],"_wc{top:",[0,-112],"}\n.",[1],"_xc{right:",[0,88],"}\n.",[1],"_yc{width:",[0,233],"}\n.",[1],"_zc{height:",[0,92],"}\n.",[1],"_Ac{background-image:linear-gradient(130deg,#fe775b,#ff6a93)}\n.",[1],"_Bc{text-shadow:0 5px 9px rgba(219,0,0,.1)}\n.",[1],"_Cc{padding:",[0,16]," ",[0,10]," ",[0,16]," ",[0,20],"}\n.",[1],"_Dc{background:url(https://p0.meituan.net/travelcube/de0acefcff61f080fd6b46677d2e105c164777.png) no-repeat}\n.",[1],"_Ec{height:",[0,800],"}\n.",[1],"_Fc{padding-left:",[0,28],"}\n.",[1],"_Gc{padding-right:",[0,28],"}\n.",[1],"_Hc{padding-left:0}\n.",[1],"_Ic{height:",[0,40],"}\n.",[1],"_Jc{font-size:",[0,26],"}\n.",[1],"_Kc{line-height:",[0,37],"}\n.",[1],"_Lc{color:#9b2600}\n.",[1],"_Mc{color:rgba(34,34,34,.9)}\n.",[1],"_Nc{text-align:start}\n.",[1],"_Oc{transform:scale(.91)}\n.",[1],"_Pc{transform-origin:left top}\n.",[1],"_Fa{display:inline-block}\n.",[1],"_Qc{line-height:",[0,30],"}\n.",[1],"_Rc{padding-top:",[0,24],"}\n.",[1],"-j wx-image{height:",[0,72],"}\n.",[1],"-k wx-text{color:#fff0e4;font-family:MF-YuanHeiNoncommercial-Regular;font-size:",[0,64],";line-height:",[0,64],"}\n.",[1],"-l .",[1],"-m{box-sizing:border-box;position:relative;text-align:center;z-index:0}\n.",[1],"-l .",[1],"-m .",[1],"-n{color:#222;display:inline-block;font-family:PingFangSC-Medium;font-size:",[0,32],";font-weight:700;line-height:",[0,32],";margin-bottom:",[0,36],";padding-left:",[0,44],";position:relative}\n.",[1],"-l .",[1],"-m .",[1],"-n .",[1],"-o{height:",[0,32],";left:0;margin-top:",[0,-16],";position:absolute;top:50%;width:",[0,32],"}\n.",[1],"-l .",[1],"-m .",[1],"-p{padding-left:",[0,0],"}\n.",[1],"-l .",[1],"-m .",[1],"-q{background-image:linear-gradient(-180deg,#fff1e3,#fff6ec 99%);border-radius:",[0,18],";box-sizing:border-box;margin:",[0,24]," ",[0,48]," ",[0,36],";padding:",[0,36]," ",[0,24]," ",[0,32],"}\n.",[1],"-l .",[1],"-m .",[1],"-r{box-sizing:border-box;color:#000;display:block;font-family:PingFangSC-Medium;font-size:",[0,36],";font-weight:600;line-height:",[0,42],";min-height:",[0,36],";padding:0 ",[0,24],"}\n.",[1],"-l .",[1],"-m .",[1],"-s{display:inline-block}\n.",[1],"-l .",[1],"-m .",[1],"-s wx-text{color:#ff3e33}\n.",[1],"-l .",[1],"-m .",[1],"-t{color:#999;color:hsla(0,0%,60%,.9);display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;height:",[0,30],";line-height:",[0,30],";margin-top:",[0,12],";position:relative;text-align:center;text-shadow:0 5px 9px rgba(219,0,0,.1)}\n.",[1],"-l .",[1],"-m .",[1],"-t:after{right:",[0,-60],"}\n.",[1],"-l .",[1],"-m .",[1],"-t:after,.",[1],"-l .",[1],"-m .",[1],"-t:before{content:\x22 \x22;height:.02rem;position:absolute;top:50%;transform:translateY(-50%);width:",[0,50],"}\n.",[1],"-l .",[1],"-m .",[1],"-t:before{left:",[0,-60],"}\n.",[1],"-l .",[1],"-m .",[1],"-u{align-items:center;background-image:url(https://p0.meituan.net/ingee/bec361f3088189470be6da265e29e41751494.png);background-repeat:no-repeat;background-size:100% 100%;color:#fff;display:flex;font-family:PingFangSC-Semibold;font-size:",[0,36],";font-weight:700;height:",[0,110],";justify-content:center;margin-left:50%;margin-top:",[0,36],";transform:translateX(-50%);width:",[0,400],"}\n.",[1],"-l .",[1],"-m .",[1],"-v{color:#999;display:inline-block;font-size:",[0,24],";line-height:",[0,34],";margin:0 ",[0,48],";padding-left:",[0,46],";position:relative;text-align:left}\n.",[1],"-l .",[1],"-m .",[1],"-v .",[1],"-w{color:#5373b2;font-family:PingFangSC-Medium;font-weight:700}\n.",[1],"-l .",[1],"-m .",[1],"-v .",[1],"-x{height:",[0,30],";left:0;margin-top:",[0,-25],";position:absolute;top:",[0,27],";width:",[0,30],"}\n.",[1],"-l .",[1],"-m .",[1],"-v .",[1],"-x wx-image{height:100%;width:100%}\n.",[1],"-l .",[1],"-m .",[1],"-q .",[1],"-y{display:flex;height:",[0,133],";justify-content:space-between;margin-top:",[0,39],"}\n.",[1],"-l .",[1],"-m .",[1],"-q .",[1],"-z .",[1],"-o{height:",[0,85],";width:",[0,85],"}\n.",[1],"-l .",[1],"-m .",[1],"-q .",[1],"-z .",[1],"-A{color:#000;display:block;margin-top:",[0,18],";text-align:center;text-shadow:0 5px 9px rgba(219,0,0,.1);white-space:nowrap}\n.",[1],"-l .",[1],"-m .",[1],"-B,.",[1],"-l .",[1],"-m .",[1],"-q .",[1],"-z .",[1],"-A{font-family:PingFangSC-Regular;font-size:",[0,22],";line-height:",[0,30],"}\n.",[1],"-l .",[1],"-m .",[1],"-B{color:#999;display:inline-block;padding-top:",[0,24],"}\n.",[1],"-C .",[1],"-D{height:100%;margin-left:",[0,25],"}\n.",[1],"-E wx-image{height:",[0,40],";max-width:70%}\n.",[1],"reward-icon-coupon{background:url(https://p1.meituan.net/xyconsole/475c6d63ed4070c8b21fee7ae1c09db725467.png) no-repeat;background-size:contain}\n.",[1],"reward-icon-coin{background:url(https://p0.meituan.net/xyconsole/8b31fa93e0e6bd780587b5b96b7b290b27291.png) no-repeat;background-size:contain}\n.",[1],"-F wx-image{height:",[0,175],";width:",[0,162],"}\n.",[1],"-G:before{background:transparent;border-color:transparent #fe7562 transparent transparent;border-style:solid;border-width:",[0,10]," ",[0,20],";box-sizing:border-box;content:\x22\x22;height:",[0,10],";left:",[0,-32],";position:absolute;top:",[0,35],";width:",[0,30],"}\n.",[1],"pgyad-style4-top-with-agreement{padding:",[0,43]," 0 ",[0,19],"}\n.",[1],"pgyad-style4-top-no-agreement{padding:",[0,52]," 0 ",[0,37],"}\n.",[1],"-H wx-image{height:",[0,40],";max-width:",[0,400],"}\n.",[1],"pgyad-style4-top-with-agreement .",[1],"-I{margin-top:",[0,13],"}\n.",[1],"pgyad-style4-top-no-agreement .",[1],"-I{margin-top:",[0,16],"}\n.",[1],"pgyad-style4-modal-sub-title-highlight{color:#ff3357}\n.",[1],"pgyad-style4-content-with-agreement{background:#fff;border-radius:",[0,18],";padding:",[0,23]," 0 ",[0,29]," ",[0,41],"}\n.",[1],"pgyad-style4-content-no-agreement{background:#fff;border-radius:",[0,18],";padding:",[0,24]," 0 ",[0,24]," ",[0,36],"}\n.",[1],"pgyad-style4-content-with-agreement .",[1],"-J{margin-bottom:",[0,20],"}\n.",[1],"pgyad-style4-content-no-agreement .",[1],"-J{margin-bottom:",[0,18],"}\n.",[1],"pgyad-style4-desc-with-agreement{display:flex;height:",[0,69],";margin-bottom:",[0,20],"}\n.",[1],"pgyad-style4-desc-no-agreement{display:flex;height:",[0,78],";margin-bottom:",[0,24],"}\n.",[1],"pgyad-style4-desc-with-agreement wx-image{height:",[0,69],";width:",[0,69],"}\n.",[1],"pgyad-style4-desc-no-agreement wx-image{height:",[0,78],";width:",[0,78],"}\n.",[1],"pgyad-style4-desc-with-agreement .",[1],"-K{height:",[0,69],";margin-left:",[0,30],"}\n.",[1],"pgyad-style4-desc-no-agreement .",[1],"-K{height:",[0,78],";margin-left:",[0,30],"}\n.",[1],"pgyad-style4-desc-with-agreement .",[1],"-K .",[1],"-L{font-size:",[0,26],";line-height:",[0,37],";margin-bottom:",[0,6],"}\n.",[1],"pgyad-style4-desc-no-agreement .",[1],"-K .",[1],"-L{font-family:PingFangSC-Semibold;font-size:",[0,28],";line-height:",[0,40],";margin-bottom:",[0,8],"}\n.",[1],"-M .",[1],"-v{color:#999;display:inline-block;font-size:",[0,22],";line-height:",[0,34],";margin:",[0,20]," ",[0,20]," 0;padding-left:",[0,46],";position:relative;text-align:left}\n.",[1],"-M .",[1],"-v .",[1],"-x{height:",[0,30],";left:0;margin-top:",[0,-25],";position:absolute;top:",[0,27],";width:",[0,30],"}\n.",[1],"-M .",[1],"-v .",[1],"-x wx-image{height:100%;width:100%}\n.",[1],"-M .",[1],"-v .",[1],"-w{color:#5373b2;font-family:PingFangSC-Medium;font-weight:700}\n.",[1],"-M .",[1],"-u{background:url(https://p0.meituan.net/travelcube/dd81bbd69932819013001d8137a43e3636294.png) no-repeat;background-size:contain;color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,36],";font-weight:700;font-weight:600;height:",[0,110],";line-height:",[0,110],";margin:0 auto ",[0,12],";text-align:center;width:",[0,400],"}\n.",[1],"-M .",[1],"modal-content-button-with-agreement{margin-top:",[0,22],"}\n.",[1],"-M .",[1],"-N{margin-top:",[0,25],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./fup-cashback/com-pgy-protocolModal-v3/index.wxss:1:8192)",{path:"./fup-cashback/com-pgy-protocolModal-v3/index.wxss"});
}$gwx87_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_22 || [];
function gz$gwx87_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'newData']],[3,'contents']],[3,'imgUrl']])
Z([3,'handleClick'])
Z([3,'_s _Kd _Ld _Md _Nd _c _Q -Y'])
Z([3,''])
Z(z[3])
Z([3,'square-campain'])
Z([3,'false'])
Z([3,'aspectFit'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_22=true;
var x=['./fup-cashback/com-pgy-square-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_22_1()
var f7V=_v()
_(r,f7V)
if(_oz(z,0,e,s,gg)){f7V.wxVkey=1
var c8V=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var h9V=_mz(z,'image',['binderror',3,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(c8V,h9V)
_(f7V,c8V)
}
f7V.wxXCkey=1
f7V.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-square-v3/index.wxml'] = [$gwx87_XC_22, './fup-cashback/com-pgy-square-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-square-v3/index.wxml'] = $gwx87_XC_22( './fup-cashback/com-pgy-square-v3/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-pgy-square-v3/index.wxss'] = setCssToHead([".",[1],"_s{position:absolute}\n.",[1],"_Kd{right:",[0,30],"}\n.",[1],"_Ld{top:",[0,24],"}\n.",[1],"_Md{width:",[0,56],"}\n.",[1],"_Nd{height:",[0,56],"}\n.",[1],"_c{display:flex}\n.",[1],"_Q{flex-direction:row}\n.",[1],"-Y wx-image{height:",[0,56],";width:",[0,56],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./fup-cashback/com-pgy-square-v3/index.wxss:1:134)",{path:"./fup-cashback/com-pgy-square-v3/index.wxss"});
}$gwx87_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_23 || [];
function gz$gwx87_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModal']])
Z([3,'_n _o _k _l _p _j'])
Z([3,'_n _jk _s _Ab _m _y _kk'])
Z([3,'_lk _o _T'])
Z([3,'closeModal'])
Z([3,'_s _mk _Oe _Pe'])
Z([3,'https://p0.meituan.net/travelcube/4b19135e11307860d7bd447739a09236494.png'])
Z([3,'_nk'])
Z([3,'heightFix'])
Z([[6],[[7],[3,'summaryData']],[3,'overlayTitle']])
Z([3,'_ok _pk _qk _rk _c _R'])
Z([3,'_sk _tk _A _B _uk _Wd _na _Xg _vk _wk _yg -aa'])
Z([[6],[[7],[3,'summaryData']],[3,'comment']])
Z([[6],[[7],[3,'bannerData']],[3,'length']])
Z([3,'_c _S _R _Ic _xk'])
Z([3,'_yk _bg _Fa _zk'])
Z([3,'_na _oa _pa _ab _Fa _Ak'])
Z([a,[[6],[[7],[3,'summaryData']],[3,'promotionText']]])
Z([3,'_yk _bg _Fa _Bk _zk'])
Z([[7],[3,'bannerData']])
Z([3,'id'])
Z([3,'onImgClick'])
Z([3,'pgy-components-info-banner'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[23])
Z(z[24])
Z([[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'icon']])
Z([3,'_Sg _zc -ba'])
Z(z[27])
Z([3,'_Tg _c _dd _d _o _Ug _Vg _Wg _Xg -ca'])
Z([[6],[[7],[3,'item']],[3,'contents']])
Z([3,'_pa _Yg _h _he _Zg'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'name']]])
Z(z[31])
Z([3,'_B _Xb _A _E _ua'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'title']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'contents']],[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'button']]])
Z([3,'_xa _ya _za _c _S _R _Aa _ta _Ba _Ca _W _Da _Ea _T'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'contents']],[3,'button']]])
Z([[2,'==='],[[7],[3,'currentPointerType']],[[2,'+'],[1,'task-list-'],[[7],[3,'index']]]])
Z([3,'_ba _ca _da _s _ea _fa _ga _ha _ia _Gk _ka'])
Z([3,'_E _bb _A _B _ab _y _Ck'])
Z([3,'- 更多奖励任务敬请期待 -'])
Z(z[14])
Z(z[15])
Z(z[16])
Z([a,[[6],[[7],[3,'summaryData']],[3,'promotionTextDefault']]])
Z(z[18])
Z([3,'goAdUrl'])
Z([3,'_ok _Dk'])
Z([[6],[[7],[3,'summaryData']],[3,'imageDefault']])
Z([3,'closeBtnClick'])
Z([3,'_Cg _Eb _Ek _Lb _Ba _Jb _Kb _Ca _y _Hh _Gb _Fk'])
Z([3,'我知道了'])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_23=true;
var x=['./fup-cashback/com-pgy-summary-modal-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_23_1()
var cAW=_v()
_(r,cAW)
if(_oz(z,0,e,s,gg)){cAW.wxVkey=1
var oBW=_n('view')
_rz(z,oBW,'class',1,e,s,gg)
var lCW=_n('view')
_rz(z,lCW,'class',2,e,s,gg)
var aDW=_n('view')
_rz(z,aDW,'class',3,e,s,gg)
var eFW=_mz(z,'image',['bindtap',4,'class',1,'src',2],[],e,s,gg)
_(aDW,eFW)
var bGW=_mz(z,'image',['class',7,'mode',1,'src',2],[],e,s,gg)
_(aDW,bGW)
var oHW=_n('view')
_rz(z,oHW,'class',10,e,s,gg)
var xIW=_mz(z,'rich-text',['class',11,'nodes',1],[],e,s,gg)
_(oHW,xIW)
_(aDW,oHW)
var tEW=_v()
_(aDW,tEW)
if(_oz(z,13,e,s,gg)){tEW.wxVkey=1
var oJW=_n('view')
var fKW=_n('view')
_rz(z,fKW,'class',14,e,s,gg)
var cLW=_n('view')
_rz(z,cLW,'class',15,e,s,gg)
_(fKW,cLW)
var hMW=_n('view')
_rz(z,hMW,'class',16,e,s,gg)
var oNW=_oz(z,17,e,s,gg)
_(hMW,oNW)
_(fKW,hMW)
var cOW=_n('view')
_rz(z,cOW,'class',18,e,s,gg)
_(fKW,cOW)
_(oJW,fKW)
var oPW=_v()
_(oJW,oPW)
var lQW=function(tSW,aRW,eTW,gg){
var oVW=_mz(z,'view',['bindtap',21,'class',1,'data-index',2,'data-item',3],[],tSW,aRW,gg)
var xWW=_v()
_(oVW,xWW)
if(_oz(z,27,tSW,aRW,gg)){xWW.wxVkey=1
var fYW=_mz(z,'image',['class',28,'src',1],[],tSW,aRW,gg)
_(xWW,fYW)
}
var cZW=_n('view')
_rz(z,cZW,'class',30,tSW,aRW,gg)
var h1W=_v()
_(cZW,h1W)
if(_oz(z,31,tSW,aRW,gg)){h1W.wxVkey=1
var c3W=_n('view')
_rz(z,c3W,'class',32,tSW,aRW,gg)
var o4W=_oz(z,33,tSW,aRW,gg)
_(c3W,o4W)
_(h1W,c3W)
}
var o2W=_v()
_(cZW,o2W)
if(_oz(z,34,tSW,aRW,gg)){o2W.wxVkey=1
var l5W=_n('view')
_rz(z,l5W,'class',35,tSW,aRW,gg)
var a6W=_oz(z,36,tSW,aRW,gg)
_(l5W,a6W)
_(o2W,l5W)
}
h1W.wxXCkey=1
o2W.wxXCkey=1
_(oVW,cZW)
var oXW=_v()
_(oVW,oXW)
if(_oz(z,37,tSW,aRW,gg)){oXW.wxVkey=1
var t7W=_n('view')
_rz(z,t7W,'class',38,tSW,aRW,gg)
var b9W=_oz(z,39,tSW,aRW,gg)
_(t7W,b9W)
var e8W=_v()
_(t7W,e8W)
if(_oz(z,40,tSW,aRW,gg)){e8W.wxVkey=1
var o0W=_n('view')
_rz(z,o0W,'class',41,tSW,aRW,gg)
_(e8W,o0W)
}
e8W.wxXCkey=1
_(oXW,t7W)
}
xWW.wxXCkey=1
xWW.wxXCkey=3
oXW.wxXCkey=1
_(eTW,oVW)
return eTW
}
oPW.wxXCkey=4
_2z(z,19,lQW,e,s,gg,oPW,'item','index','id')
var xAX=_n('view')
_rz(z,xAX,'class',42,e,s,gg)
var oBX=_oz(z,43,e,s,gg)
_(xAX,oBX)
_(oJW,xAX)
_(tEW,oJW)
}
else{tEW.wxVkey=2
var fCX=_n('view')
var cDX=_n('view')
_rz(z,cDX,'class',44,e,s,gg)
var hEX=_n('view')
_rz(z,hEX,'class',45,e,s,gg)
_(cDX,hEX)
var oFX=_n('view')
_rz(z,oFX,'class',46,e,s,gg)
var cGX=_oz(z,47,e,s,gg)
_(oFX,cGX)
_(cDX,oFX)
var oHX=_n('view')
_rz(z,oHX,'class',48,e,s,gg)
_(cDX,oHX)
_(fCX,cDX)
var lIX=_mz(z,'image',['bindtap',49,'class',1,'src',2],[],e,s,gg)
_(fCX,lIX)
var aJX=_mz(z,'view',['bindtap',52,'class',1],[],e,s,gg)
var tKX=_oz(z,54,e,s,gg)
_(aJX,tKX)
_(fCX,aJX)
_(tEW,fCX)
}
tEW.wxXCkey=1
tEW.wxXCkey=3
tEW.wxXCkey=3
_(lCW,aDW)
_(oBW,lCW)
_(cAW,oBW)
}
cAW.wxXCkey=1
cAW.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/com-pgy-summary-modal-v3/index.wxml'] = [$gwx87_XC_23, './fup-cashback/com-pgy-summary-modal-v3/index.wxml'];else __wxAppCode__['fup-cashback/com-pgy-summary-modal-v3/index.wxml'] = $gwx87_XC_23( './fup-cashback/com-pgy-summary-modal-v3/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/com-pgy-summary-modal-v3/index.wxss'] = setCssToHead([".",[1],"_n{width:100%}\n.",[1],"_o{height:100%}\n.",[1],"_k{position:fixed}\n.",[1],"_l{top:0}\n.",[1],"_p{background:rgba(0,0,0,.8)}\n.",[1],"_j{z-index:10}\n.",[1],"_jk{height:",[0,1246],"}\n.",[1],"_s{position:absolute}\n.",[1],"_Ab{bottom:0}\n.",[1],"_m{left:0}\n.",[1],"_y{text-align:center}\n.",[1],"_kk{background:url(https://p1.meituan.net/travelcube/a92f629e9d761068ad8fcf8c6cf3f5ca633047.png) 100%/100% no-repeat}\n.",[1],"_lk{padding:",[0,234]," ",[0,28]," 0 ",[0,32],"}\n.",[1],"_T{position:relative}\n.",[1],"_mk{right:",[0,54],"}\n.",[1],"_Oe{width:",[0,24],"}\n.",[1],"_Pe{height:",[0,24],"}\n.",[1],"_nk{height:",[0,48],"}\n.",[1],"_ok{width:",[0,690],"}\n.",[1],"_pk{height:",[0,214],"}\n.",[1],"_qk{margin-top:",[0,46],"}\n.",[1],"_rk{background:url(https://p0.meituan.net/travelcube/131c92c9bc47fe4bb00aa75dea10bf4c16803.png) 100%/100% no-repeat}\n.",[1],"_c{display:flex}\n.",[1],"_R{align-items:center}\n.",[1],"_sk{margin:",[0,41]," ",[0,66],"}\n.",[1],"_tk{white-space:pre-wrap}\n.",[1],"_A{font-family:PingFangSC-Regular}\n.",[1],"_B{font-size:",[0,24],"}\n.",[1],"_uk{color:#c3785c}\n.",[1],"_Wd{letter-spacing:0}\n.",[1],"_na{font-weight:500}\n.",[1],"_Xg{text-align:left}\n.",[1],"_vk{width:",[0,558],"}\n.",[1],"_wk{height:",[0,148.5],"}\n.",[1],"_yg{overflow-y:scroll}\n.",[1],"_S{justify-content:center}\n.",[1],"_Ic{height:",[0,40],"}\n.",[1],"_xk{margin:",[0,30]," 0}\n.",[1],"_yk{width:",[0,28],"}\n.",[1],"_bg{height:",[0,20],"}\n.",[1],"_Fa{display:inline-block}\n.",[1],"_zk{background:url(https://p1.meituan.net/travelcube/807d0dd1d0c9ae2844c91a6ff1eaf3d6700.png) 100%/100% no-repeat}\n.",[1],"_oa{font-family:PingFangSC-Medium}\n.",[1],"_pa{font-size:",[0,28],"}\n.",[1],"_ab{color:#9b2600}\n.",[1],"_Ak{padding:0 ",[0,16],"}\n.",[1],"_Bk{transform:rotateY(180deg)}\n.",[1],"_E{font-weight:400}\n.",[1],"_bb{opacity:.6}\n.",[1],"_Ck{margin-top:",[0,36],"}\n.",[1],"_Dk{height:",[0,365],"}\n.",[1],"_Cg{width:",[0,440],"}\n.",[1],"_Eb{height:",[0,110],"}\n.",[1],"_Ek{background:url(https://p0.meituan.net/travelcube/86bb24bafcf3750d1da68e687d3bd24a83110.png) 100%/100% no-repeat}\n.",[1],"_Lb{line-height:",[0,110],"}\n.",[1],"_Ba{font-weight:600}\n.",[1],"_Jb{font-family:PingFangSC-Semibold}\n.",[1],"_Kb{font-size:",[0,36],"}\n.",[1],"_Ca{color:#fff}\n.",[1],"_Hh{margin-left:50%}\n.",[1],"_Gb{transform:translateX(-50%)}\n.",[1],"_Fk{margin-top:",[0,59],"}\n.",[1],"_ba{width:",[0,112],"}\n.",[1],"_ca{height:",[0,120],"}\n.",[1],"_da{background:url(http://p0.meituan.net/scarlett/015d0a5344edcfdc1a01a8ca0d4d7a4515642.png);background-repeat:no-repeat;background-size:60% 60%}\n.",[1],"_ea{z-index:1}\n.",[1],"_fa{left:50%}\n.",[1],"_ga{top:50%}\n.",[1],"_ha{transform-origin:0 0}\n.",[1],"_ia{will-change:transform}\n.",[1],"_Gk{animation:transformPointer 2s ease-in-out infinite}\n.",[1],"_ka{top:70%}\n.",[1],"_Sg{width:",[0,92],"}\n.",[1],"_zc{height:",[0,92],"}\n.",[1],"_Tg{flex:1 1 0}\n.",[1],"_dd{flex-direction:column}\n.",[1],"_d{justify-content:space-between}\n.",[1],"_Ug{margin-left:",[0,30],"}\n.",[1],"_Vg{padding:",[0,3]," 0}\n.",[1],"_Wg{max-width:",[0,380],"}\n.",[1],"_Yg{line-height:",[0,40],"}\n.",[1],"_h{font-weight:700}\n.",[1],"_he{margin-bottom:",[0,6],"}\n.",[1],"_Zg{color:rgba(0,0,0,.9)}\n.",[1],"_Xb{line-height:",[0,33],"}\n.",[1],"_ua{color:#999}\n.",[1],"_xa{margin:0 auto}\n.",[1],"_ya{width:",[0,146],"}\n.",[1],"_za{height:",[0,53],"}\n.",[1],"_Aa{font-family:PingFangSC-Semibold}\n.",[1],"_ta{font-size:",[0,22],"}\n.",[1],"_W{border-radius:",[0,30],"}\n.",[1],"_Da{opacity:.9}\n.",[1],"_Ea{background-image:linear-gradient(133deg,#ff7d29,#ff2d47)}\n.",[1],"_Q{flex-direction:row}\n.",[1],"_Be{opacity:.5}\n.",[1],"_ah{color:rgba(0,0,0,.7)}\n.",[1],"_gf{margin-right:",[0,8],"}\n.",[1],"_wd{width:",[0,18],"}\n.",[1],"_xd{height:",[0,18],"}\n.",[1],"_se{margin-bottom:",[0,60],"}\n.",[1],"-aa wx-text{color:#a94221;font-family:PingFangSC-Medium;font-size:24px}\n.",[1],"pgy-components-info-banner+.",[1],"pgy-components-info-banner{margin-top:",[0,18],"}\n.",[1],"pgy-components-info-banner{align-items:center;background:#fff;border-radius:",[0,18],";box-sizing:border-box;display:flex;font-size:0;height:",[0,146],";padding:",[0,37]," ",[0,36],";position:relative}\n@keyframes transformPointer{0%{transform:scale(1)}\n50%{transform:scale(1.2) translateY(",[0,5],") translateX(",[0,5],")}\nto{transform:scale(1)}\n}.",[1],"-ba wx-img{width:100%}\n.",[1],"-ca wx-p{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./fup-cashback/com-pgy-summary-modal-v3/index.wxss:1:3198)",{path:"./fup-cashback/com-pgy-summary-modal-v3/index.wxss"});
}$gwx87_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx87_XC_24 || [];
function gz$gwx87_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx87_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx87_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx87_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'homeClick'])
Z([a,[3,'_fi _Bl -ia '],[[2,'?:'],[[7],[3,'isforbidden']],[1,'forbidden'],[1,'']]])
Z([[7],[3,'rewardType']])
Z([[7],[3,'currentPointerType']])
Z([[7],[3,'isNewVersion']])
Z([[7],[3,'notices']])
Z([[7],[3,'pigCoins']])
Z([[7],[3,'rewardConfig']])
Z(z[2])
Z([[7],[3,'square']])
Z([3,'diamond-group'])
Z([3,'cashback-diamond'])
Z([[7],[3,'diamond']])
Z([3,'-ja'])
Z(z[2])
Z([3,'cashback-infobannertabTask'])
Z(z[3])
Z(z[7])
Z(z[2])
Z([[7],[3,'tasklist']])
Z(z[13])
Z(z[2])
Z([3,'cashback-independentTask'])
Z(z[3])
Z([[7],[3,'independentTask']])
Z(z[7])
Z(z[2])
Z(z[13])
Z([3,'divide_bonus'])
Z([3,'onChangeSubscribe'])
Z([3,'onDivideJoin'])
Z([3,'onDivideMultiplied'])
Z([3,'onDivideRecord'])
Z([3,'onDivideTip'])
Z([3,'onUnsubscribe'])
Z([[7],[3,'divideUpCard']])
Z(z[2])
Z([[7],[3,'subscribed']])
Z([3,'cube-group'])
Z([3,'cashback-cube'])
Z([[7],[3,'cube']])
Z([3,'summary-modal'])
Z(z[2])
Z([[7],[3,'configId']])
Z(z[3])
Z(z[7])
Z(z[2])
Z(z[19])
Z(z[29])
Z([3,'onCloseUnsubscribe'])
Z([[7],[3,'unsubscribeModal']])
Z([[6],[[7],[3,'basicInfo']],[3,'visitDuration']])
Z([[7],[3,'basicInfo']])
Z([3,'onCloseTip'])
Z([[7],[3,'divideTip']])
Z([3,'onCloseRecord'])
Z([3,'onRecordJoin'])
Z([[7],[3,'divideUpCardStatus']])
Z([[7],[3,'divideRecord']])
Z([[7],[3,'divideJoinAd']])
Z(z[52])
Z([3,'onCloseJoin'])
Z([3,'onJoinDivideTask'])
Z([[7],[3,'divideSpaceId']])
Z(z[37])
Z([[7],[3,'joinVisible']])
Z([3,'onCloseJoinFail'])
Z([[7],[3,'joinFailVisible']])
Z([[7],[3,'divideTaskAds']])
Z(z[52])
Z([3,'onCloseDivideTask'])
Z([[7],[3,'divideTaskSpaceId']])
Z([[7],[3,'divideTaskType']])
Z([[7],[3,'divideTaskVisible']])
Z(z[52])
Z([3,'onCloseJoinMulSuccess'])
Z([[7],[3,'divideTaskNum']])
Z([[7],[3,'joinMulVisible']])
Z([3,'onCloseResult'])
Z([3,'onResultJoin'])
Z([[7],[3,'dividePopup']])
Z(z[57])
Z([[2,'==='],[[7],[3,'showPopupType']],[1,'fail']])
Z(z[78])
Z(z[79])
Z(z[80])
Z(z[57])
Z([[2,'==='],[[7],[3,'showPopupType']],[1,'success']])
Z([[7],[3,'showActivityCloseModal']])
Z([3,'handleBtnClick'])
Z([[7],[3,'activityStatusConfig']])
})(__WXML_GLOBAL__.ops_cached.$gwx87_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx87_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx87_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx87_XC_24=true;
var x=['./fup-cashback/pages/index-v3/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx87_XC_24_1()
var bMX=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oNX=_v()
_(bMX,oNX)
if(_oz(z,2,e,s,gg)){oNX.wxVkey=1
var oPX=_mz(z,'com-home-pigcoins-v3',['currentPointerType',3,'isNewVersion',1,'notices',2,'pigCoins',3,'rewardConfig',4,'rewardType',5,'square',6],[],e,s,gg)
_(oNX,oPX)
}
var fQX=_n('view')
_rz(z,fQX,'class',10,e,s,gg)
var cRX=_mz(z,'com-pgy-diamond',['class',11,'diamond',1],[],e,s,gg)
_(fQX,cRX)
_(bMX,fQX)
var hSX=_n('view')
_rz(z,hSX,'class',13,e,s,gg)
var oTX=_v()
_(hSX,oTX)
if(_oz(z,14,e,s,gg)){oTX.wxVkey=1
var cUX=_mz(z,'com-pgy-infobannertab-v3',['class',15,'currentPointerType',1,'rewardConfig',2,'rewardType',3,'tasklist',4],[],e,s,gg)
_(oTX,cUX)
}
oTX.wxXCkey=1
oTX.wxXCkey=3
_(bMX,hSX)
var oVX=_n('view')
_rz(z,oVX,'class',20,e,s,gg)
var lWX=_v()
_(oVX,lWX)
if(_oz(z,21,e,s,gg)){lWX.wxVkey=1
var aXX=_mz(z,'com-pgy-independent-v3',['class',22,'currentPointerType',1,'independentTask',2,'rewardConfig',3,'rewardType',4],[],e,s,gg)
_(lWX,aXX)
}
lWX.wxXCkey=1
lWX.wxXCkey=3
_(bMX,oVX)
var tYX=_mz(z,'view',['class',27,'id',1],[],e,s,gg)
var eZX=_mz(z,'com-divide-card',['bind:change-subscribe',29,'bind:join',1,'bind:multiplied',2,'bind:record',3,'bind:tip',4,'bind:unsubscribe',5,'info',6,'rewardType',7,'subscribed',8],[],e,s,gg)
_(tYX,eZX)
_(bMX,tYX)
var b1X=_n('view')
_rz(z,b1X,'class',38,e,s,gg)
var o2X=_mz(z,'com-pgy-cube',['class',39,'cube',1],[],e,s,gg)
_(b1X,o2X)
_(bMX,b1X)
var x3X=_n('view')
_rz(z,x3X,'class',41,e,s,gg)
var o4X=_v()
_(x3X,o4X)
if(_oz(z,42,e,s,gg)){o4X.wxVkey=1
var f5X=_mz(z,'com-pgy-summary-modal-v3',['configId',43,'currentPointerType',1,'rewardConfig',2,'rewardType',3,'tasklist',4],[],e,s,gg)
_(o4X,f5X)
}
o4X.wxXCkey=1
o4X.wxXCkey=3
_(bMX,x3X)
var c6X=_mz(z,'com-divide-subscribe',['bind:change-subscribe',48,'bind:close',1,'visible',2,'visitDuration',3],[],e,s,gg)
_(bMX,c6X)
var h7X=_mz(z,'com-divide-tip',['basicInfo',52,'bind:close',1,'visible',2],[],e,s,gg)
_(bMX,h7X)
var o8X=_mz(z,'com-divide-record',['bind:close',55,'bind:join',1,'status',2,'visible',3],[],e,s,gg)
_(bMX,o8X)
var c9X=_mz(z,'com-divide-join',['ad',59,'basicInfo',1,'bind:close',2,'bind:join',3,'spaceId',4,'subscribed',5,'visible',6],[],e,s,gg)
_(bMX,c9X)
var o0X=_mz(z,'com-divide-joinfail',['bind:close',66,'visible',1],[],e,s,gg)
_(bMX,o0X)
var lAY=_mz(z,'com-divide-jointask',['ads',68,'basicInfo',1,'bind:close',2,'spaceId',3,'type',4,'visible',5],[],e,s,gg)
_(bMX,lAY)
var aBY=_mz(z,'com-divide-taskresult',['basicInfo',74,'bind:close',1,'mulnum',2,'visible',3],[],e,s,gg)
_(bMX,aBY)
var tCY=_mz(z,'com-divide-fail',['bind:close',78,'bind:join',1,'info',2,'status',3,'visible',4],[],e,s,gg)
_(bMX,tCY)
var eDY=_mz(z,'com-divide-success',['bind:close',83,'bind:join',1,'info',2,'status',3,'visible',4],[],e,s,gg)
_(bMX,eDY)
var bEY=_n('mt-daily-earn-coin-browse-task')
_(bMX,bEY)
var xOX=_v()
_(bMX,xOX)
if(_oz(z,88,e,s,gg)){xOX.wxVkey=1
var oFY=_mz(z,'com-modal',['bindbtnClick',89,'modalInfo',1],[],e,s,gg)
_(xOX,oFY)
}
oNX.wxXCkey=1
oNX.wxXCkey=3
xOX.wxXCkey=1
xOX.wxXCkey=3
_(r,bMX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx87_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx87_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-cashback/pages/index-v3/index.wxml'] = [$gwx87_XC_24, './fup-cashback/pages/index-v3/index.wxml'];else __wxAppCode__['fup-cashback/pages/index-v3/index.wxml'] = $gwx87_XC_24( './fup-cashback/pages/index-v3/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['fup-cashback/pages/index-v3/index.wxss'] = setCssToHead([".",[1],"_fi{background-color:#fff}\n.",[1],"_Bl{min-height:100vh}\n.",[1],"-ia .",[1],"-ja{margin:",[0,0]," ",[0,30],";position:relative}\n.",[1],"forbidden{height:100vh;overflow:hidden}\n",],undefined,{path:"./fup-cashback/pages/index-v3/index.wxss"});
}